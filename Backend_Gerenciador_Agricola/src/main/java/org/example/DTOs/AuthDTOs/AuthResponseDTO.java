package org.example.DTOs.AuthDTOs;

import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
public class AuthResponseDTO {
    private String token;
    private String msg;
    private List<String> roles;
    private String username;

    public AuthResponseDTO(String token, String msg, List<String> roles, String username) {
        this.token = token;
        this.msg = msg;
        this.roles = roles;
        this.username = username;
    }
}
