package de.bht.quickshare.auth;

/** Response body returned after a successful Basic Auth login. */
public record LoginResponse(String accessToken, String tokenType, long expiresInSeconds) {
}
