package com.mealnest.controller;

import com.mealnest.dto.FoodItemDto;
import com.mealnest.service.FoodService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/foods")
public class FoodController {

    private final FoodService foodService;

    public FoodController(FoodService foodService) {
        this.foodService = foodService;
    }

    @GetMapping
    public List<FoodItemDto> getFoods(
        @RequestParam(required = false) String search,
        @RequestParam(required = false) Long categoryId,
        @RequestParam(required = false) String sort
    ) {
        return foodService.getAllFoods(search, categoryId, sort);
    }

    @GetMapping("/{id}")
    public FoodItemDto getFoodById(@PathVariable Long id) {
        return foodService.getFoodById(id);
    }

    @GetMapping("/category/{categoryId}")
    public List<FoodItemDto> getByCategory(@PathVariable Long categoryId) {
        return foodService.getFoodsByCategory(categoryId);
    }
}
