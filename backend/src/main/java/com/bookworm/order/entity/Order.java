package com.bookworm.order.entity;

import com.bookworm.common.AuditableEntity;
import com.bookworm.member.entity.Address;
import com.bookworm.member.entity.User;
import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.OffsetDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "orders")
@Getter @Setter @NoArgsConstructor
public class Order extends AuditableEntity {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "order_number", nullable = false, unique = true, length = 20)
    private String orderNumber;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "address_id")
    private Address address;

    @Column(name = "shipping_name",    nullable = false, length = 200)
    private String shippingName;
    @Column(name = "shipping_line1",   nullable = false)
    private String shippingLine1;
    @Column(name = "shipping_line2")
    private String shippingLine2;
    @Column(name = "shipping_city",    nullable = false, length = 100)
    private String shippingCity;
    @Column(name = "shipping_state",   nullable = false, length = 100)
    private String shippingState;
    @Column(name = "shipping_pin",     nullable = false, length = 10)
    private String shippingPin;
    @Column(name = "shipping_country", nullable = false, length = 100)
    private String shippingCountry;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private Status status = Status.CREATED;

    @Column(nullable = false, precision = 12, scale = 2)
    private BigDecimal subtotal;

    @Column(name = "coupon_code", length = 50)
    private String couponCode;

    @Column(nullable = false, precision = 12, scale = 2)
    private BigDecimal discount = BigDecimal.ZERO;

    @Column(name = "gift_points_redeemed", nullable = false)
    private int giftPointsRedeemed = 0;

    @Column(nullable = false, precision = 12, scale = 2)
    private BigDecimal tax;

    @Column(name = "delivery_charge", nullable = false, precision = 12, scale = 2)
    private BigDecimal deliveryCharge;

    @Column(name = "total_amount", nullable = false, precision = 12, scale = 2)
    private BigDecimal totalAmount;

    @Column(name = "idempotency_key", nullable = false, unique = true, length = 36)
    private String idempotencyKey;

    @Column(name = "placed_at", nullable = false)
    private OffsetDateTime placedAt;

    @Column(name = "cancellable_until", nullable = false)
    private OffsetDateTime cancellableUntil;

    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<OrderItem> items = new ArrayList<>();

    public enum Status {
        CREATED, PAID, CONFIRMED, SHIPPED, DELIVERED, CANCELLED, RETURNED;

        public boolean isCancellable() {
            return this == CREATED || this == PAID || this == CONFIRMED;
        }
    }
}
