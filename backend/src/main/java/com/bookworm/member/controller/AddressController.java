package com.bookworm.member.controller;

import com.bookworm.member.dto.AddressRequest;
import com.bookworm.member.dto.AddressResponse;
import com.bookworm.member.service.AddressService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/addresses")
@Tag(name = "Addresses")
@RequiredArgsConstructor
public class AddressController {

    private final AddressService addressService;

    @GetMapping
    @Operation(summary = "List the current user's addresses")
    public List<AddressResponse> listAddresses(@AuthenticationPrincipal UserDetails principal) {
        return addressService.listAddresses(principal.getUsername());
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Save a new address")
    public AddressResponse createAddress(
        @Valid @RequestBody AddressRequest req,
        @AuthenticationPrincipal UserDetails principal
    ) {
        return addressService.createAddress(principal.getUsername(), req);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update an existing address")
    public AddressResponse updateAddress(
        @PathVariable Long id,
        @Valid @RequestBody AddressRequest req,
        @AuthenticationPrincipal UserDetails principal
    ) {
        return addressService.updateAddress(principal.getUsername(), id, req);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @Operation(summary = "Delete an address")
    public void deleteAddress(
        @PathVariable Long id,
        @AuthenticationPrincipal UserDetails principal
    ) {
        addressService.deleteAddress(principal.getUsername(), id);
    }
}
