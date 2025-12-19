package org.example.Services;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.google.gson.Gson;
import org.example.DTOs.GeminiDTOs.RequestGeminiDTO;
import org.example.Models.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;

import java.util.List;

import static org.springframework.http.MediaType.APPLICATION_JSON;

@Service
public class GeminiService {

    @Value("${gemini.path}")
    String apiPath;

    @Value("${GEMINI_API_KEY}")
    String apiKey;

    private final RestClient restClient;
    private final ObjectMapper objectMapper;
    @Autowired
    private InsumosService insumosService;
    @Autowired
    private SecaoService secaoService;
    @Autowired
    private HistoricoAtividadesService historicoAtividadesService;
    @Autowired
    private VeiculoService veiculoService;
    @Autowired
    private AtividadeAgricolaService atividadeAgricolaService;
    @Autowired
    private MapaService mapaService;
    @Autowired
    private Gson gson;

    @Autowired
    public GeminiService(RestClient restClient, ObjectMapper objectMapper) {
        this.restClient = restClient;
        this.objectMapper = objectMapper;
    }

    public String getInsights() {
        List<Insumos> insumos = insumosService.findAll();
        List<HistoricoAtividades> historicos = historicoAtividadesService.findAll();
        List<Mapa> mapas = mapaService.findAll();
        List<Secao> secoes = secaoService.findAll();
        List<Veiculo> veiculos = veiculoService.findAll();
        List<AtividadeAgricola> atividadeAgricolas = atividadeAgricolaService.findAll();

        // 2. Converta os dados para um formato JSON simples
        String dadosParaGemini = "{\"Insumos Agrícolas\":" + gson.toJson(insumos) +
                ", \"Historicos de Atividades\":" + gson.toJson(historicos) +
                ",\"Mapas\": "+ gson.toJson(mapas) +
                ",\"Seções\": "+ gson.toJson(secoes) +
                ",\"Veículos\": "+ gson.toJson(veiculos) +
                ",\"Atividades Agricolas\": "+ gson.toJson(atividadeAgricolas) + "}";


        // O prompt enviado à IA do Gemini
        String prompt = "Você é um assistente de agronegócio. Analise os seguintes dados agrícolas e gere insights valiosos," +
                "sugestões para otimização de recursos e alertas sobre possíveis problemas.\n\n" + dadosParaGemini;

        // Contrução da requisição para a API do Gemini

        var requestBody = new RequestGeminiDTO.RequestBody(
                List.of(new RequestGeminiDTO.Content(List.of(new RequestGeminiDTO.Part(prompt))))
        );

        try{
            var objectMapper = new ObjectMapper();
            String requestBodyJson = objectMapper.writeValueAsString(requestBody);

            ResponseEntity<String> response = restClient
                    .post()
                    .uri(uriBuilder -> uriBuilder
                            .path(apiPath)
                            .queryParam("key", apiKey)
                            .build())                    .contentType(APPLICATION_JSON)
                    .body(requestBodyJson)
                    .retrieve()
                    .toEntity(String.class);

            return response.getBody();
        }catch (JsonProcessingException e){
            throw new RuntimeException("Erro ao construir o JSON para request", e);
        }
        catch (RestClientException e){
            throw new RuntimeException("Erro ao chaamr API do Gemini", e);
        }
       }
}
