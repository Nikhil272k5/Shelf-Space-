package com.bookworm.review.repository;

import com.bookworm.catalog.entity.Book;
import com.bookworm.member.entity.User;
import com.bookworm.review.entity.Review;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ReviewRepository extends JpaRepository<Review, Long> {
    Page<Review> findByBookOrderByCreatedAtDesc(Book book, Pageable pageable);
    boolean existsByBookAndUser(Book book, User user);
    Optional<Review> findByBookAndUser(Book book, User user);

    int countByBook(Book book);
}
