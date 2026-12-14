package com.mealnest.service.impl;

import com.mealnest.dto.OrderItemDto;
import com.mealnest.dto.OrderItemRequest;
import com.mealnest.dto.OrderResponse;
import com.mealnest.dto.PlaceOrderRequest;
import com.mealnest.entity.*;
import com.mealnest.exception.BadRequestException;
import com.mealnest.exception.ResourceNotFoundException;
import com.mealnest.repository.*;
import com.mealnest.service.OrderService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

@Service
public class OrderServiceImpl implements OrderService {

    private final OrderRepository orderRepository;
    private final UserRepository userRepository;
    private final AddressRepository addressRepository;
    private final FoodItemRepository foodItemRepository;
    private final CartItemRepository cartItemRepository;

    public OrderServiceImpl(
        OrderRepository orderRepository,
        UserRepository userRepository,
        AddressRepository addressRepository,
        FoodItemRepository foodItemRepository,
        CartItemRepository cartItemRepository
    ) {
        this.orderRepository = orderRepository;
        this.userRepository = userRepository;
        this.addressRepository = addressRepository;
        this.foodItemRepository = foodItemRepository;
        this.cartItemRepository = cartItemRepository;
    }

    @Override
    @Transactional
    public OrderResponse placeOrder(String userEmail, PlaceOrderRequest request) {
        User user = userRepository.findByEmail(userEmail)
            .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Address address = new Address();
        address.setUser(user);
        address.setAddressLine(request.addressLine().trim());
        address.setCity(request.city().trim());
        address.setState(request.state().trim());
        address.setPostalCode(request.postalCode().trim());
        Address savedAddress = addressRepository.save(address);

        Order order = new Order();
        order.setUser(user);
        order.setAddress(savedAddress);
        order.setOrderStatus(OrderStatus.PLACED);
        order.setPaymentMethod(
            request.paymentMethod() != null && !request.paymentMethod().isBlank()
                ? request.paymentMethod()
                : "CASH_ON_DELIVERY"
        );

        BigDecimal totalAmount = BigDecimal.ZERO;
        List<OrderItem> orderItems = new ArrayList<>();

        for (OrderItemRequest itemReq : request.items()) {
            FoodItem food = foodItemRepository.findById(itemReq.foodItemId())
                .orElseThrow(() -> new ResourceNotFoundException("Food item not found: " + itemReq.foodItemId()));

            if (!food.isAvailable()) {
                throw new BadRequestException(food.getName() + " is currently unavailable");
            }

            BigDecimal unitPrice = food.getPrice();
            BigDecimal subtotal = unitPrice.multiply(BigDecimal.valueOf(itemReq.quantity()));
            totalAmount = totalAmount.add(subtotal);

            OrderItem orderItem = new OrderItem();
            orderItem.setOrder(order);
            orderItem.setFoodItem(food);
            orderItem.setQuantity(itemReq.quantity());
            orderItem.setUnitPrice(unitPrice);
            orderItem.setSubtotal(subtotal);
            orderItems.add(orderItem);
        }

        order.setTotalAmount(totalAmount);
        order.setItems(orderItems);
        Order savedOrder = orderRepository.save(order);

        cartItemRepository.deleteByUserId(user.getId());
        return toOrderResponse(savedOrder);
    }

    @Override
    public List<OrderResponse> getMyOrders(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
            .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return orderRepository.findByUserIdOrderByOrderDateDesc(user.getId())
            .stream()
            .map(this::toOrderResponse)
            .toList();
    }

    @Override
    public OrderResponse getOrderById(String userEmail, Long orderId) {
        User user = userRepository.findByEmail(userEmail)
            .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        Order order = orderRepository.findById(orderId)
            .orElseThrow(() -> new ResourceNotFoundException("Order not found"));

        if (!order.getUser().getId().equals(user.getId()) && user.getRole() != Role.ADMIN) {
            throw new BadRequestException("You do not have permission to view this order");
        }
        return toOrderResponse(order);
    }

    @Override
    public List<OrderResponse> getAllOrders() {
        return orderRepository.findAllByOrderByOrderDateDesc()
            .stream()
            .map(this::toOrderResponse)
            .toList();
    }

    @Override
    public OrderResponse updateOrderStatus(Long orderId, OrderStatus newStatus) {
        Order order = orderRepository.findById(orderId)
            .orElseThrow(() -> new ResourceNotFoundException("Order not found"));
        order.setOrderStatus(newStatus);
        return toOrderResponse(orderRepository.save(order));
    }

    public OrderResponse toOrderResponse(Order order) {
        Address addr = order.getAddress();
        String fullAddress = addr.getAddressLine() + ", " + addr.getCity() + ", " + addr.getState() + " - " + addr.getPostalCode();

        List<OrderItemDto> itemDtos = order.getItems().stream()
            .map(item -> new OrderItemDto(
                item.getFoodItem().getId(),
                item.getFoodItem().getName(),
                item.getQuantity(),
                item.getUnitPrice(),
                item.getSubtotal()
            ))
            .toList();

        return new OrderResponse(
            order.getId(),
            order.getUser().getName(),
            order.getUser().getEmail(),
            order.getTotalAmount(),
            order.getOrderStatus(),
            order.getPaymentMethod(),
            order.getOrderDate(),
            fullAddress,
            itemDtos
        );
    }
}
