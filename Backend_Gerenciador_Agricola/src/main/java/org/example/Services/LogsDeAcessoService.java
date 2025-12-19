package org.example.Services;

import org.example.Models.LogsDeAcesso;
import org.example.Models.Mapa;
import org.example.Repositories.LogsDeAcessoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class LogsDeAcessoService {
    @Autowired
    private LogsDeAcessoRepository logsDeAcessoRepository;

    public LogsDeAcesso save(String usuario, String acao){
        LogsDeAcesso log = new LogsDeAcesso();
        log.setIdUsuario(usuario);
        log.setAcao(acao);
        log.setDtAcao(LocalDateTime.now());
        return logsDeAcessoRepository.save(log);
    }

    public List<LogsDeAcesso> findAll(){
        return logsDeAcessoRepository.findAll();
    }

    public Optional<LogsDeAcesso> findById(String id){
        return logsDeAcessoRepository.findById(id);
    }

    public List<LogsDeAcesso> buscarPorUsuario(String idUsuario) {
        return logsDeAcessoRepository.findByIdUsuario(idUsuario);
    }

    public void deleteById(String id){
        logsDeAcessoRepository.deleteById(id);
    }
}
