package com.ubb.issbiblioteca.service;

import com.ubb.issbiblioteca.dtos.BookDTO;
import com.ubb.issbiblioteca.dtos.LoanDTO;
import com.ubb.issbiblioteca.entity.Book;
import com.ubb.issbiblioteca.entity.Loan;
import com.ubb.issbiblioteca.entity.User;
import com.ubb.issbiblioteca.entity.enums.LoanStatus;
import com.ubb.issbiblioteca.repository.IBookRepository;
import com.ubb.issbiblioteca.repository.ILoanRepository;
import com.ubb.issbiblioteca.repository.IUserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class LoanService {

    private final IUserRepository userRepository;
    private final ILoanRepository loanRepository;
    private final IBookRepository bookRepository;

    @Transactional
    public void borrowBook(Long bookId){
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Book book = bookRepository.findById(bookId)
                .orElseThrow(() -> new RuntimeException("Book not found"));

        if (book.getCurrentStock() <= 0)
            throw new RuntimeException("Book has no current stock");

        int activeLoans = loanRepository.countByUserIdAndStatus(user.getId(), LoanStatus.ACTIVE);
        if (activeLoans >= 3)
            throw new RuntimeException("You have reached the maximum number of ACTIVE loans.");

        Loan loan = new Loan();
        loan.setBook(book);
        loan.setUser(user);
        loan.setStatus(LoanStatus.ACTIVE);
        loan.setDataImprumut(LocalDate.now());
        loan.setDataScadenta(LocalDate.now().plusDays(14));

        loanRepository.save(loan);

        book.setCurrentStock(book.getCurrentStock() - 1);
        bookRepository.save(book);

    }


    @Transactional
    public void returnBook(Long loanId) {
        // 1. Extragem user-ul logat
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Utilizatorul nu a fost găsit!"));

        // 2. Găsim împrumutul
        Loan loan = loanRepository.findById(loanId)
                .orElseThrow(() -> new RuntimeException("Împrumutul nu există!"));

        // 3. Ne asigurăm că împrumutul îi aparține user-ului logat
        if (!loan.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Nu poți returna un împrumut care nu îți aparține!");
        }

        // 4. Verificăm să nu fie deja returnat
        if (loan.getStatus() != LoanStatus.ACTIVE) {
            throw new RuntimeException("Acest împrumut nu mai este activ!");
        }

        // 5. Închidem împrumutul
        // AICI: Asigură-te că ai valoarea RETURNAT (sau INCHIS) în enum-ul tău LoanStatus
        loan.setStatus(LoanStatus.RETURNED);

        // Dacă ai un câmp gen dataReturnare în entitatea Loan, îl poți seta și pe el așa:
        // loan.setDataReturnare(LocalDate.now());

        loanRepository.save(loan);

        // 6. Creștem stocul cărții înapoi
        Book book = loan.getBook();
        book.setCurrentStock(book.getCurrentStock() + 1);
        bookRepository.save(book);
    }

    public List<LoanDTO> getAllMyLoans(){
       String email = SecurityContextHolder.getContext().getAuthentication().getName();
       User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

       return loanRepository.findByUser_IdAndStatus(user.getId(), LoanStatus.ACTIVE)
               .stream()
               .map( loan -> new LoanDTO(
                       loan.getId(),
                       loan.getDataImprumut(),
                       loan.getDataRetur(),
                       loan.getDataScadenta(),
                       loan.getStatus(),
                       new BookDTO(
                               loan.getBook().getId(),
                                loan.getBook().getTitle(),
                                loan.getBook().getAuthor(),
                                loan.getBook().getCategory(),
                                loan.getBook().getCurrentStock(),
                                loan.getBook().getTotalStock()
                       )
                       )).collect(Collectors.toList());


    }
}
