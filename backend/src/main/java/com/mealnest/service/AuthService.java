package com.mealnest.service;

import com.mealnest.dto.AuthResponse;
import com.mealnest.dto.LoginRequest;
import com.mealnest.dto.RegisterRequest;

public interface AuthService {
    AuthResponse register(RegisterRequest request);
    AuthResponse login(LoginRequest request);
}
