package com.bookworm.member.dto;

public record TokenResponse(
    String accessToken,
    String refreshToken,
    int expiresIn
) {}
