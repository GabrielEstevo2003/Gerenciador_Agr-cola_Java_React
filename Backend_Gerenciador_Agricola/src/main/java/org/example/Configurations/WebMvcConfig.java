package org.example.Configurations;

import org.example.Components.LogsInterceptor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.InterceptorRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebMvcConfig implements WebMvcConfigurer {

    @Autowired
    private LogsInterceptor logsInterceptor;

    @Override
    public void addInterceptors(InterceptorRegistry registry) {
        registry.addInterceptor(logsInterceptor)
                .addPathPatterns("/**") // intercepta tudo
                .excludePathPatterns("/api-gerenciamento-agricola/autenticacao/**"); // não loga login/cadastro
    }
}
