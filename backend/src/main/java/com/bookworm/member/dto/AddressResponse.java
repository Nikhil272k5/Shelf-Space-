package com.bookworm.member.dto;

public record AddressResponse(
    Long id,
    String line1,
    String line2,
    String city,
    String state,
    String pin,
    String country,
    String label,
    boolean isDefault
) {}
