package org.example.Controllers;

import org.example.Models.AtividadeAgricola;
import org.example.Models.Secao;
import org.example.Repositories.SecaoRepository;
import org.example.Services.SecaoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

import static org.example.Constant.Constant.API_SECAO;

@RestController
@RequestMapping(API_SECAO)
public class SecaoController {
    @Autowired
    private SecaoService secaoService;

    @PostMapping
    public ResponseEntity<Secao> salvar(@RequestBody Secao secao) {
        return ResponseEntity.ok(secaoService.save(secao));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Secao> atualizar(@PathVariable("id") String id, @RequestBody Secao secao) {
        Optional<Secao> existente = secaoService.findById(id);
        if (existente.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        secao.setId(id); // Garante que o ID usado é o da URL
        return ResponseEntity.ok(secaoService.save(secao));
    }


    @GetMapping
    public ResponseEntity<List<Secao>> listar() {
        return ResponseEntity.ok(secaoService.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Secao> listarPorId(@PathVariable String id) {
        return secaoService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }


    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletar(@PathVariable String id) {
        secaoService.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
