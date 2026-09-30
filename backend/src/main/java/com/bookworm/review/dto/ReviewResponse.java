package com.bookworm.review.dto;

import java.time.OffsetDateTime;

public record ReviewResponse(
    Long id,
    String reviewerName,
    int rating,
    String body,
    OffsetDateTime createdAt
) {}
