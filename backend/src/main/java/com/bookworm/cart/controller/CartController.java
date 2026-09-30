package com.bookworm.cart.controller;

import com.bookworm.cart.dto.*;
import com.bookworm.cart.service.CartService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/cart")
@Tag(name = "Cart")
@RequiredArgsConstructor
public class CartController {

    private final CartService cartService;

    @GetMapping
    @Operation(summary = "Get the active cart")
    public CartResponse getCart(
        @RequestHeader(value = "X-Session-Key", required = false) String sessionKey,
        @AuthenticationPrincipal UserDetails principal
    ) {
        String email = principal != null ? principal.getUsername() : null;
        return cartService.getOrCreateCart(email, sessionKey);
    }

    @PostMapping("/items")
    @Operation(summary = "Add a book to the cart")
    public CartResponse addItem(
        @Valid @RequestBody CartItemRequest req,
        @RequestHeader(value = "X-Session-Key", required = false) String sessionKey,
        @AuthenticationPrincipal UserDetails principal
    ) {
        String email = principal != null ? principal.getUsername() : null;
        return cartService.addItem(email, sessionKey, req);
    }

    @PatchMapping("/items/{itemId}")
    @Operation(summary = "Update cart item quantity")
    public CartResponse updateItem(
        @PathVariable Long itemId,
        @Valid @RequestBody CartItemPatch patch,
        @RequestHeader(value = "X-Session-Key", required = false) String sessionKey,
        @AuthenticationPrincipal UserDetails principal
    ) {
        String email = principal != null ? principal.getUsername() : null;
        return cartService.updateItem(itemId, patch, email, sessionKey);
    }

    @DeleteMapping("/items/{itemId}")
    @Operation(summary = "Remove an item from the cart")
    public CartResponse removeItem(
        @PathVariable Long itemId,
        @RequestHeader(value = "X-Session-Key", required = false) String sessionKey,
        @AuthenticationPrincipal UserDetails principal
    ) {
        String email = principal != null ? principal.getUsername() : null;
        return cartService.removeItem(itemId, email, sessionKey);
    }

    @PostMapping("/merge")
    @Operation(summary = "Merge guest cart into authenticated user's cart")
    public CartResponse mergeCarts(
        @Valid @RequestBody CartMergeRequest req,
        @AuthenticationPrincipal UserDetails principal
    ) {
        return cartService.mergeCarts(principal.getUsername(), req.sessionKey());
    }
}
