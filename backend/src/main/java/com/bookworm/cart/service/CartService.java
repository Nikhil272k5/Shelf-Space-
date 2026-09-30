package com.bookworm.cart.service;

import com.bookworm.cart.dto.*;
import com.bookworm.cart.entity.*;
import com.bookworm.cart.repository.*;
import com.bookworm.catalog.dto.BookSummaryResponse;
import com.bookworm.catalog.entity.Book;
import com.bookworm.catalog.repository.BookRepository;
import com.bookworm.catalog.service.CatalogService;
import com.bookworm.common.ConflictException;
import com.bookworm.common.ResourceNotFoundException;
import com.bookworm.member.entity.User;
import com.bookworm.member.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class CartService {

    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final BookRepository bookRepository;
    private final UserRepository userRepository;
    private final CatalogService catalogService;

    @Transactional
    public CartResponse getOrCreateCart(String email, String sessionKey) {
        Cart cart = resolveCart(email, sessionKey);
        return toResponse(cart);
    }

    @Transactional
    public CartResponse addItem(String email, String sessionKey, CartItemRequest req) {
        Cart cart = resolveCart(email, sessionKey);
        Book book = bookRepository.findById(req.bookId())
            .orElseThrow(() -> new ResourceNotFoundException("Book not found: " + req.bookId()));

        if (!book.isActive()) {
            throw new ResourceNotFoundException("Book not available");
        }

        CartItem existing = cartItemRepository.findByCartAndBook(cart, book).orElse(null);
        int totalRequested = (existing != null ? existing.getQuantity() : 0) + req.quantity();
        if (totalRequested > book.getStockQuantity()) {
            throw new ConflictException("Insufficient stock for: " + book.getTitle());
        }

        if (existing != null) {
            existing.setQuantity(existing.getQuantity() + req.quantity());
            cartItemRepository.save(existing);
        } else {
            CartItem item = new CartItem();
            item.setCart(cart);
            item.setBook(book);
            item.setQuantity(req.quantity());
            item.setUnitPriceSnapshot(book.getPrice());
            cartItemRepository.save(item);
        }
        return toResponse(cart);
    }

    @Transactional
    public CartResponse updateItem(Long itemId, CartItemPatch patch, String email, String sessionKey) {
        CartItem item = cartItemRepository.findById(itemId)
            .orElseThrow(() -> new ResourceNotFoundException("Cart item not found: " + itemId));
        ensureCartOwnership(item.getCart(), email, sessionKey);
        item.setQuantity(patch.quantity());
        cartItemRepository.save(item);
        return toResponse(item.getCart());
    }

    @Transactional
    public CartResponse removeItem(Long itemId, String email, String sessionKey) {
        CartItem item = cartItemRepository.findById(itemId)
            .orElseThrow(() -> new ResourceNotFoundException("Cart item not found: " + itemId));
        ensureCartOwnership(item.getCart(), email, sessionKey);
        Cart cart = item.getCart();
        cartItemRepository.delete(item);
        return toResponse(cart);
    }

    @Transactional
    public CartResponse mergeCarts(String email, String guestSessionKey) {
        User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Cart userCart = cartRepository.findByUserAndStatus(user, Cart.Status.ACTIVE)
            .orElseGet(() -> createUserCart(user));

        cartRepository.findBySessionKeyAndStatus(guestSessionKey, Cart.Status.ACTIVE)
            .ifPresent(guestCart -> {
                List<CartItem> guestItems = cartItemRepository.findByCart(guestCart);
                for (CartItem gi : guestItems) {
                    cartItemRepository.findByCartAndBook(userCart, gi.getBook())
                        .ifPresentOrElse(
                            ui -> {
                                ui.setQuantity(ui.getQuantity() + gi.getQuantity());
                                cartItemRepository.save(ui);
                            },
                            () -> {
                                gi.setCart(userCart);
                                cartItemRepository.save(gi);
                            }
                        );
                }
                guestCart.setStatus(Cart.Status.MERGED);
                cartRepository.save(guestCart);
            });

        return toResponse(userCart);
    }

    public Cart resolveCartForOrder(String email) {
        User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return cartRepository.findByUserAndStatus(user, Cart.Status.ACTIVE)
            .orElseThrow(() -> new ResourceNotFoundException("Active cart not found"));
    }

    @Transactional
    public void clearCart(Cart cart) {
        cartItemRepository.deleteByCart(cart);
    }

    private Cart resolveCart(String email, String sessionKey) {
        if (email != null) {
            User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
            return cartRepository.findByUserAndStatus(user, Cart.Status.ACTIVE)
                .orElseGet(() -> createUserCart(user));
        }
        String key = sessionKey != null ? sessionKey : UUID.randomUUID().toString();
        return cartRepository.findBySessionKeyAndStatus(key, Cart.Status.ACTIVE)
            .orElseGet(() -> createGuestCart(key));
    }

    private Cart createUserCart(User user) {
        Cart cart = new Cart();
        cart.setUser(user);
        cart.setSessionKey(UUID.randomUUID().toString());
        return cartRepository.save(cart);
    }

    private Cart createGuestCart(String sessionKey) {
        Cart cart = new Cart();
        cart.setSessionKey(sessionKey);
        return cartRepository.save(cart);
    }

    private void ensureCartOwnership(Cart cart, String email, String sessionKey) {
        if (email != null) {
            User user = userRepository.findByEmail(email).orElse(null);
            if (user != null && cart.getUser() != null && cart.getUser().getId().equals(user.getId())) return;
        }
        if (sessionKey != null && sessionKey.equals(cart.getSessionKey())) return;
        throw new com.bookworm.common.BusinessRuleException("Cart item does not belong to your cart");
    }

    private CartResponse toResponse(Cart cart) {
        List<CartItem> items = cartItemRepository.findByCart(cart);
        List<CartResponse.CartItemResponse> itemDtos = items.stream()
            .map(item -> {
                BookSummaryResponse bookDto = catalogService.toSummary(item.getBook(), null);
                return new CartResponse.CartItemResponse(
                    item.getId(), bookDto, item.getQuantity(),
                    item.getUnitPriceSnapshot(),
                    item.getBook().getPrice()
                        .multiply(BigDecimal.valueOf(item.getQuantity()))
                );
            })
            .toList();

        int itemCount = items.stream().mapToInt(CartItem::getQuantity).sum();
        return new CartResponse(cart.getId(), cart.getSessionKey(), itemDtos, itemCount);
    }
}
