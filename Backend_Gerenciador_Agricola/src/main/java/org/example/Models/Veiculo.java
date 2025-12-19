package org.example.Models;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
@Data
@Document(collection = "veiculos")
public class Veiculo {
    @Id
    private String id;
    private String nome;
    private String tipo;
}
