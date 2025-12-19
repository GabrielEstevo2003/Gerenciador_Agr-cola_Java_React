package org.example.Controllers;

import org.example.Models.LogsDeAcesso;
import org.example.Services.LogsDeAcessoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

import static org.example.Constant.Constant.API_LOGS;

@RestController
@RequestMapping(API_LOGS)
public class LogsDeAcessoController {

    @Autowired
    private LogsDeAcessoService logsDeAcessoService;

    @GetMapping
    public ResponseEntity<List<LogsDeAcesso>> listarTodos() {
        return ResponseEntity.ok(logsDeAcessoService.findAll());
    }

    @GetMapping("/{idUsuario}")
    public ResponseEntity<List<LogsDeAcesso>> buscarPorUsuario(@PathVariable String idUsuario) {
        return ResponseEntity.ok(logsDeAcessoService.buscarPorUsuario(idUsuario));
    }
}
