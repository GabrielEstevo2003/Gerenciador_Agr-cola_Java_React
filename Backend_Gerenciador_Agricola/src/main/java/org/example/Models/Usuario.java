package org.example.Models;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.List;

@Data
@Document(collection = "usuario")
public class Usuario {
    @Id
    private String id;
    private String username;
    private String password;
    private String email;
    private List<String> idRoles;
}
