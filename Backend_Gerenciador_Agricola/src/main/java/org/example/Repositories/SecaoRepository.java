package org.example.Repositories;

import org.example.Models.Secao;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface SecaoRepository extends MongoRepository<Secao, String> {
    Secao findByNomeIgnoreCase(String nome);

}
