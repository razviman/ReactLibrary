package com.ubb.issbiblioteca.service;

import com.ubb.issbiblioteca.config.JwtService;
import com.ubb.issbiblioteca.dtos.AuthRequestDTO;
import com.ubb.issbiblioteca.dtos.AuthResponseDTO;
import com.ubb.issbiblioteca.entity.User;
import com.ubb.issbiblioteca.entity.enums.UserRole;
import com.ubb.issbiblioteca.repository.IUserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final IUserRepository userRepository;
    private final PasswordEncoder passwordEncoder; // Injectăm BCrypt-ul
    private final JwtService jwtService;           // Injectăm generatorul de JWT

    @Transactional
    public void register(AuthRequestDTO request) {
        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new RuntimeException("Email deja folosit!");
        }

        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());

        // Criptăm parola înainte de a o salva!
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        user.setRole(UserRole.USER);
        user.setBlocked(false);

        userRepository.save(user);
    }

    public AuthResponseDTO login(AuthRequestDTO request) {
        Optional<User> userOpt = userRepository.findByEmail(request.getEmail());

        if (userOpt.isPresent()) {
            User user = userOpt.get();

            // Folosim passwordEncoder pentru a compara parola în clar (request.getPassword())
            // cu cea criptată din baza de date (user.getPassword())
            if (passwordEncoder.matches(request.getPassword(), user.getPassword())) {
                if (user.isBlocked()) {
                    throw new RuntimeException("Contul este blocat!");
                }

                // Generăm un JWT real în loc de UUID
                String jwtToken = jwtService.generateToken(user);

                return new AuthResponseDTO(user.getId(), user.getName(), user.getRole(), jwtToken);
            }
        }
        throw new RuntimeException("Email sau parolă incorecte!");
    }
}