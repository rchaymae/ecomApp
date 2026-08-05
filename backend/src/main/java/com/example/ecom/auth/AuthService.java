package com.example.ecom.auth;

import com.example.ecom.auth.dto.AuthDtos;
import com.example.ecom.security.JwtService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
  private final UserAccountRepository users;
  private final PasswordEncoder passwordEncoder;
  private final JwtService jwtService;

  public AuthService(UserAccountRepository users, PasswordEncoder passwordEncoder, JwtService jwtService) {
    this.users = users;
    this.passwordEncoder = passwordEncoder;
    this.jwtService = jwtService;
  }

  public AuthDtos.AuthResponse register(AuthDtos.RegisterRequest req) {
    if (users.existsByEmail(req.email())) {
      throw new IllegalArgumentException("Email already registered");
    }
    Role role = parseRole(req.role());
    var user = new UserAccount(req.email().toLowerCase(), passwordEncoder.encode(req.password()), role);
    users.save(user);
    String token = jwtService.createAccessToken(user.getEmail(), user.getRole().name());
    return new AuthDtos.AuthResponse(token, "Bearer");
  }

  public AuthDtos.AuthResponse login(AuthDtos.LoginRequest req) {
    var user =
        users.findByEmail(req.email().toLowerCase())
            .orElseThrow(() -> new IllegalArgumentException("Invalid credentials"));
    if (!passwordEncoder.matches(req.password(), user.getPasswordHash())) {
      throw new IllegalArgumentException("Invalid credentials");
    }
    String token = jwtService.createAccessToken(user.getEmail(), user.getRole().name());
    return new AuthDtos.AuthResponse(token, "Bearer");
  }

  private Role parseRole(String role) {
    if (role == null || role.isBlank()) return Role.USER;
    try {
      return Role.valueOf(role.trim().toUpperCase());
    } catch (Exception e) {
      return Role.USER;
    }
  }
}

