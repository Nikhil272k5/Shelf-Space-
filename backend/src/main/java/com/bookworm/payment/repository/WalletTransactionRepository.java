package com.bookworm.payment.repository;

import com.bookworm.member.entity.User;
import com.bookworm.payment.entity.WalletTransaction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface WalletTransactionRepository extends JpaRepository<WalletTransaction, Long> {
    List<WalletTransaction> findByUserOrderByCreatedAtDesc(User user);

    @Query("""
        SELECT COALESCE(SUM(CASE WHEN t.type = 'CREDIT' THEN t.points ELSE -t.points END), 0)
        FROM WalletTransaction t WHERE t.user = :user
        """)
    int calculateBalance(User user);
}
