package com.pavan.loginsignup.service;

import com.pavan.loginsignup.entity.User;
import com.pavan.loginsignup.repository.UserRepository;
import com.pavan.loginsignup.exception.InvalidEmailException;
import com.pavan.loginsignup.exception.InvalidPasswordException;
import com.pavan.loginsignup.dto.LoginResponse;
import com.pavan.loginsignup.security.JwtUtil;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

	private final JwtUtil jwtUtil;
	private final UserRepository userRepository;
	private final BCryptPasswordEncoder passwordEncoder;

	public AuthService(UserRepository userRepository, BCryptPasswordEncoder passwordEncoder, JwtUtil jwtUtil) {

		this.userRepository = userRepository;
		this.passwordEncoder = passwordEncoder;
		this.jwtUtil = jwtUtil;
	}

	// Signup
	public User signup(User user) {

		if (userRepository.findByEmail(user.getEmail()).isPresent()) {
			throw new InvalidEmailException("Email already registered");
		}

		user.setPassword(passwordEncoder.encode(user.getPassword()));

		return userRepository.save(user);
	}

	// Login
	public LoginResponse login(String email, String password) {

		User user = userRepository.findByEmail(email).orElseThrow(() -> new InvalidEmailException("Invalid Email Address"));

		if (!passwordEncoder.matches(password, user.getPassword())) {
			throw new InvalidPasswordException("Invalid password");
		}

		String token = jwtUtil.generateToken(user.getEmail());

		return new LoginResponse(token, user.getName(), user.getEmail());
	}

}