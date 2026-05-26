package de.bht.quickshare.user;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

/** Provides database access for application users. */
public interface AppUserRepository extends JpaRepository<AppUser, Long> {
    Optional<AppUser> findByEmail(String email);
}
