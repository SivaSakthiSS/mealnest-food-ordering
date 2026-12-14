package com.mealnest.service;

import com.mealnest.dto.FoodItemDto;
import com.mealnest.dto.FoodRequest;
import java.util.List;

public interface FoodService {
    List<FoodItemDto> getAllFoods(String search, Long categoryId, String sort);
    FoodItemDto getFoodById(Long id);
    List<FoodItemDto> getFoodsByCategory(Long categoryId);
    FoodItemDto createFood(FoodRequest request);
    FoodItemDto updateFood(Long id, FoodRequest request);
    void deleteFood(Long id);
}
