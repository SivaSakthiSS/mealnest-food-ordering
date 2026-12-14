package com.mealnest.repository;

import com.mealnest.entity.CartItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface CartItemRepository extends JpaRepository<CartItem, Long> {
    List<CartItem> findByUserId(Long userId);
    Optional<CartItem> findByUserIdAndFoodItemId(Long userId, Long foodItemId);
    void deleteByUserId(Long userId);
}
