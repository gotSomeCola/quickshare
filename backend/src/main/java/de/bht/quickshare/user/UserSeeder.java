package de.bht.quickshare.user;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

/** Creates one demo user so the milestone can be tested immediately. */
@Component
public class UserSeeder implements CommandLineRunner {
    private final AppUserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final String email;
    private final String password;
    private final String displayName;

    public UserSeeder(
            AppUserRepository userRepository,
            PasswordEncoder passwordEncoder,
            @Value("${app.seed.email}") String email,
            @Value("${app.seed.password}") String password,
            @Value("${app.seed.display-name}") String displayName) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.email = email;
        this.password = password;
        this.displayName = displayName;
    }

    @Override
    public void run(String... args) {
        userRepository.findByEmail(email).orElseGet(() ->
                userRepository.save(new AppUser(email, displayName, passwordEncoder.encode(password))));
    }
}
