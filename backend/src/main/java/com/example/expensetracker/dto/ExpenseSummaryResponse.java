package com.example.expensetracker.dto;

import com.example.expensetracker.entity.ExpenseCategory;

import java.math.BigDecimal;
import java.util.Map;

public record ExpenseSummaryResponse(
        BigDecimal totalExpenses,
        BigDecimal thisMonth,
        BigDecimal today,
        BigDecimal monthlyBudget,
        BigDecimal remainingBudget,
        Map<ExpenseCategory, BigDecimal> categoryBreakdown
) {
}
