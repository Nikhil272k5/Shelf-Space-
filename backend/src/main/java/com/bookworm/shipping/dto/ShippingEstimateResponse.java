package com.bookworm.shipping.dto;

import java.math.BigDecimal;

public record ShippingEstimateResponse(
    String pin,
    int etaDays,
    BigDecimal baseRate,
    BigDecimal freeAboveAmount,
    String deliveryDate
) {}
