package tg.noora.store.order;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum PaymentMethod {
    FLOOZ("Flooz"),
    TMONEY("T-Money"),
    CARTE("Carte virtuelle Noora");

    private final String label;
}
