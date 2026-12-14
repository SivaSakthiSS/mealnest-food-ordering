package com.mealnest.service;

import com.mealnest.dto.CartAddRequest;
import com.mealnest.dto.CartResponse;
import com.mealnest.dto.CartUpdateRequest;

public interface CartService {
    CartResponse getCart(String userEmail);
    CartResponse addToCart(String userEmail, CartAddRequest request);
    CartResponse updateCartItem(String userEmail, Long cartItemId, CartUpdateRequest request);
    CartResponse removeCartItem(String userEmail, Long cartItemId);
}
