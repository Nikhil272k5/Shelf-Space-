package com.bookworm.order.repository;

import com.bookworm.order.entity.Order;
import com.bookworm.member.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface OrderRepository extends JpaRepository<Order, Long> {
    Optional<Order> findByOrderNumber(String orderNumber);
    Optional<Order> findByIdempotencyKey(String idempotencyKey);
    Page<Order> findByUserOrderByPlacedAtDesc(User user, Pageable pageable);
    Page<Order> findAllByOrderByPlacedAtDesc(Pageable pageable);
}
