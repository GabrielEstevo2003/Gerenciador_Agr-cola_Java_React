package org.example.Services;

import org.example.Models.AtividadeAgricola;
import org.example.Models.Veiculo;
import org.example.Repositories.AtividadeAgricolaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class AtividadeAgricolaService {
    @Autowired
    private AtividadeAgricolaRepository atividadeAgricolaRepository;

    public AtividadeAgricola save(AtividadeAgricola atividadeAgricola){
        String nomeFormatado = atividadeAgricola.getNome().toLowerCase();
        AtividadeAgricola atividadeExistente = atividadeAgricolaRepository.findByNomeIgnoreCase(nomeFormatado);

        if (atividadeExistente != null && !atividadeExistente.getId().equals(atividadeAgricola.getId())) {
            throw new IllegalArgumentException("Já existe um veiculo cadastrado com este nome.");
        }

        atividadeAgricolaRepository.save(atividadeAgricola);
        return atividadeAgricola;
    }

    public List<AtividadeAgricola> findAll(){
        return atividadeAgricolaRepository.findAll();
    }

    public Optional<AtividadeAgricola> findById(String id){
        return atividadeAgricolaRepository.findById(id);
    }

    public void deleteById(String id){
        atividadeAgricolaRepository.deleteById(id);
    }
}
