package tg.noora.store.common.exception;

import java.util.Map;

public record ErrorResponse(String message, Map<String, String> fieldErrors) {

    public static final String INVALID_FIELDS = "Merci de corriger les champs signalés.";

    public static ErrorResponse of(String message) {
        return new ErrorResponse(message, Map.of());
    }
}
