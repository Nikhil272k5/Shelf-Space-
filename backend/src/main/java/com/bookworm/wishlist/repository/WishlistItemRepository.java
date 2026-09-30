package com.bookworm.wishlist.repository;

import com.bookworm.catalog.entity.Book;
import com.bookworm.wishlist.entity.Wishlist;
import com.bookworm.wishlist.entity.WishlistItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface WishlistItemRepository extends JpaRepository<WishlistItem, Long> {
    Optional<WishlistItem> findByWishlistAndBook(Wishlist wishlist, Book book);
    void deleteByWishlistAndBook(Wishlist wishlist, Book book);
    boolean existsByWishlistAndBook(Wishlist wishlist, Book book);
}
