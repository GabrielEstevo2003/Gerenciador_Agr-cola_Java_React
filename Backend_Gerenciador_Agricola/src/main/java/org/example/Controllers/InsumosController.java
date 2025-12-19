package org.example.Controllers;

import org.example.Models.Insumos;
import org.example.Services.InsumosService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

import static org.example.Constant.Constant.API_INSUMOS;

@RestController
@RequestMapping(API_INSUMOS)
public class InsumosController {
    @Autowired
    private InsumosService insumosService;

    @PostMapping
    public ResponseEntity<Insumos> salvar(@RequestBody Insumos insumo) {
        return ResponseEntity.ok(insumosService.save(insumo));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Insumos> atualizar(@PathVariable("id") String id, @RequestBody Insumos insumos) {
        Optional<Insumos> existente = insumosService.findById(id);
        if (existente.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        insumos.setId(id); // Garante que o ID usado é o da URL
        return ResponseEntity.ok(insumosService.save(insumos));
    }


    @GetMapping
    public ResponseEntity<List<Insumos>> listar() {
        return ResponseEntity.ok(insumosService.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Insumos> listarPorId(@PathVariable String id) {
        return insumosService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }


    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletar(@PathVariable String id) {
        insumosService.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
