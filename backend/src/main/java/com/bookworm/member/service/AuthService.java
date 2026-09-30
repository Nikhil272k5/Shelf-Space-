package com.bookworm.member.service;

import com.bookworm.common.BusinessRuleException;
import com.bookworm.common.ConflictException;
import com.bookworm.common.ResourceNotFoundException;
import com.bookworm.member.dto.*;
import com.bookworm.member.entity.RefreshToken;
import com.bookworm.member.entity.User;
import com.bookworm.member.repository.RefreshTokenRepository;
import com.bookworm.member.repository.UserRepository;
import com.bookworm.security.JwtTokenProvider;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.authentication.*;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.time.OffsetDateTime;
import java.util.Base64;
import java.util.HexFormat;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final RefreshTokenRepository refreshTokenRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider tokenProvider;
    private final AuthenticationManager authManager;

    @Value("${bookworm.jwt.refresh-ttl-days:7}")
    private int refreshTtlDays;

    @Transactional
    public TokenResponse register(RegisterRequest req) {
        if (userRepository.existsByEmail(req.email())) {
            throw new ConflictException("Email already registered: " + req.email());
        }
        User user = new User();
        user.setEmail(req.email().toLowerCase());
        user.setPasswordHash(passwordEncoder.encode(req.password()));
        user.setFirstName(req.firstName());
        user.setLastName(req.lastName());
        user.setRole(User.Role.CUSTOMER);
        userRepository.save(user);

        return issueTokenPair(user);
    }

    public TokenResponse login(LoginRequest req) {
        Authentication auth = authManager.authenticate(
            new UsernamePasswordAuthenticationToken(req.email(), req.password()));

        User user = userRepository.findByEmail(req.email())
            .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        return issueTokenPair(user);
    }

    @Transactional
    public TokenResponse refresh(RefreshRequest req) {
        String hash = sha256(req.refreshToken());
        RefreshToken stored = refreshTokenRepository.findByTokenHash(hash)
            .orElseThrow(() -> new BusinessRuleException("Refresh token not found or revoked"));

        if (stored.isRevoked()) {
            throw new BusinessRuleException("Refresh token has been revoked");
        }
        if (stored.getExpiresAt().isBefore(OffsetDateTime.now())) {
            throw new BusinessRuleException("Refresh token has expired");
        }

        stored.setRevoked(true);
        refreshTokenRepository.save(stored);

        return issueTokenPair(stored.getUser());
    }

    @Transactional
    public void logout(RefreshRequest req) {
        String hash = sha256(req.refreshToken());
        refreshTokenRepository.findByTokenHash(hash).ifPresent(t -> {
            t.setRevoked(true);
            refreshTokenRepository.save(t);
        });
    }

    public UserProfileResponse currentUserProfile(String email) {
        User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return toProfile(user);
    }

    private TokenResponse issueTokenPair(User user) {
        String accessToken = tokenProvider.issueAccessToken(user.getEmail(), user.getRole().name());

        String rawRefresh = generateSecureToken();
        RefreshToken rt = new RefreshToken();
        rt.setUser(user);
        rt.setTokenHash(sha256(rawRefresh));
        rt.setExpiresAt(OffsetDateTime.now().plusDays(refreshTtlDays));
        refreshTokenRepository.save(rt);

        return new TokenResponse(accessToken, rawRefresh, 15 * 60);
    }

    private String generateSecureToken() {
        byte[] bytes = new byte[32];
        new SecureRandom().nextBytes(bytes);
        return Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
    }

    private String sha256(String input) {
        try {
            MessageDigest md = MessageDigest.getInstance("SHA-256");
            byte[] digest = md.digest(input.getBytes(StandardCharsets.UTF_8));
            return HexFormat.of().formatHex(digest);
        } catch (NoSuchAlgorithmException e) {
            throw new IllegalStateException("SHA-256 not available", e);
        }
    }

    private UserProfileResponse toProfile(User user) {
        return new UserProfileResponse(
            user.getId(), user.getEmail(),
            user.getFirstName(), user.getLastName(),
            user.getPhone(), user.getRole().name(),
            user.getGiftPoints()
        );
    }
}
