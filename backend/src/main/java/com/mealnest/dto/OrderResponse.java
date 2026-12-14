package com.mealnest.dto;

import com.mealnest.entity.OrderStatus;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public record OrderResponse(
    Long id,
    String customerName,
    String customerEmail,
    BigDecimal totalAmount,
    OrderStatus orderStatus,
    String paymentMethod,
    LocalDateTime orderDate,
    String deliveryAddress,
    List<OrderItemDto> items
) {}
