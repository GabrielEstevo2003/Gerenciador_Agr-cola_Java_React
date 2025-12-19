package org.example.Services;

import org.example.Models.HistoricoAtividades;
import org.example.Repositories.HistoricoAtividadesReposiroty;
import org.example.Repositories.SecaoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class HistoricoAtividadesService {
    @Autowired
    private HistoricoAtividadesReposiroty historicoAtividadesReposiroty;
    @Autowired
    private SecaoRepository secaoRepository;

    public HistoricoAtividades save(HistoricoAtividades historicoAplicacoes){
        historicoAtividadesReposiroty.save(historicoAplicacoes);
        return historicoAplicacoes;
    }

    public List<HistoricoAtividades> findAll(){
        return historicoAtividadesReposiroty.findAll();
    }

    public Optional<HistoricoAtividades> findById(String id){
        return historicoAtividadesReposiroty.findById(id);
    }

    public ResponseEntity<?> listarPorSecao(String idSecao) {
        if (!secaoRepository.existsById(idSecao)) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Seção com ID " + idSecao + " não existe.");
        }

        List<HistoricoAtividades> historicos = historicoAtividadesReposiroty.findByIdSecao(idSecao);

        if (historicos.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Nenhum histórico encontrado para a seção com ID: " + idSecao);
        }

        return ResponseEntity.ok(historicos);
    }
    public void deleteById(String id){
        historicoAtividadesReposiroty.deleteById(id);
    }
}
