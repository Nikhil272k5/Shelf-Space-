package com.bookworm.catalog.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

public record BookDetailResponse(
    Long id,
    String title,
    String slug,
    AuthorDetailResponse author,
    PublisherSummaryResponse publisher,
    String description,
    String longDescription,
    String pullQuote,
    String isbn,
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
    LocalDate publishedDate,
    String deliveryDate,
    boolean isWishlisted
) {}
