package com.ubb.issbiblioteca.repository;

import com.ubb.issbiblioteca.entity.Loan;
import com.ubb.issbiblioteca.entity.enums.LoanStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ILoanRepository extends JpaRepository<Loan, Long> {
    List<Loan> findByUser_Id(Long id);

    List<Loan> findByUser_IdAndStatus(Long id, LoanStatus status);

    int countByUserIdAndStatus(Long userId, LoanStatus loanStatus);


}
