package de.bht.quickshare.user;

/** DTO returned by protected endpoints to expose safe user data. */
public record MeResponse(Long id, String email, String displayName, String role) {
    public static MeResponse from(AppUser user) {
        return new MeResponse(user.getId(), user.getEmail(), user.getDisplayName(), user.getRole());
    }
}
