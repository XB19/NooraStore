package tg.noora.store.contact.dto;

import java.time.Instant;
import tg.noora.store.contact.ContactMessage;

public record MessageResponse(
        Long id, String name, String email, String phone, String subject, String message,
        boolean read, Instant createdAt) {

    public static MessageResponse from(ContactMessage message) {
        return new MessageResponse(
                message.getId(), message.getName(), message.getEmail(), message.getPhone(),
                message.getSubject(), message.getMessage(), message.isRead(), message.getCreatedAt());
    }
}
