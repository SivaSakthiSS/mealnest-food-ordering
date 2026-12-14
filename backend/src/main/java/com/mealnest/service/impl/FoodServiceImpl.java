package com.mealnest.service.impl;

import com.mealnest.dto.FoodItemDto;
import com.mealnest.dto.FoodRequest;
import com.mealnest.entity.Category;
import com.mealnest.entity.FoodItem;
import com.mealnest.exception.ResourceNotFoundException;
import com.mealnest.repository.CategoryRepository;
import com.mealnest.repository.FoodItemRepository;
import com.mealnest.service.FoodService;
import org.springframework.stereotype.Service;

import java.util.Comparator;
import java.util.List;

@Service
public class FoodServiceImpl implements FoodService {

    private final FoodItemRepository foodItemRepository;
    private final CategoryRepository categoryRepository;

    public FoodServiceImpl(FoodItemRepository foodItemRepository, CategoryRepository categoryRepository) {
        this.foodItemRepository = foodItemRepository;
        this.categoryRepository = categoryRepository;
    }

    @Override
    public List<FoodItemDto> getAllFoods(String search, Long categoryId, String sort) {
        List<FoodItem> items;
        if (categoryId != null) {
            items = foodItemRepository.findByCategoryId(categoryId);
        } else if (search != null && !search.isBlank()) {
            items = foodItemRepository.findByNameContainingIgnoreCase(search.trim());
        } else {
            items = foodItemRepository.findAll();
        }

        if (search != null && !search.isBlank() && categoryId != null) {
            String q = search.trim().toLowerCase();
            items = items.stream()
                .filter(item -> item.getName().toLowerCase().contains(q))
                .toList();
        }

        if ("price-asc".equalsIgnoreCase(sort)) {
            items = items.stream().sorted(Comparator.comparing(FoodItem::getPrice)).toList();
        } else if ("price-desc".equalsIgnoreCase(sort)) {
            items = items.stream().sorted(Comparator.comparing(FoodItem::getPrice).reversed()).toList();
        }

        return items.stream().map(this::toDto).toList();
    }

    @Override
    public FoodItemDto getFoodById(Long id) {
        FoodItem food = foodItemRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Food item not found with id: " + id));
        return toDto(food);
    }

    @Override
    public List<FoodItemDto> getFoodsByCategory(Long categoryId) {
        return foodItemRepository.findByCategoryId(categoryId).stream().map(this::toDto).toList();
    }

    @Override
    public FoodItemDto createFood(FoodRequest request) {
        Category category = categoryRepository.findById(request.categoryId())
            .orElseThrow(() -> new ResourceNotFoundException("Category not found with id: " + request.categoryId()));

        FoodItem food = new FoodItem();
        mapRequestToEntity(request, food, category);
        return toDto(foodItemRepository.save(food));
    }

    @Override
    public FoodItemDto updateFood(Long id, FoodRequest request) {
        FoodItem food = foodItemRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Food item not found with id: " + id));
        Category category = categoryRepository.findById(request.categoryId())
            .orElseThrow(() -> new ResourceNotFoundException("Category not found with id: " + request.categoryId()));

        mapRequestToEntity(request, food, category);
        return toDto(foodItemRepository.save(food));
    }

    @Override
    public void deleteFood(Long id) {
        if (!foodItemRepository.existsById(id)) {
            throw new ResourceNotFoundException("Food item not found with id: " + id);
        }
        foodItemRepository.deleteById(id);
    }

    private void mapRequestToEntity(FoodRequest request, FoodItem food, Category category) {
        food.setName(request.name().trim());
        food.setDescription(request.description().trim());
        food.setPrice(request.price());
        food.setImageUrl(request.imageUrl());
        food.setCategory(category);
        food.setAvailable(request.available());
        food.setFeatured(request.featured());
    }

    private FoodItemDto toDto(FoodItem food) {
        return new FoodItemDto(
            food.getId(),
            food.getName(),
            food.getDescription(),
            food.getPrice(),
            food.getImageUrl(),
            food.getCategory().getId(),
            food.getCategory().getName(),
            food.isAvailable(),
            food.isFeatured(),
            food.getRating()
        );
    }
}
