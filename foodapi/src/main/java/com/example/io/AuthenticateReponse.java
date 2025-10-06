package com.example.io;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class AuthenticateReponse {
    private String email;
    private String token;
}
