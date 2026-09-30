package com.bookworm.wishlist.controller;

import com.bookworm.catalog.dto.BookSummaryResponse;
import com.bookworm.wishlist.service.WishlistService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/wishlist")
@Tag(name = "Wishlist")
@RequiredArgsConstructor
public class WishlistController {

    private final WishlistService wishlistService;

    @GetMapping
    @Operation(summary = "Get the current user's wishlist")
    public Map<String, List<BookSummaryResponse>> getWishlist(@AuthenticationPrincipal UserDetails principal) {
        return Map.of("items", wishlistService.getWishlist(principal.getUsername()));
    }

    @PostMapping("/items")
    @Operation(summary = "Add a book to the wishlist")
    public Map<String, List<BookSummaryResponse>> addToWishlist(
        @RequestBody Map<String, Long> body,
        @AuthenticationPrincipal UserDetails principal
    ) {
        return Map.of("items", wishlistService.addToWishlist(principal.getUsername(), body.get("bookId")));
    }

    @DeleteMapping("/items/{bookId}")
    @Operation(summary = "Remove a book from the wishlist")
    public Map<String, List<BookSummaryResponse>> removeFromWishlist(
        @PathVariable Long bookId,
        @AuthenticationPrincipal UserDetails principal
    ) {
        return Map.of("items", wishlistService.removeFromWishlist(principal.getUsername(), bookId));
    }
}
