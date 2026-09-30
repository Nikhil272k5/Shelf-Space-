package com.bookworm.catalog.controller;

import com.bookworm.catalog.dto.*;
import com.bookworm.catalog.entity.*;
import com.bookworm.catalog.repository.*;
import com.bookworm.common.ResourceNotFoundException;
import com.bookworm.order.dto.OrderResponse;
import com.bookworm.order.service.OrderService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.HashSet;
import java.util.Set;

@RestController
@RequestMapping("/api/v1/admin")
@Tag(name = "Admin")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final BookRepository bookRepository;
    private final AuthorRepository authorRepository;
    private final PublisherRepository publisherRepository;
    private final CategoryRepository categoryRepository;
    private final OrderService orderService;

    @PostMapping("/books")
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Create a new book (ADMIN only)")
    public BookDetailResponse createBook(@Valid @RequestBody BookWriteRequest req) {
        return upsertBook(new Book(), req);
    }

    @PutMapping("/books/{id}")
    @Operation(summary = "Update a book (ADMIN only)")
    public BookDetailResponse updateBook(@PathVariable Long id, @Valid @RequestBody BookWriteRequest req) {
        Book book = bookRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Book not found: " + id));
        return upsertBook(book, req);
    }

    @DeleteMapping("/books/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @Operation(summary = "Deactivate a book (ADMIN only)")
    public void deactivateBook(@PathVariable Long id) {
        Book book = bookRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Book not found: " + id));
        book.setActive(false);
        bookRepository.save(book);
    }

    @GetMapping("/orders")
    @Operation(summary = "List all orders (ADMIN only)")
    public Page<OrderResponse> listAllOrders(
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "20") int size
    ) {
        return orderService.listAllOrders(page, size);
    }

    private BookDetailResponse upsertBook(Book book, BookWriteRequest req) {
        Author author = authorRepository.findById(req.authorId())
            .orElseThrow(() -> new ResourceNotFoundException("Author not found: " + req.authorId()));
        Publisher publisher = publisherRepository.findById(req.publisherId())
            .orElseThrow(() -> new ResourceNotFoundException("Publisher not found: " + req.publisherId()));

        book.setTitle(req.title());
        book.setSlug(req.title().toLowerCase().replaceAll("[^a-z0-9]+", "-")
            .replaceAll("^-|-$", ""));
        book.setAuthor(author);
        book.setPublisher(publisher);
        book.setDescription(req.description());
        book.setLongDescription(req.longDescription());
        book.setPullQuote(req.pullQuote());
        book.setIsbn(req.isbn());
        book.setLanguage(req.language() != null ? req.language() : "English");
        book.setFormat(Book.Format.valueOf(req.format().toUpperCase()));
        book.setPrice(req.price());
        book.setMrp(req.mrp());
        book.setCoverImageUrl(req.coverImageUrl());
        book.setAccentColour(req.accentColour());
        book.setStockQuantity(req.stockQuantity());
        book.setPublishedDate(req.publishedDate());
        book.setActive(true);

        if (req.categoryIds() != null && !req.categoryIds().isEmpty()) {
            Set<Category> cats = new HashSet<>(categoryRepository.findAllById(req.categoryIds()));
            book.setCategories(cats);
        }

        Book saved = bookRepository.save(book);

        return new BookDetailResponse(
            saved.getId(), saved.getTitle(), saved.getSlug(),
            new AuthorDetailResponse(author.getId(), author.getName(), author.getSlug(),
                author.getBio(), author.getPhotoUrl(), author.getCity(), false, java.util.List.of()),
            new PublisherSummaryResponse(publisher.getId(), publisher.getName()),
            saved.getDescription(), saved.getLongDescription(), saved.getPullQuote(),
            saved.getIsbn(), saved.getFormat().name(), saved.getLanguage(),
            saved.getCategories().stream()
                .map(c -> new CategorySummaryResponse(c.getId(), c.getName(), c.getSlug(), java.util.List.of()))
                .toList(),
            saved.getPrice(), saved.getMrp(), saved.getCoverImageUrl(), saved.getAccentColour(),
            saved.getAverageRating(), saved.getCopiesSold(), saved.getStockQuantity(),
            saved.getPublishedDate(), null, false
        );
    }
}
