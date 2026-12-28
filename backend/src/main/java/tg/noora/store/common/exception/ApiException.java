package tg.noora.store.common.exception;

import java.util.Map;
import lombok.Getter;
import org.springframework.http.HttpStatus;

/** Erreur métier renvoyée telle quelle au client. */
@Getter
public class ApiException extends RuntimeException {

    private final HttpStatus status;
    private final transient Map<String, String> fieldErrors;

    private ApiException(HttpStatus status, String message, Map<String, String> fieldErrors) {
        super(message);
        this.status = status;
        this.fieldErrors = fieldErrors;
    }

    public static ApiException notFound(String message) {
        return new ApiException(HttpStatus.NOT_FOUND, message, Map.of());
    }

    public static ApiException badRequest(String message) {
        return new ApiException(HttpStatus.BAD_REQUEST, message, Map.of());
    }

    public static ApiException conflict(String message) {
        return new ApiException(HttpStatus.CONFLICT, message, Map.of());
    }

    public static ApiException invalidField(String field, String message) {
        return new ApiException(HttpStatus.BAD_REQUEST, ErrorResponse.INVALID_FIELDS, Map.of(field, message));
    }
}
