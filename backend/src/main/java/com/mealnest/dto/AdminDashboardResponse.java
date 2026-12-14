package com.mealnest.dto;

import java.math.BigDecimal;
import java.util.List;

public record AdminDashboardResponse(
    long totalCustomers,
    long totalFoods,
    long totalOrders,
    BigDecimal totalSales,
    List<OrderResponse> recentOrders
) {}
