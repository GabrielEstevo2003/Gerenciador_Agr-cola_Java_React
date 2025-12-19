package org.example.Components;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.example.Services.LogsDeAcessoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;
@Component
public class LogsInterceptor implements HandlerInterceptor {
    @Autowired
    private LogsDeAcessoService logsDeAcessoService;

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) {

        // Descobre usuário autenticado (via SecurityContext)
        String usuario = "ANÔNIMO";
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth != null && auth.isAuthenticated()) {
            usuario = auth.getName(); // pega o username do JWT
        }

        // Monta descrição da ação
        String acao = request.getMethod() + " " + request.getRequestURI();

        // Salva o log
        logsDeAcessoService.save(usuario, acao);

        return true; // segue fluxo normal
    }
}
