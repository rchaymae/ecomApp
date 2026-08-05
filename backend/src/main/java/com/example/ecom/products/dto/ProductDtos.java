package com.example.ecom.products.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;

public class ProductDtos {
  public record ProductResponse(Long id, String name, String description, BigDecimal price, int stock) {}

  public record ProductUpsertRequest(
      @NotBlank String name,
      @NotBlank String description,
      @NotNull @Min(0) BigDecimal price,
      @Min(0) int stock) {}
}

