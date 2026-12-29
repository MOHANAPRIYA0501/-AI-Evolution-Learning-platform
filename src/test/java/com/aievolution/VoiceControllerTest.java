package com.aievolution;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

class VoiceControllerTest {
    private final VoiceController controller = new VoiceController();

    @Test
    void selectsSeparateKidsVoicesForEnglishAndTamil() {
        assertEquals("aparna_en_edtech", controller.selectSpeaker("kids", "en-IN"));
        assertEquals("gokul_ta_narration", controller.selectSpeaker("kids", "ta-IN"));
    }

    @Test
    void developerModeAlwaysUsesProfessionalEnglishVoice() {
        assertEquals("en-IN", controller.selectLanguage("developer", "ta-IN"));
        assertEquals("simran_en_customer", controller.selectSpeaker("developer", "ta-IN"));
    }

    @Test
    void kidsModeUsesRequestedTamilOrEnglishLanguage() {
        assertEquals("ta-IN", controller.selectLanguage("kids", "ta-IN"));
        assertEquals("en-IN", controller.selectLanguage("kids", "fr-FR"));
    }

    @Test
    void rejectsMissingTextBeforeCallingProvider() {
        ResponseStatusException exception = assertThrows(ResponseStatusException.class,
                () -> controller.speak(new VoiceController.VoiceRequest("  ", "en-IN", "kids")));
        assertEquals(HttpStatus.BAD_REQUEST, exception.getStatusCode());
    }

    @Test
    void rejectsTextBeyondSarvamRestLimit() {
        ResponseStatusException exception = assertThrows(ResponseStatusException.class,
                () -> controller.speak(new VoiceController.VoiceRequest("a".repeat(2501), "en-IN", "kids")));
        assertEquals(HttpStatus.BAD_REQUEST, exception.getStatusCode());
    }
}
