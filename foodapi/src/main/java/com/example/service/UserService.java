package com.example.service;

import com.example.io.UserRequest;
import com.example.io.UserResponse;

public interface UserService {
    UserResponse register(UserRequest request);

    String findByUserId();
}
