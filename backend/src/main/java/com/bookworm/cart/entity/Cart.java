package com.bookworm.cart.entity;

import com.bookworm.common.AuditableEntity;
import com.bookworm.member.entity.User;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "carts")
@Getter @Setter @NoArgsConstructor
public class Cart extends AuditableEntity {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    @Column(name = "session_key", nullable = false, unique = true, length = 36)
    private String sessionKey;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private Status status = Status.ACTIVE;

    public enum Status { ACTIVE, MERGED, ABANDONED }
}
