package com.bookworm.shipping.controller;

import com.bookworm.common.ResourceNotFoundException;
import com.bookworm.order.repository.OrderRepository;
import com.bookworm.shipping.dto.ShipmentResponse;
import com.bookworm.shipping.dto.ShippingEstimateResponse;
import com.bookworm.shipping.entity.ShippingRate;
import com.bookworm.shipping.repository.ShipmentRepository;
import com.bookworm.shipping.service.ShippingService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;

@RestController
@RequestMapping("/api/v1")
@Tag(name = "Shipping")
@RequiredArgsConstructor
public class ShippingController {

    private final ShippingService shippingService;
    private final ShipmentRepository shipmentRepository;
    private final OrderRepository orderRepository;

    @GetMapping("/shipping/estimate")
    @Operation(summary = "Get delivery estimate for a pin code")
    public ShippingEstimateResponse estimateShipping(@RequestParam String pin) {
        ShippingRate rate = shippingService.rateForPin(pin);
        LocalDate date = shippingService.deliveryDate(rate.getEtaDays());
        return new ShippingEstimateResponse(
            pin, rate.getEtaDays(), rate.getBaseRate(),
            rate.getFreeAboveAmount(), shippingService.formatDeliveryDate(date));
    }

    @GetMapping("/shipments/{orderNumber}")
    @Operation(summary = "Get shipment tracking for an order")
    public ShipmentResponse getShipment(
        @PathVariable String orderNumber,
        @AuthenticationPrincipal UserDetails principal
    ) {
        var order = orderRepository.findByOrderNumber(orderNumber)
            .orElseThrow(() -> new ResourceNotFoundException("Order not found: " + orderNumber));
        var shipment = shipmentRepository.findByOrder(order)
            .orElseThrow(() -> new ResourceNotFoundException("Shipment not found for: " + orderNumber));
        return new ShipmentResponse(
            orderNumber, shipment.getCourierName(), shipment.getTrackingNumber(),
            shipment.getStatus().name(), shipment.getShippedAt(),
            shipment.getExpectedDeliveryDate(), shipment.getDeliveredAt()
        );
    }
}
