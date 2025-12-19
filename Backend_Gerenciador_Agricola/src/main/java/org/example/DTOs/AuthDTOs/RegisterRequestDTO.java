package org.example.DTOs.AuthDTOs;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class RegisterRequestDTO {
    private String username;
    private String email;
    private String password;
    private Boolean receberNotificacao;
}
