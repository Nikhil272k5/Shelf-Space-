package com.bookworm.payment.repository;

import com.bookworm.order.entity.Order;
import com.bookworm.payment.entity.Payment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface PaymentRepository extends JpaRepository<Payment, Long> {
    Optional<Payment> findByIdempotencyKey(String idempotencyKey);
    Optional<Payment> findByTransactionReference(String reference);
    Optional<Payment> findFirstByOrderOrderByCreatedAtDesc(Order order);
}
