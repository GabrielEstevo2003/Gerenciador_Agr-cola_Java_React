package org.example.DTOs.GeminiDTOs;

import java.util.List;

public class RequestGeminiDTO {

    public record RequestBody(List<Content> contents) {}
    public record Content(List<Part> parts) {}
    public record Part(String text) {}

}
