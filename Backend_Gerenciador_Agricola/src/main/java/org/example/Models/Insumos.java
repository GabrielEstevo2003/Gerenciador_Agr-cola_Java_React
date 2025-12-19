package org.example.Models;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@Document(collection = "insumos")
public class Insumos {
    @Id
    private String id;
    private String nome;
    private String tipo;
    private String unidade;
    private String descricao;
}
