package com.bookworm.catalog.dto;

import java.util.List;

public record CategorySummaryResponse(Long id, String name, String slug, List<CategorySummaryResponse> children) {}
