package com.example.expensetracker.dto;

import com.example.expensetracker.entity.ExpenseCategory;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

import java.math.BigDecimal;
import java.time.LocalDate;

public record ExpenseRequest(
        @NotBlank String title,
        String description,
        @NotNull @Positive BigDecimal amount,
        @NotNull ExpenseCategory category,
        @NotNull LocalDate expenseDate
) {
}
