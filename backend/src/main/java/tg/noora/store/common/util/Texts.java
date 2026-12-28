package tg.noora.store.common.util;

import java.text.Normalizer;
import java.util.Locale;

public final class Texts {

    private Texts() {
    }

    /** « Pagne wax imprimé » → « pagne-wax-imprime ». */
    public static String slugify(String text) {
        return Normalizer.normalize(text, Normalizer.Form.NFD)
                .replaceAll("\\p{M}", "")
                .toLowerCase(Locale.ROOT)
                .replaceAll("[^a-z0-9]+", "-")
                .replaceAll("^-|-$", "");
    }

    /** Slug saisi s'il existe, sinon slug déduit du nom. */
    public static String slugOrDefault(String slug, String name) {
        return slugify(slug == null || slug.isBlank() ? name : slug);
    }

    public static String blankToNull(String text) {
        return text == null || text.isBlank() ? null : text.strip();
    }

    /** Motif LIKE « contient », à utiliser avec {@code escape '!'}. */
    public static String containsPattern(String query) {
        String escaped = query == null ? "" : query.strip().toLowerCase(Locale.ROOT).replaceAll("([!%_])", "!$1");
        return "%" + escaped + "%";
    }
}
