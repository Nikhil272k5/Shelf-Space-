package com.bookworm.order.controller;

import com.bookworm.cart.dto.CartResponse;
import com.bookworm.order.dto.*;
import com.bookworm.order.service.OrderService;
import com.bookworm.order.service.PricingService;
import com.bookworm.cart.service.CartService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1")
@Tag(name = "Orders")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;
    private final PricingService pricingService;
    private final CartService cartService;

    @PostMapping("/checkout/quote")
    @Operation(summary = "Compute checkout totals (single source of truth)")
    public QuoteResponse quoteCheckout(
        @Valid @RequestBody QuoteRequest req,
        @AuthenticationPrincipal UserDetails principal
    ) {
        var cart = cartService.resolveCartForOrder(principal.getUsername());
        return pricingService.quoteCheckout(cart, req);
    }

    @PostMapping("/coupons/validate")
    @Operation(summary = "Validate a coupon code")
    public CouponValidateResponse validateCoupon(@RequestBody CouponValidateRequest req) {
        return orderService.validateCoupon(req);
    }

    @PostMapping("/orders")
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Place an order")
    public OrderResponse placeOrder(
        @Valid @RequestBody PlaceOrderRequest req,
        @RequestHeader("Idempotency-Key") String idempotencyKey,
        @AuthenticationPrincipal UserDetails principal
    ) {
        return orderService.placeOrder(principal.getUsername(), req, idempotencyKey);
    }

    @GetMapping("/orders")
    @Operation(summary = "List the current user's orders")
    public Page<OrderResponse> listOrders(
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "10") int size,
        @AuthenticationPrincipal UserDetails principal
    ) {
        return orderService.listOrders(principal.getUsername(), page, size);
    }

    @GetMapping("/orders/{orderNumber}")
    @Operation(summary = "Get a single order by number")
    public OrderResponse getOrder(
        @PathVariable String orderNumber,
        @AuthenticationPrincipal UserDetails principal
    ) {
        return orderService.getOrder(principal.getUsername(), orderNumber);
    }

    @PostMapping("/orders/{orderNumber}/cancel")
    @Operation(summary = "Cancel an order (within 48-hour window)")
    public OrderResponse cancelOrder(
        @PathVariable String orderNumber,
        @AuthenticationPrincipal UserDetails principal
    ) {
        return orderService.cancelOrder(principal.getUsername(), orderNumber);
    }

    @PostMapping("/orders/{orderNumber}/reorder")
    @Operation(summary = "Add all items from a past order to the cart")
    public CartResponse reorder(
        @PathVariable String orderNumber,
        @RequestHeader(value = "X-Session-Key", required = false) String sessionKey,
        @AuthenticationPrincipal UserDetails principal
    ) {
        return orderService.reorder(principal.getUsername(), orderNumber, sessionKey);
    }
}
