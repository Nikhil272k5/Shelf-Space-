package com.bookworm.member.service;

import com.bookworm.common.ResourceNotFoundException;
import com.bookworm.member.dto.AddressRequest;
import com.bookworm.member.dto.AddressResponse;
import com.bookworm.member.entity.Address;
import com.bookworm.member.entity.User;
import com.bookworm.member.repository.AddressRepository;
import com.bookworm.member.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AddressService {

    private final AddressRepository addressRepository;
    private final UserRepository userRepository;

    public List<AddressResponse> listAddresses(String email) {
        User user = requireUser(email);
        return addressRepository.findByUserOrderByDefaultAddressDescIdAsc(user)
            .stream().map(this::toResponse).toList();
    }

    @Transactional
    public AddressResponse createAddress(String email, AddressRequest req) {
        User user = requireUser(email);
        if (req.isDefault()) {
            clearDefaultFlag(user);
        }
        Address address = fromRequest(req, new Address());
        address.setUser(user);
        return toResponse(addressRepository.save(address));
    }

    @Transactional
    public AddressResponse updateAddress(String email, Long id, AddressRequest req) {
        User user = requireUser(email);
        Address address = addressRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Address not found: " + id));
        if (!address.getUser().getId().equals(user.getId())) {
            throw new ResourceNotFoundException("Address not found: " + id);
        }
        if (req.isDefault()) {
            clearDefaultFlag(user);
        }
        fromRequest(req, address);
        return toResponse(addressRepository.save(address));
    }

    @Transactional
    public void deleteAddress(String email, Long id) {
        User user = requireUser(email);
        Address address = addressRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Address not found: " + id));
        if (!address.getUser().getId().equals(user.getId())) {
            throw new ResourceNotFoundException("Address not found: " + id);
        }
        addressRepository.delete(address);
    }

    private void clearDefaultFlag(User user) {
        addressRepository.findFirstByUserAndDefaultAddressTrue(user)
            .ifPresent(a -> {
                a.setDefaultAddress(false);
                addressRepository.save(a);
            });
    }

    private Address fromRequest(AddressRequest req, Address address) {
        address.setLine1(req.line1());
        address.setLine2(req.line2());
        address.setCity(req.city());
        address.setState(req.state());
        address.setPin(req.pin());
        address.setCountry(req.country() != null ? req.country() : "India");
        address.setLabel(req.label());
        address.setDefaultAddress(req.isDefault());
        return address;
    }

    private AddressResponse toResponse(Address a) {
        return new AddressResponse(a.getId(), a.getLine1(), a.getLine2(),
            a.getCity(), a.getState(), a.getPin(), a.getCountry(),
            a.getLabel(), a.isDefaultAddress());
    }

    private User requireUser(String email) {
        return userRepository.findByEmail(email)
            .orElseThrow(() -> new ResourceNotFoundException("User not found"));
    }
}
