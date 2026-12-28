package tg.noora.store.common.storage;

import java.nio.charset.StandardCharsets;
import java.util.Arrays;
import java.util.Optional;

/** Formats d'image acceptés, reconnus par leur signature binaire. */
enum ImageType {
    JPEG("jpg") {
        @Override
        boolean matches(byte[] c) {
            return c.length > 3 && (c[0] & 0xFF) == 0xFF && (c[1] & 0xFF) == 0xD8 && (c[2] & 0xFF) == 0xFF;
        }
    },
    PNG("png") {
        @Override
        boolean matches(byte[] c) {
            return c.length > 8 && (c[0] & 0xFF) == 0x89 && ascii(c, 1, "PNG");
        }
    },
    GIF("gif") {
        @Override
        boolean matches(byte[] c) {
            return ascii(c, 0, "GIF87a") || ascii(c, 0, "GIF89a");
        }
    },
    WEBP("webp") {
        @Override
        boolean matches(byte[] c) {
            return ascii(c, 0, "RIFF") && ascii(c, 8, "WEBP");
        }
    };

    private final String extension;

    ImageType(String extension) {
        this.extension = extension;
    }

    abstract boolean matches(byte[] content);

    String extension() {
        return extension;
    }

    static Optional<ImageType> detect(byte[] content) {
        return Arrays.stream(values()).filter(type -> type.matches(content)).findFirst();
    }

    private static boolean ascii(byte[] content, int offset, String expected) {
        byte[] bytes = expected.getBytes(StandardCharsets.US_ASCII);
        return content.length >= offset + bytes.length
                && Arrays.equals(content, offset, offset + bytes.length, bytes, 0, bytes.length);
    }
}
