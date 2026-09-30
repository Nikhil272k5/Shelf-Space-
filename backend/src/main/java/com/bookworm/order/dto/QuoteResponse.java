package com.bookworm.order.dto;

import java.math.BigDecimal;

public record QuoteResponse(
    BigDecimal subtotal,
    String couponCode,
    BigDecimal discount,
    BigDecimal giftDiscount,
    BigDecimal taxableAmount,
    BigDecimal tax,
    BigDecimal deliveryCharge,
    BigDecimal totalAmount,
    int giftPointsUsed
) {}
