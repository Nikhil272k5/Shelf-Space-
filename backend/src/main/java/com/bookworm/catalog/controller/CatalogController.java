package com.bookworm.catalog.controller;

import com.bookworm.catalog.dto.*;
import com.bookworm.catalog.service.CatalogService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/v1")
@Tag(name = "Catalog")
@RequiredArgsConstructor
public class CatalogController {

    private final CatalogService catalogService;

    @GetMapping("/books")
    @Operation(summary = "List books with filters, search and pagination")
    public Page<BookSummaryResponse> listBooks(
        @RequestParam(required = false) String q,
        @RequestParam(required = false) Long categoryId,
        @RequestParam(required = false) Long publisherId,
        @RequestParam(required = false) String language,
        @RequestParam(required = false) String format,
        @RequestParam(required = false) BigDecimal minPrice,
        @RequestParam(required = false) BigDecimal maxPrice,
        @RequestParam(defaultValue = "RELEVANCE") String sort,
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "12") int size,
        @RequestParam(required = false) String pin
    ) {
        return catalogService.searchBooks(q, categoryId, publisherId, language, format,
            minPrice, maxPrice, sort, page, size, pin);
    }

    @GetMapping("/books/{slug}")
    @Operation(summary = "Get full book details by slug")
    public BookDetailResponse getBook(
        @PathVariable String slug,
        @RequestParam(required = false) String pin,
        @AuthenticationPrincipal UserDetails principal
    ) {
        String email = principal != null ? principal.getUsername() : null;
        return catalogService.getBook(slug, pin, email);
    }

    @GetMapping("/books/{id}/related")
    @Operation(summary = "Get related reads for a book")
    public List<BookSummaryResponse> getRelatedBooks(
        @PathVariable Long id,
        @RequestParam(defaultValue = "5") int size
    ) {
        return catalogService.getRelatedBooks(id, size);
    }

    @GetMapping("/categories")
    @Operation(summary = "Get the full category tree")
    public List<CategorySummaryResponse> listCategories() {
        return catalogService.getCategoryTree();
    }

    @GetMapping("/publishers")
    @Operation(summary = "List all publishers")
    public List<PublisherSummaryResponse> listPublishers() {
        return catalogService.listPublishers();
    }

    @GetMapping("/authors/{slug}")
    @Operation(summary = "Get author profile by slug")
    public AuthorDetailResponse getAuthor(
        @PathVariable String slug,
        @AuthenticationPrincipal UserDetails principal
    ) {
        String email = principal != null ? principal.getUsername() : null;
        return catalogService.getAuthor(slug, email);
    }

    @PostMapping("/authors/{id}/follow")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @Operation(summary = "Follow an author")
    public void followAuthor(@PathVariable Long id, @AuthenticationPrincipal UserDetails principal) {
        catalogService.followAuthor(id, principal.getUsername());
    }

    @DeleteMapping("/authors/{id}/follow")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @Operation(summary = "Unfollow an author")
    public void unfollowAuthor(@PathVariable Long id, @AuthenticationPrincipal UserDetails principal) {
        catalogService.unfollowAuthor(id, principal.getUsername());
    }

    @GetMapping("/authors/followed")
    @Operation(summary = "List authors the current user follows")
    public List<AuthorDetailResponse> listFollowedAuthors(@AuthenticationPrincipal UserDetails principal) {
        return catalogService.listFollowedAuthors(principal.getUsername());
    }
}
