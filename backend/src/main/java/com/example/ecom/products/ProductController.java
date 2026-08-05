package com.example.ecom.products;

import com.example.ecom.products.dto.ProductDtos;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/products")
public class ProductController {
  private final ProductRepository products;

  public ProductController(ProductRepository products) {
    this.products = products;
  }

  @GetMapping
  public List<ProductDtos.ProductResponse> list() {
    return products.findAll().stream().map(ProductController::toDto).toList();
  }

  @GetMapping("/{id}")
  public ProductDtos.ProductResponse get(@PathVariable Long id) {
    var p = products.findById(id).orElseThrow(() -> new IllegalArgumentException("Product not found"));
    return toDto(p);
  }

  @PreAuthorize("hasRole('ADMIN')")
  @PostMapping
  @ResponseStatus(HttpStatus.CREATED)
  public ProductDtos.ProductResponse create(@Valid @RequestBody ProductDtos.ProductUpsertRequest req) {
    var saved =
        products.save(new Product(req.name(), req.description(), req.price(), req.stock()));
    return toDto(saved);
  }

  @PreAuthorize("hasRole('ADMIN')")
  @PutMapping("/{id}")
  public ProductDtos.ProductResponse update(
      @PathVariable Long id, @Valid @RequestBody ProductDtos.ProductUpsertRequest req) {
    var p = products.findById(id).orElseThrow(() -> new IllegalArgumentException("Product not found"));
    p.setName(req.name());
    p.setDescription(req.description());
    p.setPrice(req.price());
    p.setStock(req.stock());
    return toDto(products.save(p));
  }

  @PreAuthorize("hasRole('ADMIN')")
  @DeleteMapping("/{id}")
  @ResponseStatus(HttpStatus.NO_CONTENT)
  public void delete(@PathVariable Long id) {
    if (!products.existsById(id)) throw new IllegalArgumentException("Product not found");
    products.deleteById(id);
  }

  private static ProductDtos.ProductResponse toDto(Product p) {
    return new ProductDtos.ProductResponse(
        p.getId(), p.getName(), p.getDescription(), p.getPrice(), p.getStock());
  }
}

