package com.bookworm.common;

import lombok.Getter;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

/**
 * Thrown when a POST /orders or POST /payments/initiate is replayed with the
 * same Idempotency-Key. The payload is the already-serialised DTO so the
 * controller can return it directly as HTTP 200.
 */
@ResponseStatus(HttpStatus.OK)
@Getter
public class IdempotentReplayException extends RuntimeException {
    private final Object existingDto;

    public IdempotentReplayException(Object existingDto) {
        super("Idempotent replay");
        this.existingDto = existingDto;
    }
}
