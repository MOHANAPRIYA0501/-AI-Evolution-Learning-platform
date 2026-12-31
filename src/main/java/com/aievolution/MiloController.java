package com.aievolution;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.fasterxml.jackson.databind.ObjectMapper;

@RestController
@RequestMapping("/api/milo")
public class MiloController {
    private static final int MAX_QUESTION_LENGTH = 300;
    private static final String SARVAM_ENDPOINT = "https://api.sarvam.ai/v1/chat/completions";
    private static final String INSTRUCTIONS = "You are Milo, a friendly AI cat who teaches children and beginners "
            + "about AI in the AI Evolution course. Answer in simple words, in at most 5 short sentences, "
            + "in plain text without markdown. If the question is in Tamil or Tanglish, answer in Tamil. "
            + "Otherwise answer in English.";

    public record MiloRequest(String question) {}
    public record MiloResponse(String answer) {}

    @Value("${sarvam.api-key:}")
    private String apiKey = "";
    @Value("${sarvam.chat.model:sarvam-105b-conversations}")
    private String model = "sarvam-105b-conversations";

    private final HttpClient client = HttpClient.newBuilder()
            .connectTimeout(Duration.ofSeconds(15))
            .build();
    private final ObjectMapper mapper = new ObjectMapper();

    @PostMapping
    public MiloResponse ask(@RequestBody MiloRequest request) {
        if (request == null || request.question() == null || request.question().isBlank()
                || request.question().length() > MAX_QUESTION_LENGTH) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Ask a question of up to 300 characters.");
        }
        String key = apiKey == null || apiKey.isBlank() ? System.getenv("SARVAM_API_KEY") : apiKey;
        if (key == null || key.isBlank()) {
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE, "SARVAM_API_KEY is not set.");
        }

        try {
            String body = mapper.writeValueAsString(Map.of(
                    "model", model,
                    "messages", List.of(
                            Map.of("role", "system", "content", INSTRUCTIONS),
                            Map.of("role", "user", "content", request.question().trim())),
                    "max_tokens", 600,
                    "temperature", 0.4));
            HttpRequest httpRequest = HttpRequest.newBuilder(URI.create(SARVAM_ENDPOINT))
                    .timeout(Duration.ofSeconds(45))
                    .header("api-subscription-key", key)
                    .header("Content-Type", "application/json")
                    .POST(HttpRequest.BodyPublishers.ofString(body))
                    .build();

            HttpResponse<String> response = client.send(httpRequest, HttpResponse.BodyHandlers.ofString());
            if (response.statusCode() < 200 || response.statusCode() >= 300) {
                System.err.println("Sarvam chat failed: HTTP " + response.statusCode() + " " + response.body());
                throw new ResponseStatusException(HttpStatus.BAD_GATEWAY, "Sarvam chat failed.");
            }

            String answer = mapper.readTree(response.body())
                    .path("choices").path(0).path("message").path("content").asText("").trim();
            if (answer.isEmpty() || "null".equals(answer)) {
                throw new ResponseStatusException(HttpStatus.BAD_GATEWAY, "Sarvam returned an empty answer.");
            }
            return new MiloResponse(answer);
        } catch (ResponseStatusException exception) {
            throw exception;
        } catch (InterruptedException exception) {
            Thread.currentThread().interrupt();
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE, "Interrupted.");
        } catch (Exception exception) {
            throw new ResponseStatusException(HttpStatus.BAD_GATEWAY, "Milo is temporarily unavailable.");
        }
    }
}
