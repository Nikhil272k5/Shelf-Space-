package com.bookworm.payment.service;

import com.bookworm.payment.entity.Payment;

/**
 * Gateway abstraction. SwappableRazorpay or Stripe could replace this
 * implementation without touching PaymentService.
 */
public interface PaymentGateway {

    /**
     * Attempts to settle the payment.
     *
     * @param payment the INITIATED payment record (cardLast4 / maskedReference already set)
     * @return true if the payment succeeded, false if declined
     */
    boolean settle(Payment payment);
}
