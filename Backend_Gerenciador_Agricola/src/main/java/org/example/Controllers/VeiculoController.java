package org.example.Controllers;

import org.example.Models.Veiculo;
import org.example.Services.VeiculoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

import static org.example.Constant.Constant.API_VEICULO;

@RestController
@RequestMapping(API_VEICULO)
public class VeiculoController {
    @Autowired
    private VeiculoService veiculoService;

    @PostMapping
    public ResponseEntity<Veiculo> salvar(@RequestBody Veiculo veiculo) {
        return ResponseEntity.ok(veiculoService.save(veiculo));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Veiculo> atualizar(@PathVariable("id") String id, @RequestBody Veiculo veiculo) {
        Optional<Veiculo> existente = veiculoService.findById(id);
        if (existente.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        veiculo.setId(id); // Garante que o ID usado é o da URL
        return ResponseEntity.ok(veiculoService.save(veiculo));
    }


    @GetMapping
    public ResponseEntity<List<Veiculo>> listar() {
        return ResponseEntity.ok(veiculoService.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Veiculo> listarPorId(@PathVariable String id) {
        return veiculoService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }


    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletar(@PathVariable String id) {
        veiculoService.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
