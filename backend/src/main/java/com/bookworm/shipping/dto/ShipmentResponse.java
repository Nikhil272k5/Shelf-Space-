package com.bookworm.shipping.dto;

import java.time.LocalDate;
import java.time.OffsetDateTime;

public record ShipmentResponse(
    String orderNumber,
    String courierName,
    String trackingNumber,
    String status,
    OffsetDateTime shippedAt,
    LocalDate expectedDeliveryDate,
    OffsetDateTime deliveredAt
) {}
