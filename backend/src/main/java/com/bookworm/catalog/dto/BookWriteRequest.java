package com.bookworm.catalog.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

public record BookWriteRequest(
    @NotBlank String title,
    @NotNull Long authorId,
    @NotNull Long publisherId,
    List<Long> categoryIds,
    @NotBlank String description,
    String longDescription,
    String pullQuote,
    String isbn,
    String language,
    @NotBlank String format,
    @NotNull @Positive BigDecimal price,
    @NotNull @Positive BigDecimal mrp,
    String coverImageUrl,
    String accentColour,
    int stockQuantity,
    LocalDate publishedDate
) {}
