package com.bookworm.catalog.service;

import com.bookworm.catalog.dto.*;
import com.bookworm.catalog.entity.*;
import com.bookworm.catalog.repository.*;
import com.bookworm.common.ResourceNotFoundException;
import com.bookworm.member.entity.User;
import com.bookworm.member.repository.UserRepository;
import com.bookworm.shipping.service.ShippingService;
import com.bookworm.wishlist.repository.WishlistItemRepository;
import com.bookworm.wishlist.repository.WishlistRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class CatalogService {

    private final BookRepository bookRepository;
    private final CategoryRepository categoryRepository;
    private final AuthorRepository authorRepository;
    private final PublisherRepository publisherRepository;
    private final ShippingService shippingService;
    private final UserRepository userRepository;
    private final WishlistRepository wishlistRepository;
    private final WishlistItemRepository wishlistItemRepository;

    public Page<BookSummaryResponse> searchBooks(
        String q, Long categoryId, Long publisherId,
        String language, String format, BigDecimal minPrice, BigDecimal maxPrice,
        String sort, int page, int size, String pin
    ) {
        Book.Format bookFormat = format != null ? Book.Format.valueOf(format.toUpperCase()) : null;
        Sort sorting = resolveSort(sort);
        Pageable pageable = PageRequest.of(page, size, sorting);

        Page<Book> books = bookRepository.search(
            emptyToNull(q), categoryId, publisherId,
            emptyToNull(language), bookFormat, minPrice, maxPrice, pageable
        );

        LocalDate deliveryDate = pin != null
            ? shippingService.deliveryDate(shippingService.rateForPin(pin).getEtaDays())
            : null;

        return books.map(b -> toSummary(b, deliveryDate));
    }

    public BookDetailResponse getBook(String slug, String pin, String currentUserEmail) {
        Book book = bookRepository.findBySlugAndActiveTrue(slug)
            .orElseThrow(() -> new ResourceNotFoundException("Book not found: " + slug));

        LocalDate deliveryDate = pin != null
            ? shippingService.deliveryDate(shippingService.rateForPin(pin).getEtaDays())
            : null;

        boolean wishlisted = false;
        if (currentUserEmail != null) {
            User user = userRepository.findByEmail(currentUserEmail).orElse(null);
            if (user != null) {
                wishlisted = wishlistRepository.findByUser(user)
                    .map(wl -> wishlistItemRepository.existsByWishlistAndBook(wl, book))
                    .orElse(false);
            }
        }

        return toDetail(book, deliveryDate, wishlisted);
    }

    public List<BookSummaryResponse> getRelatedBooks(Long bookId, int size) {
        List<Book> related = bookRepository.findRelatedBooks(bookId, size);
        if (related.size() < size) {
            Book book = bookRepository.findById(bookId)
                .orElseThrow(() -> new ResourceNotFoundException("Book not found: " + bookId));
            List<Long> catIds = book.getCategories().stream()
                .map(Category::getId).toList();
            List<Long> excludeIds = new ArrayList<>();
            excludeIds.add(bookId);
            related.forEach(r -> excludeIds.add(r.getId()));
            if (!catIds.isEmpty()) {
                List<Book> fallback = bookRepository.findByCategoriesExcluding(
                    catIds, excludeIds, PageRequest.of(0, size - related.size()));
                related = new ArrayList<>(related);
                related.addAll(fallback);
            }
        }
        return related.stream().map(b -> toSummary(b, null)).toList();
    }

    public List<CategorySummaryResponse> getCategoryTree() {
        List<Category> all = categoryRepository.findAllWithParents();
        Map<Long, List<Category>> byParent = all.stream()
            .filter(c -> c.getParent() != null)
            .collect(Collectors.groupingBy(c -> c.getParent().getId()));

        return all.stream()
            .filter(c -> c.getParent() == null)
            .sorted(Comparator.comparingInt(Category::getSortOrder))
            .map(root -> buildCategoryNode(root, byParent))
            .toList();
    }

    public List<PublisherSummaryResponse> listPublishers() {
        return publisherRepository.findAll(Sort.by("name")).stream()
            .map(p -> new PublisherSummaryResponse(p.getId(), p.getName()))
            .toList();
    }

    public AuthorDetailResponse getAuthor(String slug, String currentUserEmail) {
        Author author = authorRepository.findBySlug(slug)
            .orElseThrow(() -> new ResourceNotFoundException("Author not found: " + slug));
        boolean followed = false;
        if (currentUserEmail != null) {
            User user = userRepository.findByEmail(currentUserEmail).orElse(null);
            if (user != null) {
                followed = isFollowing(user, author);
            }
        }
        List<Book> books = bookRepository.findByAuthorIdAndActiveTrue(author.getId());
        return toAuthorDetail(author, followed, books);
    }

    @Transactional
    public void followAuthor(Long authorId, String email) {
        User user = requireUser(email);
        Author author = authorRepository.findById(authorId)
            .orElseThrow(() -> new ResourceNotFoundException("Author not found: " + authorId));
        if (isFollowing(user, author)) {
            throw new com.bookworm.common.ConflictException("Already following this author");
        }
        userRepository.saveAndFlush(user);
        // Persist via native query via direct JPA on the join table entity (author_follows)
        jakarta.persistence.EntityManager em = getEntityManager();
        em.createNativeQuery("INSERT INTO author_follows(user_id,author_id) VALUES(?,?) ON CONFLICT DO NOTHING")
            .setParameter(1, user.getId())
            .setParameter(2, author.getId())
            .executeUpdate();
    }

    @Transactional
    public void unfollowAuthor(Long authorId, String email) {
        User user = requireUser(email);
        jakarta.persistence.EntityManager em = getEntityManager();
        em.createNativeQuery("DELETE FROM author_follows WHERE user_id=? AND author_id=?")
            .setParameter(1, user.getId())
            .setParameter(2, authorId)
            .executeUpdate();
    }

    private final jakarta.persistence.EntityManager entityManager;

    private jakarta.persistence.EntityManager getEntityManager() {
        return entityManager;
    }

    public List<AuthorDetailResponse> listFollowedAuthors(String email) {
        User user = requireUser(email);
        @SuppressWarnings("unchecked")
        List<Object> rows = entityManager.createNativeQuery(
            "SELECT a.id FROM authors a JOIN author_follows af ON af.author_id = a.id WHERE af.user_id = ?")
            .setParameter(1, user.getId())
            .getResultList();

        return rows.stream()
            .map(r -> {
                Long authorId = ((Number) r).longValue();
                Author a = authorRepository.findById(authorId).orElseThrow();
                List<Book> books = bookRepository.findByAuthorIdAndActiveTrue(a.getId());
                return toAuthorDetail(a, true, books);
            })
            .toList();
    }

    private boolean isFollowing(User user, Author author) {
        Number count = (Number) entityManager.createNativeQuery(
            "SELECT COUNT(*) FROM author_follows WHERE user_id = ? AND author_id = ?")
            .setParameter(1, user.getId())
            .setParameter(2, author.getId())
            .getSingleResult();
        return count.longValue() > 0;
    }

    // ─── Mapping helpers ────────────────────────────────────────────────────

    public BookSummaryResponse toSummary(Book book, LocalDate deliveryDate) {
        return new BookSummaryResponse(
            book.getId(), book.getTitle(), book.getSlug(),
            new AuthorSummaryResponse(book.getAuthor().getId(), book.getAuthor().getName(),
                book.getAuthor().getSlug(), book.getAuthor().getPhotoUrl()),
            book.getDescription(),
            book.getFormat().name(), book.getLanguage(),
            book.getCategories().stream()
                .map(c -> new CategorySummaryResponse(c.getId(), c.getName(), c.getSlug(), List.of()))
                .toList(),
            book.getPrice(), book.getMrp(),
            book.getCoverImageUrl(), book.getAccentColour(),
            book.getAverageRating(), book.getCopiesSold(), book.getStockQuantity(),
            deliveryDate != null ? shippingService.formatDeliveryDate(deliveryDate) : null
        );
    }

    private BookDetailResponse toDetail(Book book, LocalDate deliveryDate, boolean wishlisted) {
        return new BookDetailResponse(
            book.getId(), book.getTitle(), book.getSlug(),
            toAuthorDetailLight(book.getAuthor()),
            new PublisherSummaryResponse(book.getPublisher().getId(), book.getPublisher().getName()),
            book.getDescription(), book.getLongDescription(), book.getPullQuote(),
            book.getIsbn(), book.getFormat().name(), book.getLanguage(),
            book.getCategories().stream()
                .map(c -> new CategorySummaryResponse(c.getId(), c.getName(), c.getSlug(), List.of()))
                .toList(),
            book.getPrice(), book.getMrp(),
            book.getCoverImageUrl(), book.getAccentColour(),
            book.getAverageRating(), book.getCopiesSold(), book.getStockQuantity(),
            book.getPublishedDate(),
            deliveryDate != null ? shippingService.formatDeliveryDate(deliveryDate) : null,
            wishlisted
        );
    }

    private AuthorDetailResponse toAuthorDetailLight(Author author) {
        return new AuthorDetailResponse(
            author.getId(), author.getName(), author.getSlug(),
            author.getBio(), author.getPhotoUrl(), author.getCity(),
            false, List.of()
        );
    }

    private AuthorDetailResponse toAuthorDetail(Author author, boolean followed, List<Book> books) {
        return new AuthorDetailResponse(
            author.getId(), author.getName(), author.getSlug(),
            author.getBio(), author.getPhotoUrl(), author.getCity(),
            followed,
            books.stream().map(b -> toSummary(b, null)).toList()
        );
    }

    private CategorySummaryResponse buildCategoryNode(Category cat, Map<Long, List<Category>> byParent) {
        List<CategorySummaryResponse> children = byParent.getOrDefault(cat.getId(), List.of())
            .stream()
            .sorted(Comparator.comparingInt(Category::getSortOrder))
            .map(child -> buildCategoryNode(child, byParent))
            .toList();
        return new CategorySummaryResponse(cat.getId(), cat.getName(), cat.getSlug(), children);
    }

    /** Convenience helper for computing delivery date from a pin code. */
    public java.time.LocalDate deliveryDateFor(String pin) {
        return shippingService.deliveryDate(shippingService.rateForPin(pin).getEtaDays());
    }

    private Sort resolveSort(String sort) {
        if (sort == null) return Sort.by("copiesSold").descending();
        return switch (sort.toUpperCase()) {
            case "PRICE_ASC"   -> Sort.by("price").ascending();
            case "PRICE_DESC"  -> Sort.by("price").descending();
            case "NEWEST"      -> Sort.by("publishedDate").descending();
            case "BEST_RATED"  -> Sort.by("averageRating").descending();
            default            -> Sort.by("copiesSold").descending();
        };
    }

    private String emptyToNull(String s) {
        return (s == null || s.isBlank()) ? null : s;
    }

    private User requireUser(String email) {
        return userRepository.findByEmail(email)
            .orElseThrow(() -> new ResourceNotFoundException("User not found: " + email));
    }
}
