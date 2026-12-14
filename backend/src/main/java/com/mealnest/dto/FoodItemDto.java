package com.mealnest.dto;

import java.math.BigDecimal;

public record FoodItemDto(
    Long id,
    String name,
    String description,
    BigDecimal price,
    String imageUrl,
    Long categoryId,
    String categoryName,
    boolean available,
    boolean featured,
    Double rating
) {}
