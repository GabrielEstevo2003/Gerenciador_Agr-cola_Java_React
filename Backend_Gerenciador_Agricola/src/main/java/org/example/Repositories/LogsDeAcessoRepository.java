package org.example.Repositories;

import org.example.Models.LogsDeAcesso;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LogsDeAcessoRepository extends MongoRepository<LogsDeAcesso, String> {
    List<LogsDeAcesso> findByIdUsuario(String idUsuario);

}
