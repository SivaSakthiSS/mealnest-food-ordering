package com.mealnest.service.impl;

import com.mealnest.dto.CartAddRequest;
import com.mealnest.dto.CartItemDto;
import com.mealnest.dto.CartResponse;
import com.mealnest.dto.CartUpdateRequest;
import com.mealnest.entity.CartItem;
import com.mealnest.entity.FoodItem;
import com.mealnest.entity.User;
import com.mealnest.exception.BadRequestException;
import com.mealnest.exception.ResourceNotFoundException;
import com.mealnest.repository.CartItemRepository;
import com.mealnest.repository.FoodItemRepository;
import com.mealnest.repository.UserRepository;
import com.mealnest.service.CartService;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Service
public class CartServiceImpl implements CartService {

    private final CartItemRepository cartItemRepository;
    private final UserRepository userRepository;
    private final FoodItemRepository foodItemRepository;

    public CartServiceImpl(
        CartItemRepository cartItemRepository,
        UserRepository userRepository,
        FoodItemRepository foodItemRepository
    ) {
        this.cartItemRepository = cartItemRepository;
        this.userRepository = userRepository;
        this.foodItemRepository = foodItemRepository;
    }

    @Override
    public CartResponse getCart(String userEmail) {
        User user = getUser(userEmail);
        return buildCartResponse(user.getId());
    }

    @Override
    public CartResponse addToCart(String userEmail, CartAddRequest request) {
        User user = getUser(userEmail);
        FoodItem food = foodItemRepository.findById(request.foodItemId())
            .orElseThrow(() -> new ResourceNotFoundException("Food item not found"));

        if (!food.isAvailable()) {
            throw new BadRequestException(food.getName() + " is currently unavailable");
        }

        CartItem item = cartItemRepository.findByUserIdAndFoodItemId(user.getId(), food.getId())
            .orElseGet(() -> {
                CartItem created = new CartItem();
                created.setUser(user);
                created.setFoodItem(food);
                created.setQuantity(0);
                return created;
            });

        item.setQuantity(item.getQuantity() + request.quantity());
        cartItemRepository.save(item);
        return buildCartResponse(user.getId());
    }

    @Override
    public CartResponse updateCartItem(String userEmail, Long cartItemId, CartUpdateRequest request) {
        User user = getUser(userEmail);
        CartItem item = cartItemRepository.findById(cartItemId)
            .orElseThrow(() -> new ResourceNotFoundException("Cart item not found"));

        if (!item.getUser().getId().equals(user.getId())) {
            throw new BadRequestException("You cannot modify another user's cart");
        }

        item.setQuantity(request.quantity());
        cartItemRepository.save(item);
        return buildCartResponse(user.getId());
    }

    @Override
    public CartResponse removeCartItem(String userEmail, Long cartItemId) {
        User user = getUser(userEmail);
        CartItem item = cartItemRepository.findById(cartItemId)
            .orElseThrow(() -> new ResourceNotFoundException("Cart item not found"));

        if (!item.getUser().getId().equals(user.getId())) {
            throw new BadRequestException("You cannot remove another user's cart item");
        }

        cartItemRepository.delete(item);
        return buildCartResponse(user.getId());
    }

    private User getUser(String email) {
        return userRepository.findByEmail(email)
            .orElseThrow(() -> new ResourceNotFoundException("User not found"));
    }

    private CartResponse buildCartResponse(Long userId) {
        List<CartItem> entities = cartItemRepository.findByUserId(userId);
        List<CartItemDto> items = entities.stream().map(ci -> {
            BigDecimal subtotal = ci.getFoodItem().getPrice().multiply(BigDecimal.valueOf(ci.getQuantity()));
            return new CartItemDto(
                ci.getId(),
                ci.getFoodItem().getId(),
                ci.getFoodItem().getName(),
                ci.getFoodItem().getPrice(),
                ci.getFoodItem().getImageUrl(),
                ci.getQuantity(),
                subtotal
            );
        }).toList();

        BigDecimal total = items.stream()
            .map(CartItemDto::subtotal)
            .reduce(BigDecimal.ZERO, BigDecimal::add);

        return new CartResponse(items, total);
    }
}
