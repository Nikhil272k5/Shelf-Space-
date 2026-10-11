package com.bookworm.order.service;

import com.bookworm.cart.entity.Cart;
import com.bookworm.cart.entity.CartItem;
import com.bookworm.cart.repository.CartItemRepository;
import com.bookworm.cart.service.CartService;
import com.bookworm.catalog.entity.Book;
import com.bookworm.catalog.repository.BookRepository;
import com.bookworm.catalog.service.CatalogService;
import com.bookworm.common.BusinessRuleException;
import com.bookworm.common.ConflictException;
import com.bookworm.common.ResourceNotFoundException;
import com.bookworm.member.dto.AddressResponse;
import com.bookworm.member.entity.Address;
import com.bookworm.member.entity.User;
import com.bookworm.member.repository.AddressRepository;
import com.bookworm.member.repository.UserRepository;
import com.bookworm.order.dto.*;
import com.bookworm.order.entity.Order;
import com.bookworm.order.entity.OrderItem;
import com.bookworm.order.repository.OrderRepository;
import com.bookworm.payment.entity.WalletTransaction;
import com.bookworm.payment.repository.WalletTransactionRepository;
import com.bookworm.shipping.entity.ShippingRate;
import com.bookworm.shipping.service.ShippingService;
import jakarta.persistence.EntityManager;
import jakarta.persistence.LockModeType;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.OffsetDateTime;
import java.util.*;
import java.util.concurrent.atomic.AtomicInteger;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
    private final UserRepository userRepository;
    private final AddressRepository addressRepository;
    private final BookRepository bookRepository;
    private final CartItemRepository cartItemRepository;
    private final CartService cartService;
    private final PricingService pricingService;
    private final ShippingService shippingService;
    private final WalletTransactionRepository walletTxRepo;
    private final CatalogService catalogService;
    private final EntityManager entityManager;

    private static final AtomicInteger SEQ = new AtomicInteger(200);

    public CouponValidateResponse validateCoupon(CouponValidateRequest req) {
        var couponOpt = pricingService.getCouponRepository().findByCodeIgnoreCase(req.code());
        if (couponOpt.isEmpty()) {
            return new CouponValidateResponse(false, java.math.BigDecimal.ZERO, "Coupon not found");
        }
        try {
            java.math.BigDecimal discount = pricingService.applyCoupon(
                couponOpt.get(), req.orderSubtotal() != null ? req.orderSubtotal() : java.math.BigDecimal.ZERO);
            return new CouponValidateResponse(true, discount, "Coupon applied");
        } catch (com.bookworm.common.BusinessRuleException e) {
            return new CouponValidateResponse(false, java.math.BigDecimal.ZERO, e.getMessage());
        }
    }

    /**
     * Places an order. Idempotent on the Idempotency-Key header:
     * replaying with the same key returns the original order unchanged.
     */
    @Transactional
    public OrderResponse placeOrder(String email, PlaceOrderRequest req, String idempotencyKey) {
        orderRepository.findByIdempotencyKey(idempotencyKey).ifPresent(existing -> {
            throw new com.bookworm.common.IdempotentReplayException(toResponse(existing));
        });

        User user = requireUser(email);
        Address address = addressRepository.findById(req.addressId())
            .orElseThrow(() -> new ResourceNotFoundException("Address not found: " + req.addressId()));
        if (!address.getUser().getId().equals(user.getId())) {
            throw new ResourceNotFoundException("Address not found: " + req.addressId());
        }

        Cart cart = cartService.resolveCartForOrder(email);
        List<CartItem> cartItems = cartItemRepository.findByCart(cart);
        if (cartItems.isEmpty()) {
            throw new BusinessRuleException("Cart is empty");
        }

        // Build quote to compute totals server-side
        QuoteRequest quoteReq = new QuoteRequest(
            req.pin(), req.couponCode(), req.giftPointsUsed(), user.getGiftPoints());
        QuoteResponse quote = pricingService.quoteCheckout(cart, quoteReq);

        // Lock books in a consistent order to prevent deadlocks, then decrement stock
        List<Long> bookIds = cartItems.stream()
            .map(ci -> ci.getBook().getId())
            .sorted()
            .toList();

        Map<Long, Book> lockedBooks = new LinkedHashMap<>();
        for (Long bookId : bookIds) {
            Book locked = entityManager.find(Book.class, bookId, LockModeType.PESSIMISTIC_WRITE);
            if (locked == null) throw new ResourceNotFoundException("Book not found: " + bookId);
            lockedBooks.put(bookId, locked);
        }

        ShippingRate rate = shippingService.rateForPin(req.pin());
        LocalDate deliveryDate = shippingService.deliveryDate(rate.getEtaDays());

        String orderNumber = generateOrderNumber();
        Order order = new Order();
        order.setOrderNumber(orderNumber);
        order.setUser(user);
        order.setAddress(address);
        order.setShippingName(user.getFirstName() + " " + user.getLastName());
        order.setShippingLine1(address.getLine1());
        order.setShippingLine2(address.getLine2());
        order.setShippingCity(address.getCity());
        order.setShippingState(address.getState());
        order.setShippingPin(address.getPin());
        order.setShippingCountry(address.getCountry());
        order.setSubtotal(quote.subtotal());
        order.setCouponCode(quote.couponCode());
        order.setDiscount(quote.discount());
        order.setGiftPointsRedeemed(quote.giftPointsUsed());
        order.setTax(quote.tax());
        order.setDeliveryCharge(quote.deliveryCharge());
        order.setTotalAmount(quote.totalAmount());
        order.setIdempotencyKey(idempotencyKey);
        order.setPlacedAt(OffsetDateTime.now());
        order.setCancellableUntil(OffsetDateTime.now().plusHours(48));
        orderRepository.save(order);

        for (CartItem ci : cartItems) {
            Book book = lockedBooks.get(ci.getBook().getId());
            if (book.getStockQuantity() < ci.getQuantity()) {
                throw new ConflictException("Insufficient stock for: " + book.getTitle());
            }
            book.setStockQuantity(book.getStockQuantity() - ci.getQuantity());
            bookRepository.save(book);

            OrderItem item = new OrderItem();
            item.setOrder(order);
            item.setBook(book);
            item.setTitleSnapshot(book.getTitle());
            item.setQuantity(ci.getQuantity());
            item.setUnitPrice(book.getPrice());
            item.setLineTotal(book.getPrice().multiply(BigDecimal.valueOf(ci.getQuantity())));
            item.setExpectedDeliveryDate(deliveryDate);
            entityManager.persist(item);
        }

        // Debit gift points
        if (quote.giftPointsUsed() > 0) {
            user.setGiftPoints(user.getGiftPoints() - quote.giftPointsUsed());
            userRepository.save(user);
            WalletTransaction debit = new WalletTransaction();
            debit.setUser(user);
            debit.setType(WalletTransaction.Type.DEBIT);
            debit.setPoints(quote.giftPointsUsed());
            debit.setReason("Redeemed for order " + orderNumber);
            debit.setOrder(order);
            walletTxRepo.save(debit);
        }

        // Increment coupon usage
        if (quote.couponCode() != null) {
            entityManager.createQuery(
                "UPDATE Coupon c SET c.timesUsed = c.timesUsed + 1 WHERE c.code = :code")
                .setParameter("code", quote.couponCode())
                .executeUpdate();
        }

        cartService.clearCart(cart);
        entityManager.refresh(order);
        return toResponse(order);
    }

    @Transactional(readOnly = true)
    public Page<OrderResponse> listOrders(String email, int page, int size) {
        User user = requireUser(email);
        return orderRepository.findByUserOrderByPlacedAtDesc(user, PageRequest.of(page, size))
            .map(this::toResponse);
    }

    @Transactional(readOnly = true)
    public Page<OrderResponse> listAllOrders(int page, int size) {
        return orderRepository.findAllByOrderByPlacedAtDesc(PageRequest.of(page, size))
            .map(this::toResponse);
    }

    @Transactional(readOnly = true)
    public OrderResponse getOrder(String email, String orderNumber) {
        Order order = orderRepository.findByOrderNumber(orderNumber)
            .orElseThrow(() -> new ResourceNotFoundException("Order not found: " + orderNumber));
        User user = requireUser(email);
        if (!order.getUser().getId().equals(user.getId())) {
            throw new ResourceNotFoundException("Order not found: " + orderNumber);
        }
        return toResponse(order);
    }

    /**
     * Cancels an order if within the 48-hour cancellation window and the order
     * is in a cancellable status (CREATED, PAID, CONFIRMED).
     * Restores stock, writes a wallet credit for redeemed points, and marks refunded.
     */
    @Transactional
    public OrderResponse cancelOrder(String email, String orderNumber) {
        Order order = orderRepository.findByOrderNumber(orderNumber)
            .orElseThrow(() -> new ResourceNotFoundException("Order not found: " + orderNumber));
        User user = requireUser(email);
        if (!order.getUser().getId().equals(user.getId())) {
            throw new ResourceNotFoundException("Order not found: " + orderNumber);
        }

        if (!order.getStatus().isCancellable()) {
            throw new BusinessRuleException(
                "Order " + orderNumber + " cannot be cancelled in status " + order.getStatus());
        }
        if (OffsetDateTime.now().isAfter(order.getCancellableUntil())) {
            throw new BusinessRuleException(
                "Cancellation window has expired for order " + orderNumber);
        }

        // Restore stock
        for (OrderItem item : order.getItems()) {
            if (item.getBook() != null) {
                Book book = entityManager.find(Book.class, item.getBook().getId(),
                    LockModeType.PESSIMISTIC_WRITE);
                if (book != null) {
                    book.setStockQuantity(book.getStockQuantity() + item.getQuantity());
                    bookRepository.save(book);
                }
            }
        }

        // Return gift points
        if (order.getGiftPointsRedeemed() > 0) {
            user.setGiftPoints(user.getGiftPoints() + order.getGiftPointsRedeemed());
            userRepository.save(user);
            WalletTransaction credit = new WalletTransaction();
            credit.setUser(user);
            credit.setType(WalletTransaction.Type.CREDIT);
            credit.setPoints(order.getGiftPointsRedeemed());
            credit.setReason("Refund for cancelled order " + orderNumber);
            credit.setOrder(order);
            walletTxRepo.save(credit);
        }

        order.setStatus(Order.Status.CANCELLED);
        orderRepository.save(order);
        return toResponse(order);
    }

    /**
     * Adds all items from a past order into the active cart, using current prices.
     * Items with no stock are skipped (not a hard error).
     */
    @Transactional
    public com.bookworm.cart.dto.CartResponse reorder(
        String email, String orderNumber, String sessionKey) {
        Order order = orderRepository.findByOrderNumber(orderNumber)
            .orElseThrow(() -> new ResourceNotFoundException("Order not found: " + orderNumber));
        User user = requireUser(email);
        if (!order.getUser().getId().equals(user.getId())) {
            throw new ResourceNotFoundException("Order not found: " + orderNumber);
        }
        for (OrderItem item : order.getItems()) {
            if (item.getBook() != null && item.getBook().isActive()
                && item.getBook().getStockQuantity() > 0) {
                try {
                    cartService.addItem(email, sessionKey,
                        new com.bookworm.cart.dto.CartItemRequest(
                            item.getBook().getId(),
                            Math.min(item.getQuantity(), item.getBook().getStockQuantity())
                        ));
                } catch (ConflictException ignored) {
                    // Skip books with insufficient stock rather than failing the whole reorder
                }
            }
        }
        return cartService.getOrCreateCart(email, sessionKey);
    }

    private String generateOrderNumber() {
        int year = java.time.Year.now().getValue();
        int seq = SEQ.incrementAndGet();
        return String.format("BW-%d-%06d", year, seq);
    }

    private OrderResponse toResponse(Order order) {
        List<OrderResponse.OrderItemResponse> items = order.getItems().stream()
            .map(item -> new OrderResponse.OrderItemResponse(
                item.getId(),
                item.getBook() != null ? catalogService.toSummary(item.getBook(), null) : null,
                item.getTitleSnapshot(),
                item.getQuantity(),
                item.getUnitPrice(),
                item.getLineTotal(),
                item.getExpectedDeliveryDate()
            ))
            .toList();

        Address a = order.getAddress();
        AddressResponse addr = a != null
            ? new AddressResponse(a.getId(), a.getLine1(), a.getLine2(), a.getCity(),
                a.getState(), a.getPin(), a.getCountry(), a.getLabel(), a.isDefaultAddress())
            : new AddressResponse(null, order.getShippingLine1(), order.getShippingLine2(),
                order.getShippingCity(), order.getShippingState(), order.getShippingPin(),
                order.getShippingCountry(), null, false);

        return new OrderResponse(
            order.getId(), order.getOrderNumber(), order.getStatus().name(),
            items, order.getSubtotal(), order.getCouponCode(), order.getDiscount(),
            order.getGiftPointsRedeemed(), order.getTax(), order.getDeliveryCharge(),
            order.getTotalAmount(), addr, order.getPlacedAt(), order.getCancellableUntil()
        );
    }

    private User requireUser(String email) {
        return userRepository.findByEmail(email)
            .orElseThrow(() -> new ResourceNotFoundException("User not found"));
    }
}
