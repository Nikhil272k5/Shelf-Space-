package com.bookworm.member.dto;

import jakarta.validation.constraints.*;

public record AddressRequest(
    @NotBlank String line1,
    String line2,
    @NotBlank @Size(min = 2, max = 100) String city,
    @NotBlank @Size(min = 2, max = 100) String state,
    @NotBlank @Pattern(regexp = "\\d{6}", message = "Pin must be 6 digits") String pin,
    String country,
    String label,
    boolean isDefault
) {}
