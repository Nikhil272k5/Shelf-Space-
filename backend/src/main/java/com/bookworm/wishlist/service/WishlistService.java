package com.bookworm.wishlist.service;

import com.bookworm.catalog.entity.Book;
import com.bookworm.catalog.repository.BookRepository;
import com.bookworm.catalog.service.CatalogService;
import com.bookworm.common.ResourceNotFoundException;
import com.bookworm.member.entity.User;
import com.bookworm.member.repository.UserRepository;
import com.bookworm.wishlist.entity.Wishlist;
import com.bookworm.wishlist.entity.WishlistItem;
import com.bookworm.wishlist.repository.WishlistItemRepository;
import com.bookworm.wishlist.repository.WishlistRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

import com.bookworm.catalog.dto.BookSummaryResponse;

@Service
@RequiredArgsConstructor
public class WishlistService {

    private final WishlistRepository wishlistRepository;
    private final WishlistItemRepository wishlistItemRepository;
    private final BookRepository bookRepository;
    private final UserRepository userRepository;
    private final CatalogService catalogService;

    public List<BookSummaryResponse> getWishlist(String email) {
        User user = requireUser(email);
        return wishlistRepository.findByUser(user)
            .map(wl -> wl.getItems().stream()
                .map(wi -> catalogService.toSummary(wi.getBook(), null))
                .toList())
            .orElse(List.of());
    }

    @Transactional
    public List<BookSummaryResponse> addToWishlist(String email, Long bookId) {
        User user = requireUser(email);
        Book book = bookRepository.findById(bookId)
            .orElseThrow(() -> new ResourceNotFoundException("Book not found: " + bookId));

        Wishlist wishlist = wishlistRepository.findByUser(user)
            .orElseGet(() -> {
                Wishlist wl = new Wishlist();
                wl.setUser(user);
                return wishlistRepository.save(wl);
            });

        if (!wishlistItemRepository.existsByWishlistAndBook(wishlist, book)) {
            WishlistItem item = new WishlistItem();
            item.setWishlist(wishlist);
            item.setBook(book);
            wishlistItemRepository.save(item);
        }
        return getWishlist(email);
    }

    @Transactional
    public List<BookSummaryResponse> removeFromWishlist(String email, Long bookId) {
        User user = requireUser(email);
        Book book = bookRepository.findById(bookId)
            .orElseThrow(() -> new ResourceNotFoundException("Book not found: " + bookId));
        wishlistRepository.findByUser(user).ifPresent(wl ->
            wishlistItemRepository.deleteByWishlistAndBook(wl, book));
        return getWishlist(email);
    }

    private User requireUser(String email) {
        return userRepository.findByEmail(email)
            .orElseThrow(() -> new ResourceNotFoundException("User not found: " + email));
    }
}
