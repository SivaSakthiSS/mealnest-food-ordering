package com.mealnest.controller;

import com.mealnest.dto.CartAddRequest;
import com.mealnest.dto.CartResponse;
import com.mealnest.dto.CartUpdateRequest;
import com.mealnest.service.CartService;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
public class CartController {

    private final CartService cartService;

    public CartController(CartService cartService) {
        this.cartService = cartService;
    }

    @GetMapping
    public CartResponse getCart(Authentication authentication) {
        return cartService.getCart(authentication.getName());
    }

    @PostMapping("/items")
    public CartResponse addToCart(
        Authentication authentication,
        @Valid @RequestBody CartAddRequest request
    ) {
        return cartService.addToCart(authentication.getName(), request);
    }

    @PutMapping("/items/{id}")
    public CartResponse updateCartItem(
        Authentication authentication,
        @PathVariable Long id,
        @Valid @RequestBody CartUpdateRequest request
    ) {
        return cartService.updateCartItem(authentication.getName(), id, request);
    }

    @DeleteMapping("/items/{id}")
    public CartResponse removeCartItem(
        Authentication authentication,
        @PathVariable Long id
    ) {
        return cartService.removeCartItem(authentication.getName(), id);
    }
}
