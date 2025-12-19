package org.example.DTOs.OpenWeatherDTOs;

import lombok.Data;

@Data
public class PrevisaoChuvaDTO {
    private String dataHora;
    private String precitacao;
    private String descricao;
}
