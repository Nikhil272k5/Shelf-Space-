package com.bookworm.payment.service;

import com.bookworm.common.BusinessRuleException;
import com.bookworm.common.IdempotentReplayException;
import com.bookworm.common.ResourceNotFoundException;
import com.bookworm.member.entity.User;
import com.bookworm.member.repository.UserRepository;
import com.bookworm.order.entity.Order;
import com.bookworm.order.repository.OrderRepository;
import com.bookworm.payment.dto.InitiatePaymentRequest;
import com.bookworm.payment.dto.PaymentResponse;
import com.bookworm.payment.entity.Payment;
import com.bookworm.payment.entity.WalletTransaction;
import com.bookworm.payment.repository.PaymentRepository;
import com.bookworm.payment.repository.WalletTransactionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final OrderRepository orderRepository;
    private final UserRepository userRepository;
    private final WalletTransactionRepository walletTxRepo;
    private final PaymentGateway paymentGateway;

    @Transactional
    public PaymentResponse initiatePayment(InitiatePaymentRequest req, String email, String idempotencyKey) {
        paymentRepository.findByIdempotencyKey(idempotencyKey).ifPresent(existing ->
            { throw new IdempotentReplayException(toResponse(existing)); });

        Order order = orderRepository.findByOrderNumber(req.orderNumber())
            .orElseThrow(() -> new ResourceNotFoundException("Order not found: " + req.orderNumber()));

        User user = requireUser(email);
        if (!order.getUser().getId().equals(user.getId())) {
            throw new ResourceNotFoundException("Order not found: " + req.orderNumber());
        }

        Payment.Method method = Payment.Method.valueOf(req.method().toUpperCase());
        Payment payment = new Payment();
        payment.setOrder(order);
        payment.setMethod(method);
        payment.setAmount(order.getTotalAmount());
        payment.setIdempotencyKey(idempotencyKey);

        if (method == Payment.Method.CREDIT_CARD || method == Payment.Method.DEBIT_CARD) {
            payment.setCardLast4(req.cardLast4());
            payment.setMaskedReference(req.maskedCardNumber());
        } else if (method == Payment.Method.UPI) {
            payment.setMaskedReference(req.vpa());
        } else {
            payment.setMaskedReference("WALLET");
        }

        boolean success = paymentGateway.settle(payment);
        if (success) {
            payment.setStatus(Payment.Status.SUCCESS);
            payment.setTransactionReference("TXN-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
            payment.setGatewayResponse("{\"status\":\"success\"}");
            order.setStatus(Order.Status.PAID);
            orderRepository.save(order);
            creditGiftPoints(user, order);
        } else {
            payment.setStatus(Payment.Status.FAILED);
            payment.setGatewayResponse("{\"status\":\"declined\"}");
        }

        paymentRepository.save(payment);

        if (!success) {
            throw new BusinessRuleException("Payment declined for card ending " + req.cardLast4());
        }

        return toResponse(payment);
    }

    public PaymentResponse getPayment(String reference, String email) {
        Payment payment = paymentRepository.findByTransactionReference(reference)
            .orElseThrow(() -> new ResourceNotFoundException("Payment not found: " + reference));
        return toResponse(payment);
    }

    @Transactional
    public PaymentResponse refundPayment(String reference, String email) {
        Payment payment = paymentRepository.findByTransactionReference(reference)
            .orElseThrow(() -> new ResourceNotFoundException("Payment not found: " + reference));

        if (!payment.getStatus().canTransitionTo(Payment.Status.REFUNDED)) {
            throw new BusinessRuleException("Payment cannot be refunded in status: " + payment.getStatus());
        }

        payment.setStatus(Payment.Status.REFUNDED);
        paymentRepository.save(payment);
        return toResponse(payment);
    }

    /**
     * Credits 2% of the paid order total as gift points on payment success.
     * Every movement writes a wallet_transactions row.
     */
    private void creditGiftPoints(User user, Order order) {
        int points = order.getTotalAmount()
            .multiply(new BigDecimal("0.02"))
            .setScale(0, RoundingMode.HALF_UP)
            .intValue();
        if (points <= 0) return;

        user.setGiftPoints(user.getGiftPoints() + points);
        userRepository.save(user);

        WalletTransaction credit = new WalletTransaction();
        credit.setUser(user);
        credit.setType(WalletTransaction.Type.CREDIT);
        credit.setPoints(points);
        credit.setReason("Earned on order " + order.getOrderNumber());
        credit.setOrder(order);
        walletTxRepo.save(credit);
    }

    private PaymentResponse toResponse(Payment p) {
        return new PaymentResponse(
            p.getTransactionReference(),
            p.getStatus().name(),
            p.getMethod().name(),
            p.getAmount(),
            p.getMaskedReference()
        );
    }

    private User requireUser(String email) {
        return userRepository.findByEmail(email)
            .orElseThrow(() -> new ResourceNotFoundException("User not found"));
    }
}
