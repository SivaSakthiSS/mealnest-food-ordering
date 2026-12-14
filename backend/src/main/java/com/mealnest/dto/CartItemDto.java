package com.mealnest.dto;

import java.math.BigDecimal;

public record CartItemDto(
    Long id,
    Long foodItemId,
    String name,
    BigDecimal price,
    String imageUrl,
    int quantity,
    BigDecimal subtotal
) {}
