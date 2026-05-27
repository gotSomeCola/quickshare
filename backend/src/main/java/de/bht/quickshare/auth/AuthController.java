package de.bht.quickshare.auth;

import de.bht.quickshare.user.AppUser;
import de.bht.quickshare.user.AppUserRepository;
import jakarta.validation.Valid;
import jakarta.servlet.http.HttpServletRequest;
import java.nio.charset.StandardCharsets;
import java.util.Base64;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

/** Handles the first login step with HTTP Basic Authentication. */
@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final AppUserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthController(AppUserRepository userRepository, PasswordEncoder passwordEncoder, JwtService jwtService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    @PostMapping("/login")
    public LoginResponse login(HttpServletRequest request) {
        BasicCredentials credentials = readBasicCredentials(request.getHeader(HttpHeaders.AUTHORIZATION));
        AppUser user = userRepository.findByEmail(credentials.username())
                .orElseThrow(() -> unauthorized("Invalid email or password"));

        if (!passwordEncoder.matches(credentials.password(), user.getPasswordHash())) {
            throw unauthorized("Invalid email or password");
        }

        return new LoginResponse(jwtService.createToken(user), "Bearer", jwtService.expirationSeconds());
    }

    @PostMapping("/register")
    public LoginResponse register(@Valid @RequestBody RegisterRequest request) {
        String normalizedEmail = request.email().trim().toLowerCase();

        if (userRepository.findByEmail(normalizedEmail).isPresent()) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Email is already registered");
        }

        AppUser user = userRepository.save(new AppUser(
                normalizedEmail,
                request.displayName().trim(),
                passwordEncoder.encode(request.password())));

        return new LoginResponse(jwtService.createToken(user), "Bearer", jwtService.expirationSeconds());
    }

    private BasicCredentials readBasicCredentials(String authorizationHeader) {
        if (authorizationHeader == null || !authorizationHeader.startsWith("Basic ")) {
            throw unauthorized("Missing Basic Authorization header");
        }

        String encodedCredentials = authorizationHeader.substring("Basic ".length());
        String decodedCredentials;
        try {
            decodedCredentials = new String(Base64.getDecoder().decode(encodedCredentials), StandardCharsets.UTF_8);
        } catch (IllegalArgumentException exception) {
            throw unauthorized("Invalid Basic Authorization header");
        }
        int separator = decodedCredentials.indexOf(':');

        if (separator < 1) {
            throw unauthorized("Invalid Basic Authorization header");
        }

        return new BasicCredentials(
                decodedCredentials.substring(0, separator),
                decodedCredentials.substring(separator + 1));
    }

    private ResponseStatusException unauthorized(String message) {
        return new ResponseStatusException(HttpStatus.UNAUTHORIZED, message);
    }
}
