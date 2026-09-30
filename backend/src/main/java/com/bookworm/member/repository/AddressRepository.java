package com.bookworm.member.repository;

import com.bookworm.member.entity.Address;
import com.bookworm.member.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface AddressRepository extends JpaRepository<Address, Long> {
    List<Address> findByUserOrderByDefaultAddressDescIdAsc(User user);
    Optional<Address> findFirstByUserAndDefaultAddressTrue(User user);
}
