package com.bookworm.cart.dto;

import com.bookworm.catalog.dto.BookSummaryResponse;

import java.math.BigDecimal;
import java.util.List;

public record CartResponse(
    Long id,
    String sessionKey,
    List<CartItemResponse> items,
    int itemCount
) {
    public record CartItemResponse(
        Long id,
        BookSummaryResponse book,
        int quantity,
        BigDecimal unitPriceSnapshot,
        BigDecimal lineTotal
    ) {}
}
