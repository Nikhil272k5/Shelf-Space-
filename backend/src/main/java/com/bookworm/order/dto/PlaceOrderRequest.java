package com.bookworm.order.dto;

import jakarta.validation.constraints.*;

public record PlaceOrderRequest(
    @NotNull Long addressId,
    @NotBlank @Pattern(regexp = "\\d{6}") String pin,
    String couponCode,
    @Min(0) int giftPointsUsed
) {}
