package com.bookworm.order;

import com.bookworm.order.entity.Coupon;
import com.bookworm.order.repository.CouponRepository;
import com.bookworm.order.service.PricingService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class PricingServiceTest {

    @Mock
    private CouponRepository couponRepository;

    @InjectMocks
    private PricingService pricingService;

    private Coupon sampleCoupon;

    @BeforeEach
    void setUp() {
        sampleCoupon = new Coupon();
        sampleCoupon.setCode("WELCOME100");
        sampleCoupon.setType(Coupon.Type.FLAT);
        sampleCoupon.setValue(new BigDecimal("100.00"));
        sampleCoupon.setMinOrderValue(new BigDecimal("500.00"));
        sampleCoupon.setValidFrom(LocalDate.now().minusDays(5));
        sampleCoupon.setValidTo(LocalDate.now().plusDays(5));
        sampleCoupon.setUsageLimit(100);
        sampleCoupon.setTimesUsed(10);
        sampleCoupon.setActive(true);
    }

    @Test
    void applyCoupon_ValidCoupon_ReturnsDiscount() {
        BigDecimal discount = pricingService.applyCoupon(sampleCoupon, new BigDecimal("600.00"));
        assertEquals(new BigDecimal("100.00"), discount);
    }

    @Test
    void applyCoupon_BelowMinOrder_ThrowsException() {
        assertThrows(RuntimeException.class, () -> {
            pricingService.applyCoupon(sampleCoupon, new BigDecimal("400.00"));
        });
    }
}
