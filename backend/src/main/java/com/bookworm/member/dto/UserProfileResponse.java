package com.bookworm.member.dto;

public record UserProfileResponse(
    Long id,
    String email,
    String firstName,
    String lastName,
    String phone,
    String role,
    int giftPoints
) {}
