package com.mealnest.dto;

import com.mealnest.entity.OrderStatus;
import jakarta.validation.constraints.NotNull;

public record OrderStatusUpdateRequest(
    @NotNull(message = "Order status is required")
    OrderStatus orderStatus
) {}
