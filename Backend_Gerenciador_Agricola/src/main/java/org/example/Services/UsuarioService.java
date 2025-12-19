package org.example.Services;

import org.example.Components.JwtTokenProvider;
import org.example.DTOs.AuthDTOs.AuthRequestDTO;
import org.example.DTOs.AuthDTOs.AuthResponseDTO;
import org.example.DTOs.AuthDTOs.RegisterRequestDTO;
import org.example.Models.Role;
import org.example.Models.Usuario;
import org.example.Repositories.RoleRepository;
import org.example.Repositories.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.List;

@Service
public class UsuarioService implements UserDetailsService {
    @Autowired
    private UsuarioRepository usuarioRepository;
    @Autowired
    private RoleRepository roleRepository;
    @Autowired
    private JwtTokenProvider jwtSerice;
    @Autowired
    private PasswordEncoder passwordEncoder;

    public Usuario registrarUsuario(RegisterRequestDTO dto) {
        if (usuarioRepository.findByUsername(dto.getUsername()).isPresent()){
            throw new RuntimeException("Usuario ja existe");
        }

        Usuario usuario = new Usuario();
        usuario.setUsername(dto.getUsername());
        usuario.setEmail(dto.getEmail());
        usuario.setPassword(passwordEncoder.encode(dto.getPassword()));

        Role userRole = roleRepository.findByNome("USER")
                .orElseThrow(() -> new RuntimeException("Role USER não encontrada"));

        usuario.setIdRoles(List.of(userRole.getId()));

        return usuarioRepository.save(usuario);
    }

    public AuthResponseDTO autenticar(AuthRequestDTO request) {
        Usuario usuario = usuarioRepository.findByUsername(request.getUsername())
                .orElseThrow(() -> new UsernameNotFoundException("Usuário não encontrado"));

        if (!passwordEncoder.matches(request.getPassword(), usuario.getPassword())) {
            throw new BadCredentialsException("Senha inválida");
        }

        String token = jwtSerice.generateToken(usuario);

        List<String> roles = usuario.getIdRoles().stream()
                .map(id -> roleRepository.findById(id)
                        .orElseThrow(() -> new RuntimeException("Role não encontrada: " + id)))
                .map(Role::getNome)
                .toList();

        return new AuthResponseDTO(token,"Authenticated", roles, usuario.getUsername());
    }

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        Usuario usuario = usuarioRepository.findByUsername(username)
                .orElseThrow(() -> new UsernameNotFoundException("Usuário não encontrado"));

        return new User(usuario.getUsername(), usuario.getPassword(),
                Collections.singleton(new SimpleGrantedAuthority("ROLE_" + usuario.getIdRoles())));
    }

    public boolean verificarUsernameExiste(String username) {
        return usuarioRepository.findByUsername(username).isPresent();
    }

    public boolean verificarEmailExiste(String email) {
        return usuarioRepository.findByEmail(email).isPresent();
    }
}
