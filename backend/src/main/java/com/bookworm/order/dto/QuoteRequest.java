package com.bookworm.order.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public record QuoteRequest(
    @NotBlank @Pattern(regexp = "\\d{6}") String pin,
    String couponCode,
    @Min(0) int giftPointsUsed,
    int availableGiftPoints
) {
    public QuoteRequest {
        if (giftPointsUsed < 0) giftPointsUsed = 0;
        if (availableGiftPoints < 0) availableGiftPoints = 0;
    }
}
