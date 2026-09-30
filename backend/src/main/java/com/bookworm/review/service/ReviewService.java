package com.bookworm.review.service;

import com.bookworm.catalog.entity.Book;
import com.bookworm.catalog.repository.BookRepository;
import com.bookworm.common.ConflictException;
import com.bookworm.common.ResourceNotFoundException;
import com.bookworm.member.entity.User;
import com.bookworm.member.repository.UserRepository;
import com.bookworm.review.dto.ReviewRequest;
import com.bookworm.review.dto.ReviewResponse;
import com.bookworm.review.entity.Review;
import com.bookworm.review.repository.ReviewRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;

@Service
@RequiredArgsConstructor
public class ReviewService {

    private final ReviewRepository reviewRepository;
    private final BookRepository bookRepository;
    private final UserRepository userRepository;

    public Page<ReviewResponse> listReviews(Long bookId, int page, int size) {
        Book book = bookRepository.findById(bookId)
            .orElseThrow(() -> new ResourceNotFoundException("Book not found: " + bookId));
        return reviewRepository.findByBookOrderByCreatedAtDesc(book, PageRequest.of(page, size))
            .map(this::toResponse);
    }

    @Transactional
    public ReviewResponse submitReview(Long bookId, ReviewRequest req, String email) {
        Book book = bookRepository.findById(bookId)
            .orElseThrow(() -> new ResourceNotFoundException("Book not found: " + bookId));
        User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        if (reviewRepository.existsByBookAndUser(book, user)) {
            throw new ConflictException("You have already reviewed this book");
        }

        Review review = new Review();
        review.setBook(book);
        review.setUser(user);
        review.setRating(req.rating());
        review.setBody(req.body());
        reviewRepository.save(review);

        updateAverageRating(book);
        return toResponse(review);
    }

    /** Recalculates and persists the book's average rating based on all reviews. */
    private void updateAverageRating(Book book) {
        Page<Review> all = reviewRepository.findByBookOrderByCreatedAtDesc(book, PageRequest.of(0, 10000));
        if (all.isEmpty()) {
            book.setAverageRating(BigDecimal.ZERO);
        } else {
            double avg = all.getContent().stream()
                .mapToInt(Review::getRating)
                .average()
                .orElse(0.0);
            book.setAverageRating(BigDecimal.valueOf(avg).setScale(1, RoundingMode.HALF_UP));
        }
        bookRepository.save(book);
    }

    private ReviewResponse toResponse(Review r) {
        return new ReviewResponse(
            r.getId(),
            r.getUser().getFirstName() + " " + r.getUser().getLastName().charAt(0) + ".",
            r.getRating(), r.getBody(), r.getCreatedAt()
        );
    }
}
