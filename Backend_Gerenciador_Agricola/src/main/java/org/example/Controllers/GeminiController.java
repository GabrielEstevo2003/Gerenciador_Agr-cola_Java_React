package org.example.Controllers;

import org.example.Services.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import static org.example.Constant.Constant.API_GEMINI;

@RestController
@RequestMapping(API_GEMINI)
public class GeminiController {
    @Autowired
    private GeminiService geminiService;

    @GetMapping
    public String getInsights() {
        return geminiService.getInsights();
    }
}
