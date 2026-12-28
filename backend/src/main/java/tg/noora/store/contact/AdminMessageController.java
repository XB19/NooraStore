package tg.noora.store.contact;

import jakarta.validation.Valid;
import java.util.List;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import tg.noora.store.contact.dto.MessageResponse;
import tg.noora.store.contact.dto.UpdateReadRequest;

@RestController
@RequestMapping("/api/admin/messages")
@RequiredArgsConstructor
public class AdminMessageController {

    private final ContactService service;

    @GetMapping
    public List<MessageResponse> list() {
        return service.findAll();
    }

    @GetMapping("/unread-count")
    public Map<String, Long> unreadCount() {
        return Map.of("count", service.countUnread());
    }

    @GetMapping("/{id}")
    public MessageResponse detail(@PathVariable Long id) {
        return service.findById(id);
    }

    @PatchMapping("/{id}")
    public MessageResponse updateRead(@PathVariable Long id, @Valid @RequestBody UpdateReadRequest request) {
        return service.updateRead(id, request.read());
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}
