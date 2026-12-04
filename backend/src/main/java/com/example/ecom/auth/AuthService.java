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
    String email = req.email().toLowerCase();
    if (users.existsByEmail(email)) {
      throw new IllegalArgumentException("Email already registered");
    }
    // Public registration always creates a USER; ADMIN accounts are seeded only.
    var user = new UserAccount(email, passwordEncoder.encode(req.password()), Role.USER);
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
}

