package com.example.expensetracker.repository;

import com.example.expensetracker.entity.Expense;
import com.example.expensetracker.entity.ExpenseCategory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

public interface ExpenseRepository extends JpaRepository<Expense, Long> {

    @Query("""
            select e from Expense e
            where (
                :search is null or :search = '' or
                lower(e.title) like lower(concat('%', :search, '%')) or
                lower(coalesce(e.description, '')) like lower(concat('%', :search, '%'))
            )
            and (:category is null or e.category = :category)
            order by e.expenseDate desc, e.id desc
            """)
    List<Expense> findExpenses(@Param("search") String search, @Param("category") ExpenseCategory category);

    @Query("select coalesce(sum(e.amount), 0) from Expense e")
    BigDecimal sumAllExpenses();

    @Query("""
            select coalesce(sum(e.amount), 0) from Expense e
            where e.expenseDate >= :startDate and e.expenseDate < :endDate
            """)
    BigDecimal sumExpensesBetween(@Param("startDate") LocalDate startDate, @Param("endDate") LocalDate endDate);

    @Query("""
            select e.category as category, coalesce(sum(e.amount), 0) as total
            from Expense e
            group by e.category
            """)
    List<ExpenseCategoryTotalView> findCategoryTotals();
}
