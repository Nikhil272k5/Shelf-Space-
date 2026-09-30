package com.bookworm.cart.repository;

import com.bookworm.cart.entity.Cart;
import com.bookworm.member.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface CartRepository extends JpaRepository<Cart, Long> {
    Optional<Cart> findByUserAndStatus(User user, Cart.Status status);
    Optional<Cart> findBySessionKeyAndStatus(String sessionKey, Cart.Status status);
    Optional<Cart> findBySessionKey(String sessionKey);
}
