package org.example.DTOs.OpenWeatherDTOs;

import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
public class OpenWeatherDTO {
        private String cidade;
        private String pais;
        private Double temperatura;
        private Double sensacaoTermica;
        private Integer humidade;
        private Double velocidadeVento;
        private Double tempMinima;
        private Double tempMaxima;
        private List<PrevisaoChuvaDTO> previsoesChuva;

        // Getters e Setters
    }


