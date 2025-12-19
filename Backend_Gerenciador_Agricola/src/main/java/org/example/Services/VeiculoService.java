package org.example.Services;

import org.example.Models.Insumos;
import org.example.Models.Veiculo;
import org.example.Repositories.VeiculoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class VeiculoService {
    @Autowired
    private VeiculoRepository veiculoRepository;

    public Veiculo save(Veiculo veiculo){
        String nomeFormatado = veiculo.getNome().toLowerCase();
        Veiculo veiculoExistente = veiculoRepository.findByNomeIgnoreCase(nomeFormatado);

        if (veiculoExistente != null && !veiculoExistente.getId().equals(veiculo.getId())) {
            throw new IllegalArgumentException("Já existe um veiculo cadastrado com este nome.");
        }

        veiculoRepository.save(veiculo);
        return veiculo;
    }

    public List<Veiculo> findAll(){
        return veiculoRepository.findAll();
    }

    public Optional<Veiculo> findById(String id){
        return veiculoRepository.findById(id);
    }

    public void deleteById(String id){
        veiculoRepository.deleteById(id);
    }
}
