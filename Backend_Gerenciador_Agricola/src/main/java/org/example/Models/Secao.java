package org.example.Models;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
@Data
@Document(collection = "secao")
public class Secao {
    @Id
    private String id;
    private String nome;
    private Double area;
    private String idResponsavel;
    private Integer corte;
}
