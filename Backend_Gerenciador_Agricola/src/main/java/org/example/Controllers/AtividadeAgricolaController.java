package org.example.Controllers;

import org.example.Models.AtividadeAgricola;
import org.example.Models.AtividadeAgricola;
import org.example.Services.AtividadeAgricolaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

import static org.example.Constant.Constant.API_ATIVIDADE_AGRICOLA;

@RestController
@RequestMapping(API_ATIVIDADE_AGRICOLA)
public class AtividadeAgricolaController {
    @Autowired
    private AtividadeAgricolaService atividadeAgricolaService;

    @PostMapping
    public ResponseEntity<AtividadeAgricola> salvar(@RequestBody AtividadeAgricola atividadeAgricola) {
        return ResponseEntity.ok(atividadeAgricolaService.save(atividadeAgricola));
    }

    @PutMapping("/{id}")
    public ResponseEntity<AtividadeAgricola> atualizar(@PathVariable("id") String id, @RequestBody AtividadeAgricola atividadeAgricola) {
        Optional<AtividadeAgricola> existente = atividadeAgricolaService.findById(id);
        if (existente.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        atividadeAgricola.setId(id); // Garante que o ID usado é o da URL
        return ResponseEntity.ok(atividadeAgricolaService.save(atividadeAgricola));
    }

    @GetMapping
    public ResponseEntity<List<AtividadeAgricola>> listar() {
        return ResponseEntity.ok(atividadeAgricolaService.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<AtividadeAgricola> listarPorId(@PathVariable String id) {
        return atividadeAgricolaService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }


    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletar(@PathVariable String id) {
        atividadeAgricolaService.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
