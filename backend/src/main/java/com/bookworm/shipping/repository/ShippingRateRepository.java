package com.bookworm.shipping.repository;

import com.bookworm.shipping.entity.ShippingRate;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ShippingRateRepository extends JpaRepository<ShippingRate, Long> {
    Optional<ShippingRate> findByPinPrefix(String pinPrefix);
    Optional<ShippingRate> findFirstByDefaultRateTrue();
}
