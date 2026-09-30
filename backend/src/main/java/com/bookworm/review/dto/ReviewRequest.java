package com.bookworm.review.dto;

import jakarta.validation.constraints.*;

public record ReviewRequest(
    @Min(1) @Max(5) int rating,
    @NotBlank @Size(min = 1, max = 100) String body
) {}
