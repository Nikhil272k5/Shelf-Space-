package com.bookworm.catalog.dto;

import java.util.List;

public record AuthorDetailResponse(
    Long id,
    String name,
    String slug,
    String bio,
    String photoUrl,
    String city,
    boolean followed,
    List<BookSummaryResponse> books
) {}
