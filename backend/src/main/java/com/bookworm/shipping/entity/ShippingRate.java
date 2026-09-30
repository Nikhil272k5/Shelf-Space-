package com.bookworm.shipping.entity;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;

@Entity
@Table(name = "shipping_rates")
@Getter @Setter @NoArgsConstructor
public class ShippingRate {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "pin_prefix", unique = true, length = 3)
    private String pinPrefix;

    @Column(name = "base_rate", nullable = false, precision = 8, scale = 2)
    private BigDecimal baseRate;

    @Column(name = "free_above_amount", nullable = false, precision = 10, scale = 2)
    private BigDecimal freeAboveAmount;

    @Column(name = "eta_days", nullable = false)
    private int etaDays;

    @Column(name = "is_default", nullable = false)
    private boolean defaultRate = false;
}
