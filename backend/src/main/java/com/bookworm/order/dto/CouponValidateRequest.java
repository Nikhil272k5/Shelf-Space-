package com.bookworm.order.dto;

import jakarta.validation.constraints.NotBlank;
import java.math.BigDecimal;

public record CouponValidateRequest(@NotBlank String code, BigDecimal orderSubtotal) {}
