package com.bookworm.catalog.repository;

import com.bookworm.catalog.entity.Book;
import com.bookworm.catalog.entity.Book.Format;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

public interface BookRepository extends JpaRepository<Book, Long>, JpaSpecificationExecutor<Book> {

    Optional<Book> findBySlugAndActiveTrue(String slug);

    @Query("""
        SELECT DISTINCT b FROM Book b
        JOIN FETCH b.author a
        JOIN FETCH b.publisher p
        LEFT JOIN b.categories c
        WHERE b.active = true
          AND (:q IS NULL OR (
                LOWER(b.title) LIKE LOWER(CONCAT('%', :q, '%')) OR
                LOWER(a.name)  LIKE LOWER(CONCAT('%', :q, '%')) OR
                LOWER(p.name)  LIKE LOWER(CONCAT('%', :q, '%'))
              ))
          AND (:categoryId IS NULL OR c.id = :categoryId)
          AND (:publisherId IS NULL OR p.id = :publisherId)
          AND (:language IS NULL OR b.language = :language)
          AND (:format IS NULL OR b.format = :format)
          AND (:minPrice IS NULL OR b.price >= :minPrice)
          AND (:maxPrice IS NULL OR b.price <= :maxPrice)
        """)
    Page<Book> search(
        @Param("q") String q,
        @Param("categoryId") Long categoryId,
        @Param("publisherId") Long publisherId,
        @Param("language") String language,
        @Param("format") Format format,
        @Param("minPrice") BigDecimal minPrice,
        @Param("maxPrice") BigDecimal maxPrice,
        Pageable pageable
    );

    @Query("""
        SELECT b FROM Book b
        WHERE b.active = true
        ORDER BY b.copiesSold DESC
        """)
    List<Book> findTopBestsellers(Pageable pageable);

    @Query("""
        SELECT b FROM Book b
        WHERE b.active = true
        ORDER BY b.publishedDate DESC NULLS LAST
        """)
    List<Book> findNewLaunches(Pageable pageable);

    @Query("""
        SELECT b FROM Book b
        WHERE b.active = true
        ORDER BY b.averageRating DESC, b.copiesSold DESC
        """)
    List<Book> findTopRated(Pageable pageable);

    @Query("""
        SELECT b FROM Book b WHERE b.author.id = :authorId AND b.active = true
        ORDER BY b.publishedDate DESC NULLS LAST
        """)
    List<Book> findByAuthorIdAndActiveTrue(@Param("authorId") Long authorId);

    @Query(value = """
        SELECT b.* FROM books b
        JOIN book_related br ON br.related_book_id = b.id
        WHERE br.book_id = :bookId AND b.is_active = true
        LIMIT :limit
        """, nativeQuery = true)
    List<Book> findRelatedBooks(@Param("bookId") Long bookId, @Param("limit") int limit);

    @Query("""
        SELECT DISTINCT b FROM Book b
        JOIN b.categories c
        WHERE c.id IN :categoryIds
          AND b.active = true
          AND b.id NOT IN :excludeIds
        ORDER BY b.averageRating DESC
        """)
    List<Book> findByCategoriesExcluding(
        @Param("categoryIds") List<Long> categoryIds,
        @Param("excludeIds") List<Long> excludeIds,
        Pageable pageable
    );
}
