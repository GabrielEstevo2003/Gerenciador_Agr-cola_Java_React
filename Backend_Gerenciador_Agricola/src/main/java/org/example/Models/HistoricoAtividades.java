package org.example.Models;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.Date;
import java.util.List;

@Data
@Document(collection = "historicoAtividades")
public class HistoricoAtividades {
    @Id
    private String id;
    private String idSecao;
    private String idAtividade;
    private String idVeiculo;
    private Double odometroInicial;
    private Double odometroFinal;
    private List<AplicacaoInsumos> insumos;
    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "dd/MM/yyyy HH:mm", timezone = "America/Sao_Paulo")
    private Date dtAplicacao;
    private Double areaAplicada;
}
