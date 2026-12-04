package com.example.ecom.orders;

import com.example.ecom.orders.dto.OrderDtos;
import com.example.ecom.products.ProductRepository;
import jakarta.validation.Valid;
import java.math.BigDecimal;
import java.util.List;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/orders")
public class OrderController {
  private final OrderRepository orders;
  private final ProductRepository products;

  public OrderController(OrderRepository orders, ProductRepository products) {
    this.orders = orders;
    this.products = products;
  }

  @GetMapping
  public List<OrderDtos.OrderResponse> myOrders(Authentication auth) {
    String email = (String) auth.getPrincipal();
    return orders.findByUserEmailOrderByCreatedAtDesc(email).stream().map(OrderController::toDto).toList();
  }

  @PostMapping
  @Transactional
  public OrderDtos.OrderResponse create(@Valid @RequestBody OrderDtos.CreateOrderRequest req, Authentication auth) {
    String email = (String) auth.getPrincipal();
    var order = new OrderEntity(email);

    for (var itemReq : req.items()) {
      var p =
          products
              .findById(itemReq.productId())
              .orElseThrow(() -> new IllegalArgumentException("Product not found: " + itemReq.productId()));
      if (p.getStock() < itemReq.quantity()) {
        throw new IllegalArgumentException("Not enough stock for: " + p.getName());
      }
      p.setStock(p.getStock() - itemReq.quantity());
      products.save(p);

      order
          .getItems()
          .add(new OrderItemEntity(order, p.getId(), p.getName(), p.getPrice(), itemReq.quantity()));
    }

    var saved = orders.save(order);
    return toDto(saved);
  }

  private static OrderDtos.OrderResponse toDto(OrderEntity o) {
    return new OrderDtos.OrderResponse(
        o.getId(),
        o.getCreatedAt(),
        o.getItems().stream()
            .map(i -> new OrderDtos.OrderItemResponse(i.getProductId(), i.getProductName(), i.getUnitPrice(), i.getQuantity()))
            .toList(),
        o.getItems().stream()
            .map(i -> i.getUnitPrice().multiply(BigDecimal.valueOf(i.getQuantity())))
            .reduce(BigDecimal.ZERO, BigDecimal::add));
  }
}

