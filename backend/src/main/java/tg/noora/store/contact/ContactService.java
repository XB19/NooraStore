package tg.noora.store.contact;

import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Limit;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import tg.noora.store.common.exception.ApiException;
import tg.noora.store.common.util.Texts;
import tg.noora.store.contact.dto.ContactRequest;
import tg.noora.store.contact.dto.MessageResponse;

@Service
@RequiredArgsConstructor
@Transactional
public class ContactService {

    private final ContactMessageRepository messages;

    public void submit(ContactRequest request) {
        ContactMessage message = new ContactMessage();
        message.setName(request.name().strip());
        message.setEmail(Texts.blankToNull(request.email()));
        message.setPhone(Texts.blankToNull(request.phone()));
        message.setSubject(Texts.blankToNull(request.subject()));
        message.setMessage(request.message().strip());
        messages.save(message);
    }

    @Transactional(readOnly = true)
    public List<MessageResponse> findAll() {
        return find(Limit.unlimited());
    }

    @Transactional(readOnly = true)
    public List<MessageResponse> findRecent(int count) {
        return find(Limit.of(count));
    }

    @Transactional(readOnly = true)
    public MessageResponse findById(Long id) {
        return MessageResponse.from(get(id));
    }

    @Transactional(readOnly = true)
    public long countUnread() {
        return messages.countByReadFalse();
    }

    public MessageResponse updateRead(Long id, boolean read) {
        ContactMessage message = get(id);
        message.setRead(read);
        return MessageResponse.from(message);
    }

    public void delete(Long id) {
        messages.delete(get(id));
    }

    private List<MessageResponse> find(Limit limit) {
        return messages.findAllByOrderByCreatedAtDescIdDesc(limit).stream().map(MessageResponse::from).toList();
    }

    private ContactMessage get(Long id) {
        return messages.findById(id).orElseThrow(() -> ApiException.notFound("Ce message n'existe pas."));
    }
}
