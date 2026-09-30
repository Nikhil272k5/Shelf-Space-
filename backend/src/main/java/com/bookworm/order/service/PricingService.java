package com.bookworm.order.service;

import com.bookworm.cart.entity.Cart;
import com.bookworm.cart.entity.CartItem;
import com.bookworm.cart.repository.CartItemRepository;
import com.bookworm.common.BusinessRuleException;
import com.bookworm.common.ResourceNotFoundException;
import com.bookworm.order.dto.QuoteRequest;
import com.bookworm.order.dto.QuoteResponse;
import com.bookworm.order.entity.Coupon;
import com.bookworm.order.repository.CouponRepository;
import com.bookworm.shipping.entity.ShippingRate;
import com.bookworm.shipping.service.ShippingService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

/**
 * Computes checkout totals. This is the single source of truth: the same logic
 * runs for both the preview quote and the order-placement validation.
 *
 * Order of operations:
 *   1. subtotal  = sum of (item.quantity * item.currentPrice)
 *   2. coupon discount applied to subtotal (capped at max_discount for PERCENT)
 *   3. FREESHIP sets delivery charge to zero (applied after discount calculation)
 *   4. gift-points discount applied (capped at 20% of discounted subtotal, 1 point = Rs.1)
 *   5. taxable amount = subtotal - couponDiscount - giftDiscount
 *   6. tax = taxable * 12.36%
 *   7. delivery charge (Rs.0 if order >= free_above_amount OR coupon = FREESHIP)
 *   8. total = taxable + tax + delivery
 */
@Service
@RequiredArgsConstructor
public class PricingService {

    private static final BigDecimal TAX_RATE = new BigDecimal("0.1236");
    private static final BigDecimal GIFT_POINT_CAP_RATE = new BigDecimal("0.20");

    private final CouponRepository couponRepository;
    private final ShippingService shippingService;
    private final CartItemRepository cartItemRepository;

    public CouponRepository getCouponRepository() { return couponRepository; }

    /**
     * Computes a checkout quote from the currently active cart.
     */
    public QuoteResponse quoteCheckout(Cart cart, QuoteRequest req) {
        List<CartItem> items = cartItemRepository.findByCart(cart);
        if (items.isEmpty()) {
            throw new BusinessRuleException("Cart is empty");
        }

        BigDecimal subtotal = items.stream()
            .map(i -> i.getBook().getPrice().multiply(BigDecimal.valueOf(i.getQuantity())))
            .reduce(BigDecimal.ZERO, BigDecimal::add)
            .setScale(2, RoundingMode.HALF_UP);

        ShippingRate rate = shippingService.rateForPin(req.pin());
        boolean freeship = false;

        BigDecimal couponDiscount = BigDecimal.ZERO;
        String appliedCouponCode = null;

        if (req.couponCode() != null && !req.couponCode().isBlank()) {
            Coupon coupon = couponRepository.findByCodeIgnoreCase(req.couponCode().trim())
                .orElseThrow(() -> new BusinessRuleException("Coupon '" + req.couponCode() + "' not found"));
            couponDiscount = applyCoupon(coupon, subtotal);
            appliedCouponCode = coupon.getCode();
            freeship = coupon.getType() == Coupon.Type.FREESHIP;
        }

        BigDecimal afterCoupon = subtotal.subtract(couponDiscount)
            .max(BigDecimal.ZERO)
            .setScale(2, RoundingMode.HALF_UP);

        int availablePoints = req.availableGiftPoints();
        int requestedPoints = req.giftPointsUsed();
        BigDecimal giftCapAmount = afterCoupon.multiply(GIFT_POINT_CAP_RATE)
            .setScale(2, RoundingMode.HALF_UP);
        int maxRedeemablePoints = giftCapAmount.intValue();
        int pointsToRedeem = Math.min(requestedPoints, Math.min(availablePoints, maxRedeemablePoints));
        BigDecimal giftDiscount = BigDecimal.valueOf(pointsToRedeem).setScale(2, RoundingMode.HALF_UP);

        BigDecimal taxableAmount = afterCoupon.subtract(giftDiscount)
            .max(BigDecimal.ZERO)
            .setScale(2, RoundingMode.HALF_UP);

        BigDecimal tax = taxableAmount.multiply(TAX_RATE).setScale(2, RoundingMode.HALF_UP);

        BigDecimal deliveryCharge = freeship
            ? BigDecimal.ZERO
            : shippingService.deliveryCharge(rate, subtotal);

        BigDecimal total = taxableAmount.add(tax).add(deliveryCharge).setScale(2, RoundingMode.HALF_UP);

        return new QuoteResponse(
            subtotal, appliedCouponCode, couponDiscount, giftDiscount,
            taxableAmount, tax, deliveryCharge, total, pointsToRedeem
        );
    }

    /**
     * Validates and applies a coupon to the given subtotal.
     * Throws BusinessRuleException if the coupon is invalid, expired, exhausted,
     * or the subtotal is below the minimum.
     *
     * @return the discount amount (Rs.0 for FREESHIP)
     */
    public BigDecimal applyCoupon(Coupon coupon, BigDecimal subtotal) {
        LocalDate today = LocalDate.now();

        if (!coupon.isActive()) {
            throw new BusinessRuleException("Coupon '" + coupon.getCode() + "' is inactive");
        }
        if (today.isBefore(coupon.getValidFrom()) || today.isAfter(coupon.getValidTo())) {
            throw new BusinessRuleException("Coupon '" + coupon.getCode() + "' has expired");
        }
        if (coupon.getUsageLimit() > 0 && coupon.getTimesUsed() >= coupon.getUsageLimit()) {
            throw new BusinessRuleException("Coupon '" + coupon.getCode() + "' usage limit reached");
        }
        if (subtotal.compareTo(coupon.getMinOrderValue()) < 0) {
            throw new BusinessRuleException(
                "Minimum order value for this coupon is Rs." + coupon.getMinOrderValue().toPlainString());
        }

        return switch (coupon.getType()) {
            case FLAT -> coupon.getValue().min(subtotal).setScale(2, RoundingMode.HALF_UP);
            case PERCENT -> {
                BigDecimal raw = subtotal.multiply(coupon.getValue())
                    .divide(BigDecimal.valueOf(100), 2, RoundingMode.HALF_UP);
                yield (coupon.getMaxDiscount() != null)
                    ? raw.min(coupon.getMaxDiscount())
                    : raw;
            }
            case FREESHIP -> BigDecimal.ZERO;
        };
    }
}
