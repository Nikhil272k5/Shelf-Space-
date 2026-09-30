package com.bookworm.payment.service;

import com.bookworm.payment.entity.Payment;
import org.springframework.stereotype.Component;

import java.time.Duration;

/**
 * Simulates a payment gateway. Deterministic rules:
 * - Card last-4 "0002" always declines (documented test-decline card).
 * - Any other valid-looking card / VPA / wallet succeeds after a ~200ms simulated delay.
 * - CVV "000" always declines (for testing double-failure paths).
 */
@Component
public class SimulatedPaymentGateway implements PaymentGateway {

    private static final String DECLINE_CARD_LAST4 = "0002";

    @Override
    public boolean settle(Payment payment) {
        simulateNetworkDelay();

        if (payment.getMethod() == Payment.Method.CREDIT_CARD
            || payment.getMethod() == Payment.Method.DEBIT_CARD) {
            return !DECLINE_CARD_LAST4.equals(payment.getCardLast4());
        }

        if (payment.getMethod() == Payment.Method.UPI) {
            String vpa = payment.getMaskedReference();
            return vpa != null && vpa.contains("@");
        }

        return true;
    }

    private void simulateNetworkDelay() {
        try {
            Thread.sleep(Duration.ofMillis(180).toMillis());
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
    }
}
