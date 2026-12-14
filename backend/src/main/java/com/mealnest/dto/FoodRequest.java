package com.mealnest.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;

public record FoodRequest(
    @NotBlank(message = "Dish name is required")
    String name,

    @NotBlank(message = "Description is required")
    String description,

    @NotNull(message = "Price is required")
    @DecimalMin(value = "1.0", message = "Price must be at least 1")
    BigDecimal price,

    String imageUrl,

    @NotNull(message = "Category is required")
    Long categoryId,

    boolean available,
    boolean featured
) {}
