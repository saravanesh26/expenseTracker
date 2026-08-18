package com.example.expensetracker.repository;

import com.example.expensetracker.entity.ExpenseCategory;

import java.math.BigDecimal;

public interface ExpenseCategoryTotalView {
    ExpenseCategory getCategory();

    BigDecimal getTotal();
}
