package com.bookworm.review.controller;

import com.bookworm.review.dto.*;
import com.bookworm.review.service.ReviewService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/books/{id}/reviews")
@Tag(name = "Reviews")
@RequiredArgsConstructor
public class ReviewController {

    private final ReviewService reviewService;

    @GetMapping
    @Operation(summary = "List reviews for a book")
    public Page<ReviewResponse> listReviews(
        @PathVariable Long id,
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "10") int size
    ) {
        return reviewService.listReviews(id, page, size);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Submit a review for a book")
    public ReviewResponse submitReview(
        @PathVariable Long id,
        @Valid @RequestBody ReviewRequest req,
        @AuthenticationPrincipal UserDetails principal
    ) {
        return reviewService.submitReview(id, req, principal.getUsername());
    }
}
