package com.aievolution;

import static org.junit.jupiter.api.Assertions.assertEquals;
import java.util.List;
import org.junit.jupiter.api.Test;

class ChatControllerTest {
    private final ChatController controller = new ChatController();

    @Test void matchesGreetingRule() {
        var result = controller.chat(new ChatController.ChatRequest("Hi there", List.of()));
        assertEquals("IF message contains a greeting", result.matchedRule());
    }

    @Test void customRuleTakesPriority() {
        var result = controller.chat(new ChatController.ChatRequest("Tell me timings", List.of(new ChatController.Rule("timings", "Open 9 to 5"))));
        assertEquals("Open 9 to 5", result.reply());
        assertEquals(true, result.matchedRule().startsWith("Custom rule:"));
    }

    @Test void unmatchedMessageUsesFallback() {
        var result = controller.chat(new ChatController.ChatRequest("What is quantum cheese", List.of()));
        assertEquals("ELSE (no rule matched)", result.matchedRule());
    }
}
