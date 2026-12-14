package com.mealnest.service;

import com.mealnest.dto.OrderResponse;
import com.mealnest.dto.PlaceOrderRequest;
import com.mealnest.entity.OrderStatus;
import java.util.List;

public interface OrderService {
    OrderResponse placeOrder(String userEmail, PlaceOrderRequest request);
    List<OrderResponse> getMyOrders(String userEmail);
    OrderResponse getOrderById(String userEmail, Long orderId);
    List<OrderResponse> getAllOrders();
    OrderResponse updateOrderStatus(Long orderId, OrderStatus newStatus);
}
