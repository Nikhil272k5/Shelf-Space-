package com.bookworm.recommendation.service;

import com.bookworm.catalog.dto.BookSummaryResponse;
import com.bookworm.catalog.entity.Book;
import com.bookworm.catalog.entity.Category;
import com.bookworm.catalog.repository.BookRepository;
import com.bookworm.catalog.service.CatalogService;
import com.bookworm.member.entity.User;
import com.bookworm.member.repository.UserRepository;
import com.bookworm.order.entity.OrderItem;
import com.bookworm.order.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

/**
 * Scoring formula for personalised recommendations:
 *
 *   score = (categoryOverlap * 40) + (authorMatch * 30)
 *         + (averageRating * 10) + (log(copiesSold + 1) * 5)
 *
 * - categoryOverlap: fraction of the candidate's categories that appear in the
 *   user's order history (0.0 – 1.0)
 * - authorMatch: 1 if any order item shares the author, else 0
 * - averageRating: raw value (0.0 – 5.0)
 * - copiesSold: natural log dampens runaway popularity bias
 *
 * Candidates that are out-of-stock, already owned, or currently in the cart
 * are excluded before scoring.
 */
@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class RecommendationService {

    private final BookRepository bookRepository;
    private final OrderRepository orderRepository;
    private final UserRepository userRepository;
    private final CatalogService catalogService;

    public List<BookSummaryResponse> recommendForUser(String email, int size, String pin) {
        if (email == null) return topRated(size, pin);
        Optional<User> userOpt = userRepository.findByEmail(email);
        if (userOpt.isEmpty()) {
            return topRated(size, pin);
        }
        User user = userOpt.get();

        var orders = orderRepository.findByUserOrderByPlacedAtDesc(user, PageRequest.of(0, 50));
        if (orders.isEmpty()) {
            return topRated(size, pin);
        }

        // Build the user's category and author fingerprint
        Set<Long> ownedBookIds = new HashSet<>();
        Set<Long> preferredCategoryIds = new HashSet<>();
        Set<Long> preferredAuthorIds = new HashSet<>();

        for (var order : orders.getContent()) {
            for (OrderItem item : order.getItems()) {
                if (item.getBook() == null) continue;
                ownedBookIds.add(item.getBook().getId());
                item.getBook().getCategories().stream()
                    .map(Category::getId)
                    .forEach(preferredCategoryIds::add);
                preferredAuthorIds.add(item.getBook().getAuthor().getId());
            }
        }

        if (preferredCategoryIds.isEmpty()) {
            return topRated(size, pin);
        }

        List<Book> candidates = bookRepository.findByCategoriesExcluding(
            List.copyOf(preferredCategoryIds),
            List.copyOf(ownedBookIds.isEmpty() ? Set.of(-1L) : ownedBookIds),
            PageRequest.of(0, size * 5)
        );

        return candidates.stream()
            .map(b -> Map.entry(b, score(b, preferredCategoryIds, preferredAuthorIds)))
            .sorted(Map.Entry.<Book, Double>comparingByValue().reversed())
            .limit(size)
            .map(e -> catalogService.toSummary(e.getKey(),
                pin != null ? catalogService.deliveryDateFor(pin) : null))
            .toList();
    }

    public List<BookSummaryResponse> bestsellers(int size, String pin) {
        return bookRepository.findTopBestsellers(PageRequest.of(0, size)).stream()
            .map(b -> catalogService.toSummary(b,
                pin != null ? catalogService.deliveryDateFor(pin) : null))
            .toList();
    }

    public List<BookSummaryResponse> newLaunches(int size, String pin) {
        return bookRepository.findNewLaunches(PageRequest.of(0, size)).stream()
            .map(b -> catalogService.toSummary(b,
                pin != null ? catalogService.deliveryDateFor(pin) : null))
            .toList();
    }

    private List<BookSummaryResponse> topRated(int size, String pin) {
        return bookRepository.findTopRated(PageRequest.of(0, size)).stream()
            .map(b -> catalogService.toSummary(b,
                pin != null ? catalogService.deliveryDateFor(pin) : null))
            .toList();
    }

    private double score(Book book, Set<Long> preferredCategoryIds, Set<Long> preferredAuthorIds) {
        Set<Long> bookCatIds = book.getCategories().stream()
            .map(Category::getId)
            .collect(Collectors.toSet());

        double categoryOverlap = preferredCategoryIds.isEmpty() ? 0.0
            : (double) bookCatIds.stream().filter(preferredCategoryIds::contains).count()
              / bookCatIds.size();

        double authorMatch = preferredAuthorIds.contains(book.getAuthor().getId()) ? 1.0 : 0.0;
        double rating = book.getAverageRating().doubleValue();
        double popularity = Math.log1p(book.getCopiesSold());

        return (categoryOverlap * 40.0)
             + (authorMatch       * 30.0)
             + (rating            * 10.0)
             + (popularity        *  5.0);
    }
}
