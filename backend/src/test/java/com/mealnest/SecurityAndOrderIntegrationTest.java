package com.mealnest;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.mealnest.dto.LoginRequest;
import com.mealnest.dto.OrderItemRequest;
import com.mealnest.dto.OrderStatusUpdateRequest;
import com.mealnest.dto.PlaceOrderRequest;
import com.mealnest.entity.OrderStatus;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import java.util.List;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class SecurityAndOrderIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    private String loginAndGetToken(String email, String password) throws Exception {
        LoginRequest req = new LoginRequest(email, password);
        MvcResult result = mockMvc.perform(post("/api/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(req)))
            .andExpect(status().isOk())
            .andReturn();

        JsonNode json = objectMapper.readTree(result.getResponse().getContentAsString());
        return json.get("token").asText();
    }

    @Test
    void publicMenuEndpoints_workWithoutAuth() throws Exception {
        mockMvc.perform(get("/api/categories"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.length()").value(5));

        mockMvc.perform(get("/api/foods"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.length()").value(12));
    }

    @Test
    void customerCannotAccessAdminDashboard() throws Exception {
        String customerToken = loginAndGetToken("customer@mealnest.com", "customer123");

        mockMvc.perform(get("/api/admin/dashboard")
                .header("Authorization", "Bearer " + customerToken))
            .andExpect(status().isForbidden());
    }

    @Test
    void placeOrderAndAdminUpdateStatus_success() throws Exception {
        String customerToken = loginAndGetToken("customer@mealnest.com", "customer123");
        String adminToken = loginAndGetToken("admin@mealnest.com", "admin123");

        // Item 1 is Margherita Pizza (249.00), quantity 2 => server calculates 498.00
        PlaceOrderRequest orderReq = new PlaceOrderRequest(
            "221B MG Road",
            "Coimbatore",
            "Tamil Nadu",
            "641001",
            "CASH_ON_DELIVERY",
            List.of(new OrderItemRequest(1L, 2))
        );

        MvcResult orderResult = mockMvc.perform(post("/api/orders")
                .header("Authorization", "Bearer " + customerToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(orderReq)))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.totalAmount").value(498.00))
            .andExpect(jsonPath("$.orderStatus").value("PLACED"))
            .andReturn();

        long orderId = objectMapper.readTree(orderResult.getResponse().getContentAsString())
            .get("id").asLong();

        mockMvc.perform(get("/api/orders/my-orders")
                .header("Authorization", "Bearer " + customerToken))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$[0].id").value(orderId));

        OrderStatusUpdateRequest statusReq = new OrderStatusUpdateRequest(OrderStatus.CONFIRMED);
        mockMvc.perform(put("/api/admin/orders/" + orderId + "/status")
                .header("Authorization", "Bearer " + adminToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(statusReq)))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.orderStatus").value("CONFIRMED"));

        mockMvc.perform(get("/api/admin/dashboard")
                .header("Authorization", "Bearer " + adminToken))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.totalOrders").isNumber());
    }
}
