package com.mealnest.service.impl;

import com.mealnest.dto.AdminDashboardResponse;
import com.mealnest.dto.OrderResponse;
import com.mealnest.dto.UserDto;
import com.mealnest.entity.OrderStatus;
import com.mealnest.entity.Role;
import com.mealnest.entity.User;
import com.mealnest.exception.ResourceNotFoundException;
import com.mealnest.repository.FoodItemRepository;
import com.mealnest.repository.OrderRepository;
import com.mealnest.repository.UserRepository;
import com.mealnest.service.AdminService;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Service
public class AdminServiceImpl implements AdminService {

    private final UserRepository userRepository;
    private final FoodItemRepository foodItemRepository;
    private final OrderRepository orderRepository;
    private final OrderServiceImpl orderService;

    public AdminServiceImpl(
        UserRepository userRepository,
        FoodItemRepository foodItemRepository,
        OrderRepository orderRepository,
        OrderServiceImpl orderService
    ) {
        this.userRepository = userRepository;
        this.foodItemRepository = foodItemRepository;
        this.orderRepository = orderRepository;
        this.orderService = orderService;
    }

    @Override
    public AdminDashboardResponse getDashboardSummary() {
        long totalCustomers = userRepository.countByRole(Role.CUSTOMER);
        long totalFoods = foodItemRepository.count();
        long totalOrders = orderRepository.count();
        BigDecimal totalSales = orderRepository.calculateTotalSales(OrderStatus.CANCELLED);

        List<OrderResponse> recentOrders = orderRepository.findTop5ByOrderByOrderDateDesc()
            .stream()
            .map(orderService::toOrderResponse)
            .toList();

        return new AdminDashboardResponse(totalCustomers, totalFoods, totalOrders, totalSales, recentOrders);
    }

    @Override
    public List<UserDto> getAllCustomers() {
        return userRepository.findAll().stream()
            .filter(u -> u.getRole() == Role.CUSTOMER)
            .map(this::toUserDto)
            .toList();
    }

    @Override
    public UserDto toggleUserStatus(Long userId) {
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        user.setEnabled(!user.isEnabled());
        return toUserDto(userRepository.save(user));
    }

    private UserDto toUserDto(User user) {
        return new UserDto(
            user.getId(),
            user.getName(),
            user.getEmail(),
            user.getPhone(),
            user.getRole(),
            user.isEnabled()
        );
    }
}
