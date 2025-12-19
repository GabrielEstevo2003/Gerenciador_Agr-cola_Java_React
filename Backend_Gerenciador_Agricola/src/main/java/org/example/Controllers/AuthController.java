package org.example.Controllers;

import org.example.DTOs.AuthDTOs.AuthRequestDTO;
import org.example.DTOs.AuthDTOs.AuthResponseDTO;
import org.example.DTOs.AuthDTOs.RegisterRequestDTO;
import org.example.Services.UsuarioService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

import static org.example.Constant.Constant.API_AUTH;
@RestController
@RequestMapping(API_AUTH)
public class AuthController {
    @Autowired
    private UsuarioService usuarioService;

    @PostMapping("/cadastrar")
    public ResponseEntity<?> registrar(@RequestBody RegisterRequestDTO RegisterDto) {
        usuarioService.registrarUsuario(RegisterDto);
        return ResponseEntity.ok("Usuario Registrado com sucesso");
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponseDTO> login(@RequestBody AuthRequestDTO request) {
        AuthResponseDTO jwt = usuarioService.autenticar(request);
        return ResponseEntity.ok(jwt);
    }

    @PostMapping("/disponibilidade")
    public ResponseEntity<Void> verificarDisponibilidade(@RequestBody Map<String, String> request) {
        String username = request.get("username");
        String email = request.get("email");

        if (username != null && usuarioService.verificarUsernameExiste(username)) {
            return new ResponseEntity<>(HttpStatus.CONFLICT); // Retorna 409 se o username existir
        }
        if (email != null && usuarioService.verificarEmailExiste(email)) {
            return new ResponseEntity<>(HttpStatus.CONFLICT); // Retorna 409 se o email existir
        }
        return new ResponseEntity<>(HttpStatus.OK); // Retorna 200 se estiver disponível
    }
}
