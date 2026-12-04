package com.example.ecom.orders.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;

public class OrderDtos {
  public record CreateOrderItemRequest(@NotNull Long productId, @Min(1) int quantity) {}

  public record CreateOrderRequest(@NotEmpty List<@Valid @NotNull CreateOrderItemRequest> items) {}

  public record OrderItemResponse(
      Long productId, String productName, BigDecimal unitPrice, int quantity) {}

  public record OrderResponse(
      Long id, Instant createdAt, List<OrderItemResponse> items, BigDecimal total) {}
}
