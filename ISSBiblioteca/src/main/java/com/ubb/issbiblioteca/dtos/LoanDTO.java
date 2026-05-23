package com.ubb.issbiblioteca.dtos;

import com.ubb.issbiblioteca.entity.enums.LoanStatus;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class LoanDTO {
    private Long id;
    private LocalDate loanDate;
    private LocalDate returnDate;
    private LocalDate dueDate;
    private LoanStatus status;
    private BookDTO book;
}
