package com.bookworm.order.dto;

import com.bookworm.catalog.dto.BookSummaryResponse;
import com.bookworm.member.dto.AddressResponse;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.OffsetDateTime;
import java.util.List;

public record OrderResponse(
    Long id,
    String orderNumber,
    String status,
    List<OrderItemResponse> items,
    BigDecimal subtotal,
    String couponCode,
    BigDecimal discount,
    int giftPointsRedeemed,
    BigDecimal tax,
    BigDecimal deliveryCharge,
    BigDecimal totalAmount,
    AddressResponse shippingAddress,
    OffsetDateTime placedAt,
    OffsetDateTime cancellableUntil
) {
    public record OrderItemResponse(
        Long id,
        BookSummaryResponse book,
        String titleSnapshot,
        int quantity,
        BigDecimal unitPrice,
        BigDecimal lineTotal,
        LocalDate expectedDeliveryDate
    ) {}
}
