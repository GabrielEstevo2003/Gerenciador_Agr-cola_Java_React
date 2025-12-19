package org.example.Services;

import org.example.Models.Insumos;
import org.example.Models.Mapa;
import org.example.Repositories.InsumosRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class InsumosService {
    @Autowired
    private InsumosRepository insumosRepository;

    public Insumos save(Insumos insumos){
        String nomeFormatado = insumos.getNome().toLowerCase();
        Insumos insumoExistente = insumosRepository.findByNomeIgnoreCase(nomeFormatado);

        if (insumoExistente != null && !insumoExistente.getId().equals(insumos.getId())) {
            throw new IllegalArgumentException("Já existe um insumo cadastrado com este nome.");
        }

        insumosRepository.save(insumos);
        return insumos;
    }

    public List<Insumos> findAll(){
        return insumosRepository.findAll();
    }

    public Optional<Insumos> findById(String id){
        return insumosRepository.findById(id);
    }

    public void deleteById(String id){
        insumosRepository.deleteById(id);
    }
}
