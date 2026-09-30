package com.bookworm.payment.controller;

import com.bookworm.payment.dto.*;
import com.bookworm.payment.service.PaymentService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/payments")
@Tag(name = "Payment")
@RequiredArgsConstructor
public class PaymentController {

    private final PaymentService paymentService;

    @PostMapping("/initiate")
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Initiate payment for an order")
    public PaymentResponse initiatePayment(
        @Valid @RequestBody InitiatePaymentRequest req,
        @RequestHeader("Idempotency-Key") String idempotencyKey,
        @AuthenticationPrincipal UserDetails principal
    ) {
        return paymentService.initiatePayment(req, principal.getUsername(), idempotencyKey);
    }

    @GetMapping("/{reference}")
    @Operation(summary = "Get payment status")
    public PaymentResponse getPayment(
        @PathVariable String reference,
        @AuthenticationPrincipal UserDetails principal
    ) {
        return paymentService.getPayment(reference, principal.getUsername());
    }

    @PostMapping("/{reference}/refund")
    @Operation(summary = "Issue a refund")
    public PaymentResponse refundPayment(
        @PathVariable String reference,
        @AuthenticationPrincipal UserDetails principal
    ) {
        return paymentService.refundPayment(reference, principal.getUsername());
    }
}
