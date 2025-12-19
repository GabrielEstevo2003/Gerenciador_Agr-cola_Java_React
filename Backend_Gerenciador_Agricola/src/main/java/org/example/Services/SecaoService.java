package org.example.Services;

import org.example.Models.Insumos;
import org.example.Models.Secao;
import org.example.Repositories.SecaoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class SecaoService {
    @Autowired
    private SecaoRepository secaoRepository;

    public Secao save(Secao secao){
        String nomeFormatado = secao.getNome().toLowerCase();
        Secao secaoExistente = secaoRepository.findByNomeIgnoreCase(nomeFormatado);

        if (secaoExistente != null && !secaoExistente.getId().equals(secao.getId())) {
            throw new IllegalArgumentException("Já existe uma secao cadastrado com este nome.");
        }

        secaoRepository.save(secao);
        return secao;
    }

    public List<Secao> findAll(){
        return secaoRepository.findAll();
    }

    public Optional<Secao> findById(String id){
        return secaoRepository.findById(id);
    }

    public void deleteById(String id){
        secaoRepository.deleteById(id);
    }
}
