package org.example.Repositories;

import org.example.Models.HistoricoAtividades;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface HistoricoAtividadesReposiroty extends MongoRepository<HistoricoAtividades, String> {
    List<HistoricoAtividades> findByIdSecao(String idSecao);
}
