package tg.noora.store.common.storage;

import java.io.IOException;
import java.io.InputStream;
import java.io.UncheckedIOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.UUID;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.support.TransactionSynchronization;
import org.springframework.transaction.support.TransactionSynchronizationManager;
import org.springframework.web.multipart.MultipartFile;
import tg.noora.store.common.exception.ApiException;
import tg.noora.store.config.NooraProperties;

/** Stocke les images sur disque ; la base ne conserve que leur chemin relatif. */
@Slf4j
@Service
public class FileStorageService {

    public static final String PUBLIC_PREFIX = "/media/";

    private final Path root;

    public FileStorageService(NooraProperties properties) throws IOException {
        this.root = Path.of(properties.storage().location()).toAbsolutePath().normalize();
        Files.createDirectories(root);
    }

    public String store(MultipartFile file, String folder) {
        try (InputStream in = file.getInputStream()) {
            return store(in.readAllBytes(), folder);
        } catch (IOException e) {
            throw new UncheckedIOException(e);
        }
    }

    /** Le type est déduit du contenu : ni le nom ni le type annoncés par le client ne sont fiables. */
    public String store(byte[] content, String folder) {
        ImageType type = ImageType.detect(content)
                .orElseThrow(() -> ApiException.invalidField("image", "Formats acceptés : JPEG, PNG, WebP ou GIF."));
        String relativePath = folder + "/" + UUID.randomUUID() + "." + type.extension();
        try {
            Path target = root.resolve(relativePath);
            Files.createDirectories(target.getParent());
            Files.write(target, content);
            return relativePath;
        } catch (IOException e) {
            throw new UncheckedIOException(e);
        }
    }

    /** Supprime le fichier une fois la transaction validée, pour ne jamais perdre une image encore référencée. */
    public void deleteAfterCommit(String relativePath) {
        if (relativePath == null) {
            return;
        }
        TransactionSynchronizationManager.registerSynchronization(new TransactionSynchronization() {
            @Override
            public void afterCommit() {
                try {
                    Files.deleteIfExists(root.resolve(relativePath));
                } catch (IOException e) {
                    log.warn("Image non supprimée : {}", relativePath, e);
                }
            }
        });
    }

    public String rootLocation() {
        return root.toUri().toString();
    }

    public static String publicUrl(String relativePath) {
        return relativePath == null ? null : PUBLIC_PREFIX + relativePath;
    }
}
