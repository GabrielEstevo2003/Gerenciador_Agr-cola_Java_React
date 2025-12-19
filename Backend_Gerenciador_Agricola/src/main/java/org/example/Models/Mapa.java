package org.example.Models;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

@Data
@Document(collection = "mapaAgricola")
public class Mapa {
    @Id
    private String id;
    private String nome;
    private String tipo;
    private String status;
    private String idSecao;
    private String idResponsavel;
    private String UrlArquivoMapa;
    private String nomeArquivo;
    private String descricao;
    private LocalDateTime dtCriacao;
    private LocalDateTime dtUltimaModificacao;
}
