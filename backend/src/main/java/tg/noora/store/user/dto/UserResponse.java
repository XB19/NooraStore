package tg.noora.store.user.dto;

import tg.noora.store.user.Role;
import tg.noora.store.user.User;

public record UserResponse(Long id, String username, String email, String phone, Role role) {

    public static UserResponse from(User user) {
        return new UserResponse(user.getId(), user.getUsername(), user.getEmail(), user.getPhone(), user.getRole());
    }
}
