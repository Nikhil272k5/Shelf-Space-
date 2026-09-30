package com.bookworm.member.dto;

import jakarta.validation.constraints.*;

public record RegisterRequest(
    @NotBlank @Size(min = 1, max = 100) String firstName,
    @NotBlank @Size(min = 1, max = 100) String lastName,
    @NotBlank @Email String email,
    @NotBlank @Size(min = 8, max = 72) String password
) {}
