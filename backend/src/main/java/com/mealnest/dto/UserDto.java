package com.mealnest.dto;

import com.mealnest.entity.Role;

public record UserDto(
    Long id,
    String name,
    String email,
    String phone,
    Role role,
    boolean enabled
) {}
