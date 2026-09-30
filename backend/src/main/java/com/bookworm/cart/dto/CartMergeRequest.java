package com.bookworm.cart.dto;

import jakarta.validation.constraints.NotBlank;

public record CartMergeRequest(@NotBlank String sessionKey) {}
