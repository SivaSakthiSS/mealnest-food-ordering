package com.mealnest.service;

import com.mealnest.dto.AdminDashboardResponse;
import com.mealnest.dto.UserDto;
import java.util.List;

public interface AdminService {
    AdminDashboardResponse getDashboardSummary();
    List<UserDto> getAllCustomers();
    UserDto toggleUserStatus(Long userId);
}
