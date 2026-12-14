package com.mealnest.controller;

import com.mealnest.dto.*;
import com.mealnest.service.AdminService;
import com.mealnest.service.FoodService;
import com.mealnest.service.OrderService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final AdminService adminService;
    private final FoodService foodService;
    private final OrderService orderService;

    public AdminController(
        AdminService adminService,
        FoodService foodService,
        OrderService orderService
    ) {
        this.adminService = adminService;
        this.foodService = foodService;
        this.orderService = orderService;
    }

    @GetMapping("/dashboard")
    public AdminDashboardResponse getDashboard() {
        return adminService.getDashboardSummary();
    }

    @PostMapping("/foods")
    public ResponseEntity<FoodItemDto> createFood(@Valid @RequestBody FoodRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(foodService.createFood(request));
    }

    @PutMapping("/foods/{id}")
    public FoodItemDto updateFood(@PathVariable Long id, @Valid @RequestBody FoodRequest request) {
        return foodService.updateFood(id, request);
    }

    @DeleteMapping("/foods/{id}")
    public ResponseEntity<Void> deleteFood(@PathVariable Long id) {
        foodService.deleteFood(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/orders")
    public List<OrderResponse> getAllOrders() {
        return orderService.getAllOrders();
    }

    @PutMapping("/orders/{id}/status")
    public OrderResponse updateOrderStatus(
        @PathVariable Long id,
        @Valid @RequestBody OrderStatusUpdateRequest request
    ) {
        return orderService.updateOrderStatus(id, request.orderStatus());
    }

    @GetMapping("/customers")
    public List<UserDto> getCustomers() {
        return adminService.getAllCustomers();
    }

    @PutMapping("/customers/{id}/toggle")
    public UserDto toggleCustomer(@PathVariable Long id) {
        return adminService.toggleUserStatus(id);
    }
}
