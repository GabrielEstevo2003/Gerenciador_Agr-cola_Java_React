package org.example.Controllers;

import org.example.Models.HistoricoAtividades;
import org.example.Models.Insumos;
import org.example.Services.HistoricoAtividadesService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

import static org.example.Constant.Constant.API_HISTORICO;

@RestController
@RequestMapping(API_HISTORICO)
public class HistoricoAtividadesController {
    @Autowired
    private HistoricoAtividadesService historicoAplicacoesService;

    @PostMapping
    public ResponseEntity<HistoricoAtividades> salvar(@RequestBody HistoricoAtividades historico) {
        return ResponseEntity.ok(historicoAplicacoesService.save(historico));
    }

    @PutMapping("/{id}")
    public ResponseEntity<HistoricoAtividades> atualizar(@PathVariable("id") String id, @RequestBody HistoricoAtividades historicoAtividades) {
        Optional<HistoricoAtividades> existente = historicoAplicacoesService.findById(id);
        if (existente.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        historicoAtividades.setId(id); // Garante que o ID usado é o da URL
        return ResponseEntity.ok(historicoAplicacoesService.save(historicoAtividades));
    }

    @GetMapping
    public ResponseEntity<List<HistoricoAtividades>> listar() {
        return ResponseEntity.ok(historicoAplicacoesService.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<HistoricoAtividades> listarPorId(@PathVariable String id) {
        return historicoAplicacoesService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/secao/{idSecao}")
    public ResponseEntity<?> listarPorSecao(@PathVariable String idSecao) {
        return historicoAplicacoesService.listarPorSecao(idSecao);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletar(@PathVariable String id){
        historicoAplicacoesService.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
