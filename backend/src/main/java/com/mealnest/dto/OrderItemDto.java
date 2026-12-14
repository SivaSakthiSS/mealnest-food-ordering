package com.mealnest.dto;

import java.math.BigDecimal;

public record OrderItemDto(
    Long foodItemId,
    String foodName,
    int quantity,
    BigDecimal unitPrice,
    BigDecimal subtotal
) {}
