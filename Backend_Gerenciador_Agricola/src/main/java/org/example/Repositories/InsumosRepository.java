package org.example.Repositories;

import org.example.Models.Insumos;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface InsumosRepository extends MongoRepository<Insumos, String> {
    Insumos findByNomeIgnoreCase(String nome);
}
