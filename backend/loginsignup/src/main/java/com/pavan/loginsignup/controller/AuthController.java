package com.pavan.loginsignup.controller;

import com.pavan.loginsignup.dto.LoginRequest;
import com.pavan.loginsignup.dto.LoginResponse;
import com.pavan.loginsignup.dto.SignupRequest;
import com.pavan.loginsignup.entity.User;
import com.pavan.loginsignup.response.ApiResponse;
import com.pavan.loginsignup.security.JwtUtil;
import com.pavan.loginsignup.service.AuthService;

import jakarta.validation.Valid;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

	private final JwtUtil jwtUtil;
	private final AuthService authService;

	public AuthController(AuthService authService, JwtUtil jwtUtil) {
	    this.authService = authService;
	    this.jwtUtil = jwtUtil;
	}

	@PostMapping("/signup")
	public ApiResponse signup(@Valid @RequestBody SignupRequest request) {

		User user = new User();

		user.setName(request.getName());
		user.setEmail(request.getEmail());
		user.setPassword(request.getPassword());

		User savedUser = authService.signup(user);

		return new ApiResponse(true, "Signup successful", savedUser.getEmail());
	}

	@PostMapping("/login")
	public LoginResponse login(@RequestBody LoginRequest request) {

		return authService.login(request.getEmail(), request.getPassword());
	}

	@GetMapping("/profile")
	public String profile(@RequestHeader("Authorization") String token){

	    token = token.replace("Bearer ", "");

	    String email = jwtUtil.extractEmail(token);

	    return "Logged in user: " + email;
	}
}