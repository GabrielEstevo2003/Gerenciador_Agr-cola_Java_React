package org.example.Repositories;

import org.example.Models.AtividadeAgricola;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AtividadeAgricolaRepository extends MongoRepository<AtividadeAgricola, String> {
    AtividadeAgricola findByNomeIgnoreCase(String nome);
}
