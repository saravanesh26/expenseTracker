package com.example.expensetracker.config;

import com.example.expensetracker.entity.Expense;
import com.example.expensetracker.entity.ExpenseCategory;
import com.example.expensetracker.repository.ExpenseRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Configuration
@Profile("!test")
public class DataSeeder {

    @Bean
    CommandLineRunner seedExpenses(ExpenseRepository expenseRepository) {
        return args -> {
            if (expenseRepository.count() > 0) {
                return;
            }

            List<Expense> sampleExpenses = List.of(
                    new Expense("Lunch", "Lunch at college", new BigDecimal("250.00"), ExpenseCategory.FOOD, LocalDate.now().minusDays(1)),
                    new Expense("Uber", "Airport ride", new BigDecimal("320.00"), ExpenseCategory.TRAVEL, LocalDate.now().minusDays(2)),
                    new Expense("Shoes", "New running shoes", new BigDecimal("2400.00"), ExpenseCategory.SHOPPING, LocalDate.now().minusDays(4)),
                    new Expense("Netflix", "Monthly subscription", new BigDecimal("649.00"), ExpenseCategory.ENTERTAINMENT, LocalDate.now().minusDays(6)),
                    new Expense("Electricity", "Monthly bill", new BigDecimal("1800.00"), ExpenseCategory.BILLS, LocalDate.now().minusDays(8))
            );

            expenseRepository.saveAll(sampleExpenses);
        };
    }
}
