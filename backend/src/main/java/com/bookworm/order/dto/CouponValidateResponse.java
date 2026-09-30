package com.bookworm.order.dto;

import java.math.BigDecimal;

public record CouponValidateResponse(boolean valid, BigDecimal discount, String message) {}
