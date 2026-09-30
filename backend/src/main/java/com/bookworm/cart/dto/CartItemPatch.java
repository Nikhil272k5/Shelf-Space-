package com.bookworm.cart.dto;

import jakarta.validation.constraints.Min;

public record CartItemPatch(@Min(1) int quantity) {}
