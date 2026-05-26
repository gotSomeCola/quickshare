package de.bht.quickshare.auth;

/** Represents username and password decoded from a Basic Auth header. */
public record BasicCredentials(String username, String password) {
}
