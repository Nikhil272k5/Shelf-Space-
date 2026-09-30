package com.bookworm.shipping.service;

import com.bookworm.shipping.entity.ShippingRate;
import com.bookworm.shipping.repository.ShippingRateRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.Locale;

@Service
@RequiredArgsConstructor
public class ShippingService {

    private final ShippingRateRepository rateRepository;

    private static final DateTimeFormatter DELIVERY_FORMAT =
        DateTimeFormatter.ofPattern("EEE, d MMM", Locale.ENGLISH);

    /** Returns the shipping rate row for a given 6-digit pin. Falls back to the default row. */
    public ShippingRate rateForPin(String pin) {
        if (pin == null || pin.length() < 3) {
            return defaultRate();
        }
        String prefix = pin.substring(0, 3);
        return rateRepository.findByPinPrefix(prefix).orElseGet(this::defaultRate);
    }

    private ShippingRate defaultRate() {
        return rateRepository.findFirstByDefaultRateTrue()
            .orElseThrow(() -> new IllegalStateException("No default shipping rate configured"));
    }

    /**
     * Calculates the delivery date by advancing etaDays business days (skipping Sundays)
     * from today.
     */
    public LocalDate deliveryDate(int etaDays) {
        LocalDate date = LocalDate.now();
        int remaining = etaDays;
        while (remaining > 0) {
            date = date.plusDays(1);
            if (date.getDayOfWeek() != DayOfWeek.SUNDAY) {
                remaining--;
            }
        }
        return date;
    }

    public String formatDeliveryDate(LocalDate date) {
        return date.format(DELIVERY_FORMAT);
    }

    /**
     * Returns the delivery charge for this order.
     * Returns zero if the subtotal meets or exceeds the free-shipping threshold.
     */
    public BigDecimal deliveryCharge(ShippingRate rate, BigDecimal subtotal) {
        if (subtotal.compareTo(rate.getFreeAboveAmount()) >= 0) {
            return BigDecimal.ZERO;
        }
        return rate.getBaseRate();
    }
}
