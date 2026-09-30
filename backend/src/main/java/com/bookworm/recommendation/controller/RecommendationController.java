package com.bookworm.recommendation.controller;

import com.bookworm.catalog.dto.BookSummaryResponse;
import com.bookworm.recommendation.service.RecommendationService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/recommendations")
@Tag(name = "Recommendations")
@RequiredArgsConstructor
public class RecommendationController {

    private final RecommendationService recommendationService;

    @GetMapping("/for-me")
    @Operation(summary = "Personalised recommendations")
    public List<BookSummaryResponse> recommendForMe(
        @RequestParam(defaultValue = "10") int size,
        @RequestParam(required = false) String pin,
        @AuthenticationPrincipal UserDetails principal
    ) {
        String email = principal != null ? principal.getUsername() : null;
        return recommendationService.recommendForUser(email, size, pin);
    }

    @GetMapping("/bestsellers")
    @Operation(summary = "Bestsellers this month")
    public List<BookSummaryResponse> bestsellers(
        @RequestParam(defaultValue = "10") int size,
        @RequestParam(required = false) String pin
    ) {
        return recommendationService.bestsellers(size, pin);
    }

    @GetMapping("/new-launches")
    @Operation(summary = "Recently published books")
    public List<BookSummaryResponse> newLaunches(
        @RequestParam(defaultValue = "10") int size,
        @RequestParam(required = false) String pin
    ) {
        return recommendationService.newLaunches(size, pin);
    }
}
