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
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

@RestController
@RequestMapping("/api/voice")
public class VoiceController {
    private static final int MAX_TEXT_LENGTH = 2500;
    private static final String SARVAM_ENDPOINT = "https://api.sarvam.ai/text-to-speech";

    public record VoiceRequest(String text, String language, String mode) {}
    public record VoiceResponse(String audioBase64, String mimeType) {}

    @Value("${sarvam.api-key:}")
    private String apiKey = "";
    @Value("${sarvam.tts.model:bulbul:v4-flash}")
    private String model = "bulbul:v4-flash";
    @Value("${sarvam.voice.kids.english:aparna_en_edtech}")
    private String kidsEnglishSpeaker = "aparna_en_edtech";
    @Value("${sarvam.voice.kids.tamil:gokul_ta_narration}")
    private String kidsTamilSpeaker = "gokul_ta_narration";
    @Value("${sarvam.voice.developer.english:simran_en_customer}")
    private String developerEnglishSpeaker = "simran_en_customer";

    private final HttpClient client = HttpClient.newBuilder()
            .connectTimeout(Duration.ofSeconds(15))
            .build();
    private final ObjectMapper mapper = new ObjectMapper();

    @PostMapping
    public VoiceResponse speak(@RequestBody VoiceRequest request) {
        if (request == null || request.text() == null || request.text().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Text is required.");
        }
        String text = request.text().trim();
        if (text.length() > MAX_TEXT_LENGTH) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "Voice text is too long. Please send 2,500 characters or fewer.");
        }

        String key = apiKey == null || apiKey.isBlank() ? System.getenv("SARVAM_API_KEY") : apiKey;
        if (key == null || key.isBlank()) {
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE,
                    "Sarvam voice is not configured. Set SARVAM_API_KEY on the server.");
        }

        String mode = "developer".equalsIgnoreCase(request.mode()) ? "developer" : "kids";
        String language = selectLanguage(mode, request.language());
        String speaker = selectSpeaker(mode, language);
        VoiceProfile profile = selectProfile(mode, language);

        try {
            Map<String, Object> payload = Map.of(
                    "text", text,
                    "language_code", language,
                    "speaker", speaker,
                    "model", model,
                    "pace", profile.pace(),
                    "pitch", profile.pitch(),
                    "loudness", 1.0,
                    "temperature", profile.temperature(),
                    "output_audio_codec", "wav"
            );
            String body = mapper.writeValueAsString(payload);
            HttpRequest httpRequest = HttpRequest.newBuilder(URI.create(SARVAM_ENDPOINT))
                    .timeout(Duration.ofSeconds(45))
                    .header("api-subscription-key", key)
                    .header("Content-Type", "application/json")
                    .POST(HttpRequest.BodyPublishers.ofString(body))
                    .build();

            HttpResponse<String> response = client.send(httpRequest, HttpResponse.BodyHandlers.ofString());
            if (response.statusCode() < 200 || response.statusCode() >= 300) {
                HttpStatus status = response.statusCode() == 429
                        ? HttpStatus.SERVICE_UNAVAILABLE : HttpStatus.BAD_GATEWAY;
                String detail = response.statusCode() == 401 || response.statusCode() == 403
                        ? "Sarvam rejected the API credentials. Check the server API key."
                        : response.statusCode() == 429
                                ? "Sarvam voice is temporarily busy. Please try again shortly."
                                : "Sarvam voice generation failed (HTTP " + response.statusCode() + ").";
                throw new ResponseStatusException(status, detail);
            }

            JsonNode json = mapper.readTree(response.body());
            JsonNode audios = json.path("audios");
            if (!audios.isArray() || audios.isEmpty() || audios.get(0).asText().isBlank()) {
                throw new ResponseStatusException(HttpStatus.BAD_GATEWAY,
                        "Sarvam returned an empty audio response.");
            }
            return new VoiceResponse(audios.get(0).asText(), "audio/wav");
        } catch (ResponseStatusException exception) {
            throw exception;
        } catch (InterruptedException exception) {
            Thread.currentThread().interrupt();
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE,
                    "Voice generation was interrupted. Please try again.");
        } catch (Exception exception) {
            throw new ResponseStatusException(HttpStatus.BAD_GATEWAY,
                    "Voice service is temporarily unavailable. Please try again.");
        }
    }

    String selectLanguage(String mode, String requestedLanguage) {
        if ("developer".equalsIgnoreCase(mode)) return "en-IN";
        return "ta-IN".equalsIgnoreCase(requestedLanguage) ? "ta-IN" : "en-IN";
    }

    String selectSpeaker(String mode, String language) {
        if ("developer".equalsIgnoreCase(mode)) return developerEnglishSpeaker;
        return "ta-IN".equalsIgnoreCase(language) ? kidsTamilSpeaker : kidsEnglishSpeaker;
    }

    private VoiceProfile selectProfile(String mode, String language) {
        if ("developer".equalsIgnoreCase(mode)) return new VoiceProfile(0.98, 0.0, 0.58);
        if ("ta-IN".equalsIgnoreCase(language)) return new VoiceProfile(0.88, 0.10, 0.72);
        return new VoiceProfile(0.90, 0.12, 0.72);
    }

    private record VoiceProfile(double pace, double pitch, double temperature) {}
}
