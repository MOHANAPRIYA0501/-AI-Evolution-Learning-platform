package com.aievolution;

import java.util.List;
import java.util.Locale;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api")
public class ChatController {
    public record Rule(String keyword, String response) {}
    public record ChatRequest(String message, List<Rule> customRules) {}
    public record ChatResponse(String reply, String matchedRule, String explanation) {}

    @PostMapping("/chat")
    public ChatResponse chat(@RequestBody ChatRequest request) {
        if (request == null || request.message() == null || request.message().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Please enter a message.");
        }
        String message = request.message().trim().toLowerCase(Locale.ROOT);
        if (request.customRules() != null) {
            for (Rule rule : request.customRules()) {
                if (rule != null && rule.keyword() != null && !rule.keyword().isBlank()
                        && rule.response() != null && message.contains(rule.keyword().toLowerCase(Locale.ROOT))) {
                    return new ChatResponse(rule.response(), "Custom rule: contains \"" + rule.keyword() + "\"",
                            "The message contained your keyword, so the first matching custom rule was used.");
                }
            }
        }
        if (containsWord(message, "hello", "hi", "hey")) return new ChatResponse("Hello! Welcome. What would you like to know?", "IF message contains a greeting", "A greeting keyword matched a predefined condition.");
        if (containsWord(message, "price", "cost")) return new ChatResponse("Our sample product costs ₹500.", "IF message contains price/cost", "A price-related keyword matched. The program did not understand the question like a human.");
        if (containsWord(message, "help", "problem")) return new ChatResponse("I can help. Please describe the problem.", "IF message contains help/problem", "A predefined condition matched your message.");
        if (containsWord(message, "bye", "goodbye")) return new ChatResponse("Goodbye! Have a nice day.", "IF message contains bye/goodbye", "A farewell keyword matched a predefined condition.");
        return new ChatResponse("I don't know that yet. Try hello, price, help, or add your own rule.", "ELSE (no rule matched)", "No condition matched, so the ELSE response was returned.");
    }
    private boolean containsWord(String text, String... words) {
        for (String word : words) if (text.matches("(?s).*\\b" + word + "\\b.*")) return true;
        return false;
    }
}
