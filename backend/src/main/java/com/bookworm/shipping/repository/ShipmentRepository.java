package com.bookworm.shipping.repository;

import com.bookworm.order.entity.Order;
import com.bookworm.shipping.entity.Shipment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ShipmentRepository extends JpaRepository<Shipment, Long> {
    Optional<Shipment> findByOrder(Order order);
}
