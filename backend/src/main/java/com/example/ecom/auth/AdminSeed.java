package com.example.ecom.auth;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class AdminSeed implements ApplicationRunner {
  private final UserAccountRepository users;
  private final PasswordEncoder passwordEncoder;
  private final String adminEmail;
  private final String adminPassword;

  public AdminSeed(
      UserAccountRepository users,
      PasswordEncoder passwordEncoder,
      @Value("${app.seed.adminEmail:admin@demo.com}") String adminEmail,
      @Value("${app.seed.adminPassword:admin123}") String adminPassword) {
    this.users = users;
    this.passwordEncoder = passwordEncoder;
    this.adminEmail = adminEmail;
    this.adminPassword = adminPassword;
  }

  @Override
  public void run(ApplicationArguments args) {
    if (users.existsByEmail(adminEmail)) return;
    users.save(new UserAccount(adminEmail, passwordEncoder.encode(adminPassword), Role.ADMIN));
  }
}

