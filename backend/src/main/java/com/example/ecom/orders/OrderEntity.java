package com.example.ecom.orders;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "orders")
public class OrderEntity {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Column(nullable = false)
  private String userEmail;

  @Column(nullable = false)
  private Instant createdAt;

  @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, fetch = FetchType.EAGER, orphanRemoval = true)
  private List<OrderItemEntity> items = new ArrayList<>();

  protected OrderEntity() {}

  public OrderEntity(String userEmail) {
    this.userEmail = userEmail;
    this.createdAt = Instant.now();
  }

  public Long getId() {
    return id;
  }

  public String getUserEmail() {
    return userEmail;
  }

  public Instant getCreatedAt() {
    return createdAt;
  }

  public List<OrderItemEntity> getItems() {
    return items;
  }
}

