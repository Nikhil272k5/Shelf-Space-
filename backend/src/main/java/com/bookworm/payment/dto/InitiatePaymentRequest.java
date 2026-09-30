package com.bookworm.payment.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record InitiatePaymentRequest(
    @NotBlank String orderNumber,
    @NotNull String method,
    String cardLast4,
    String maskedCardNumber,
    String nameOnCard,
    String expiry,
    String vpa
) {}
