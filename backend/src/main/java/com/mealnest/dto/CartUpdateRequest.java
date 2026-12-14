package com.mealnest.dto;

import jakarta.validation.constraints.Min;

public record CartUpdateRequest(
    @Min(value = 1, message = "Quantity must be at least 1")
    int quantity
) {}
