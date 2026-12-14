package com.mealnest.controller;

import com.mealnest.dto.OrderResponse;
import com.mealnest.dto.PlaceOrderRequest;
import com.mealnest.service.OrderService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping
    public ResponseEntity<OrderResponse> placeOrder(
        Authentication authentication,
        @Valid @RequestBody PlaceOrderRequest request
    ) {
        OrderResponse order = orderService.placeOrder(authentication.getName(), request);
        return ResponseEntity.status(HttpStatus.CREATED).body(order);
    }

    @GetMapping("/my-orders")
    public List<OrderResponse> getMyOrders(Authentication authentication) {
        return orderService.getMyOrders(authentication.getName());
    }

    @GetMapping("/{id}")
    public OrderResponse getOrderById(Authentication authentication, @PathVariable Long id) {
        return orderService.getOrderById(authentication.getName(), id);
    }
}
