package com.example.ecom.products;

import java.math.BigDecimal;
import java.util.List;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.stereotype.Component;

@Component
public class ProductSeed implements ApplicationRunner {
  private final ProductRepository products;

  public ProductSeed(ProductRepository products) {
    this.products = products;
  }

  @Override
  public void run(ApplicationArguments args) {
    if (products.count() > 0) return;

    List<Product> seed =
        List.of(
            new Product(
                "Sunrise Graphic Tee",
                "Women’s soft cotton tee with a warm sunrise print. Relaxed fit for everyday wear.",
                new BigDecimal("18.99"),
                24),
            new Product(
                "Classic Crew Tee (White)",
                "Clean crew neck t‑shirt. Breathable fabric, easy to style with jeans or skirts.",
                new BigDecimal("14.99"),
                40),
            new Product(
                "Orange Pop Tee",
                "Bright orange women’s tee with a modern minimal logo. Statement color, comfy feel.",
                new BigDecimal("16.50"),
                18),
            new Product(
                "Weekend Oversized Tee",
                "Oversized fit t‑shirt for a cozy look. Great for layering and casual outfits.",
                new BigDecimal("21.00"),
                15),
            new Product(
                "V-Neck Everyday Tee",
                "Lightweight women’s v‑neck tee with a flattering neckline and soft stretch.",
                new BigDecimal("17.25"),
                30),
            new Product(
                "Floral Line Art Tee",
                "Minimal floral line art print on a premium tee. Feminine, modern, and versatile.",
                new BigDecimal("19.75"),
                12),
            new Product(
                "Sporty Stripe Tee",
                "Two-tone stripe tee inspired by sporty streetwear. Smooth fabric and comfy fit.",
                new BigDecimal("20.00"),
                10),
            new Product(
                "Pocket Tee (Sand)",
                "Neutral sand color pocket tee. Soft touch with a clean, elevated casual look.",
                new BigDecimal("15.99"),
                28),
            new Product(
                "Bold Typography Tee",
                "Women’s tee with bold typography print. Great for a confident, trendy style.",
                new BigDecimal("22.49"),
                8));

    products.saveAll(seed);
  }
}

