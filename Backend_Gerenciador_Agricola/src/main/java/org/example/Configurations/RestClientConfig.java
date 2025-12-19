package org.example.Configurations;


import org.apache.hc.client5.http.config.RequestConfig;
import org.apache.hc.core5.util.Timeout;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.client.HttpComponentsClientHttpRequestFactory;
import org.springframework.web.client.RestClient;

import java.time.Duration;

@Configuration
public class RestClientConfig {
    @Value("${gemini.baseurl}")
    private String baseUrl;

    @Bean
    public RestClient restClient(RestClient.Builder builder) {
        // Use a nova sintaxe para o RequestConfig com Timeout do Apache HttpClient 5
        RequestConfig requestConfig = RequestConfig.custom()
                .setResponseTimeout(Timeout.of(Duration.ofSeconds(30)))
                .build();

        // O HttpComponentsClientHttpRequestFactory da versão 5 não tem setRequestConfig
        // Em vez disso, você injeta o RequestConfig no construtor
        HttpComponentsClientHttpRequestFactory requestFactory = new HttpComponentsClientHttpRequestFactory();
        requestFactory.setConnectionRequestTimeout(Duration.ofSeconds(30)); // Timeout de requisição de conexão
        requestFactory.setConnectTimeout(Duration.ofSeconds(30)); // Timeout de conexão

        return builder
                .requestFactory(requestFactory)
                .baseUrl(baseUrl)
                .build();
    }
}
