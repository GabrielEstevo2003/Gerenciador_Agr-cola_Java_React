package org.example.Controllers;

import org.example.Models.Mapa;
import org.example.Services.FirebaseService;
import org.example.Services.MapaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.servlet.view.RedirectView;

import java.io.IOException;
import java.net.URL;
import java.util.List;
import java.util.Optional;

import static org.example.Constant.Constant.API_MAPA;
@RequestMapping(API_MAPA)
@RestController
public class MapaController {
    @Autowired
    private MapaService mapaService;

    @Autowired
    private FirebaseService firebaseService;

    // A nova rota combinada para salvar o mapa e o arquivo
    @PostMapping
    public ResponseEntity<Mapa> salvar(
            @RequestPart("mapa") Mapa mapa,
            @RequestPart("mapFile") MultipartFile file) {
        try {
            Mapa savedMapa = mapaService.save(mapa, file);

            return new ResponseEntity<>(savedMapa, HttpStatus.CREATED);
        } catch (IOException e) {
            e.printStackTrace();
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Erro ao salvar o mapa: " + e.getMessage());
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<Mapa> atualizar(
            @PathVariable("id") String id,
            @RequestPart("mapa") Mapa mapaAtualizado,
            @RequestPart(value = "mapFile", required = false) MultipartFile file) {

        try {
            Mapa mapa = mapaService.update(id, mapaAtualizado, file);
            return ResponseEntity.ok(mapa);
        } catch (Exception e) {
            // Lidar com exceções de forma mais específica
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Erro ao atualizar o mapa: " + e.getMessage());
        }
    }


    @GetMapping
    public ResponseEntity<List<Mapa>> listar() {
        return ResponseEntity.ok(mapaService.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Mapa> listarPorId(@PathVariable String id) {
        return mapaService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }


    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletar(@PathVariable String id) {
        mapaService.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    // Mantive esta rota, ela ainda é necessária para gerar a URL de download
    @GetMapping("/download/{id}")
    public RedirectView downloadMapa(@PathVariable("id") String id) {
        try {
            String downloadUrl = mapaService.getDownloadUrl(id);
            if (downloadUrl == null || downloadUrl.isEmpty()) {
                throw new ResponseStatusException(HttpStatus.NOT_FOUND, "URL de download não encontrada para o mapa.");
            }
            return new RedirectView(downloadUrl);
        } catch (ResponseStatusException e) {
            throw e; // Lança a exceção para retornar o status 404
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Erro ao gerar a URL de download.");
        }
    }
}