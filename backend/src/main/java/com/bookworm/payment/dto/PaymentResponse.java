package com.bookworm.payment.dto;

import java.math.BigDecimal;

public record PaymentResponse(
    String reference,
    String status,
    String method,
    BigDecimal amount,
    String maskedReference
) {}
