package com.mealnest.dto;

public record AuthResponse(
    String token,
    UserDto user
) {}
