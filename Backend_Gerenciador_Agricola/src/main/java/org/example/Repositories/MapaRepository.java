package org.example.Repositories;

import org.example.Models.Mapa;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MapaRepository extends MongoRepository<Mapa, String> {
    Mapa findByNomeIgnoreCase(String nome);

}
