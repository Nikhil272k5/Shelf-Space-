package com.bookworm.payment.entity;

import com.bookworm.order.entity.Order;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.math.BigDecimal;
import java.time.OffsetDateTime;

@Entity
@Table(name = "payments")
@Getter @Setter @NoArgsConstructor
public class Payment {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "order_id", nullable = false)
    private Order order;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private Method method;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private Status status = Status.INITIATED;

    @Column(nullable = false, precision = 12, scale = 2)
    private BigDecimal amount;

    @Column(name = "card_last4", length = 4)
    private String cardLast4;

    @Column(name = "masked_reference", length = 100)
    private String maskedReference;

    @Column(name = "transaction_reference", unique = true, length = 100)
    private String transactionReference;

    @Column(name = "gateway_response", columnDefinition = "TEXT")
    private String gatewayResponse;

    @Column(name = "idempotency_key", nullable = false, unique = true, length = 36)
    private String idempotencyKey;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private OffsetDateTime createdAt;

    public enum Method { CREDIT_CARD, DEBIT_CARD, UPI, WALLET }

    public enum Status {
        INITIATED, SUCCESS, FAILED, REFUNDED;

        public boolean canTransitionTo(Status next) {
            return switch (this) {
                case INITIATED -> next == SUCCESS || next == FAILED;
                case SUCCESS   -> next == REFUNDED;
                default        -> false;
            };
        }
    }
}
