package com.bookworm.catalog.dto;

import java.math.BigDecimal;
import java.util.List;

public record BookSummaryResponse(
    Long id,
    String title,
    String slug,
    AuthorSummaryResponse author,
    String description,
    String format,
    String language,
    List<CategorySummaryResponse> categories,
    BigDecimal price,
    BigDecimal mrp,
    String coverImageUrl,
    String accentColour,
    BigDecimal averageRating,
    int copiesSold,
    int stockQuantity,
    String deliveryDate
) {}
