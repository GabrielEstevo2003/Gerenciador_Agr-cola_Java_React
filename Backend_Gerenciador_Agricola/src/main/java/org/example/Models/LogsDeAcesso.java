package org.example.Models;


import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.fasterxml.jackson.datatype.jsr310.ser.LocalDateTimeSerializer;
import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;


import java.time.LocalDateTime;

@Data
@Document(collection = "logsDeAcesso")
public class LogsDeAcesso {
    @Id
    private String id;
    private String idUsuario;
    private String acao;
    @JsonSerialize(using = LocalDateTimeSerializer.class)
    private LocalDateTime dtAcao;
}
