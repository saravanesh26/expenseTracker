package com.example.expensetracker.service;

import com.example.expensetracker.dto.ExpenseRequest;
import com.example.expensetracker.dto.ExpenseResponse;
import com.example.expensetracker.dto.ExpenseSummaryResponse;
import com.example.expensetracker.entity.Expense;
import com.example.expensetracker.entity.ExpenseCategory;
import com.example.expensetracker.exception.ExpenseNotFoundException;
import com.example.expensetracker.repository.ExpenseCategoryTotalView;
import com.example.expensetracker.repository.ExpenseRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;

@Service
@Transactional
public class ExpenseService {

    private final ExpenseRepository expenseRepository;
    private final BigDecimal monthlyBudget;

    public ExpenseService(ExpenseRepository expenseRepository, @Value("${app.monthly-budget}") BigDecimal monthlyBudget) {
        this.expenseRepository = expenseRepository;
        this.monthlyBudget = monthlyBudget;
    }

    @Transactional(readOnly = true)
    public List<ExpenseResponse> getAllExpenses(String search, ExpenseCategory category) {
        List<Expense> expenses = expenseRepository.findExpenses(normalize(search), category);
        List<ExpenseResponse> response = new ArrayList<>(expenses.size());
        for (Expense expense : expenses) {
            response.add(ExpenseResponse.from(expense));
        }
        return response;
    }

    @Transactional(readOnly = true)
    public ExpenseResponse getExpenseById(Long id) {
        return ExpenseResponse.from(findExpenseEntity(id));
    }

    public ExpenseResponse createExpense(ExpenseRequest request) {
        Expense expense = new Expense();
        applyRequest(expense, request);
        return ExpenseResponse.from(expenseRepository.save(expense));
    }

    public ExpenseResponse updateExpense(Long id, ExpenseRequest request) {
        Expense expense = findExpenseEntity(id);
        applyRequest(expense, request);
        return ExpenseResponse.from(expenseRepository.save(expense));
    }

    public void deleteExpense(Long id) {
        Expense expense = findExpenseEntity(id);
        expenseRepository.delete(expense);
    }

    @Transactional(readOnly = true)
    public ExpenseSummaryResponse getSummary() {
        LocalDate today = LocalDate.now();
        LocalDate startOfMonth = today.withDayOfMonth(1);
        LocalDate startOfNextMonth = startOfMonth.plusMonths(1);

        BigDecimal totalExpenses = expenseRepository.sumAllExpenses();
        BigDecimal thisMonth = expenseRepository.sumExpensesBetween(startOfMonth, startOfNextMonth);
        BigDecimal todayTotal = expenseRepository.sumExpensesBetween(today, today.plusDays(1));
        BigDecimal remainingBudget = monthlyBudget.subtract(thisMonth);

        Map<ExpenseCategory, BigDecimal> categoryBreakdown = new EnumMap<>(ExpenseCategory.class);
        for (ExpenseCategory category : ExpenseCategory.values()) {
            categoryBreakdown.put(category, BigDecimal.ZERO);
        }
        for (ExpenseCategoryTotalView row : expenseRepository.findCategoryTotals()) {
            categoryBreakdown.put(row.getCategory(), row.getTotal());
        }

        return new ExpenseSummaryResponse(totalExpenses, thisMonth, todayTotal, monthlyBudget, remainingBudget, categoryBreakdown);
    }

    @Transactional(readOnly = true)
    public Expense findExpenseEntity(Long id) {
        return expenseRepository.findById(id).orElseThrow(() -> new ExpenseNotFoundException(id));
    }

    private void applyRequest(Expense expense, ExpenseRequest request) {
        expense.setTitle(request.title().trim());
        expense.setDescription(request.description());
        expense.setAmount(request.amount());
        expense.setCategory(request.category());
        expense.setExpenseDate(request.expenseDate());
    }

    private String normalize(String search) {
        if (search == null || search.isBlank()) {
            return null;
        }
        return search.trim();
    }
}
