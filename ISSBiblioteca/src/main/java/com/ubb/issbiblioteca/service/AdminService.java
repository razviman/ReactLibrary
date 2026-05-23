package com.ubb.issbiblioteca.service;

import com.ubb.issbiblioteca.dtos.BookDTO;
import com.ubb.issbiblioteca.dtos.LoanDTO;
import com.ubb.issbiblioteca.dtos.UserResponseDTO;
import com.ubb.issbiblioteca.entity.Loan;
import com.ubb.issbiblioteca.entity.User;
import com.ubb.issbiblioteca.entity.enums.LoanStatus;
import com.ubb.issbiblioteca.entity.enums.UserRole;
import com.ubb.issbiblioteca.repository.ILoanRepository;
import com.ubb.issbiblioteca.repository.IUserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AdminService {
    private final IUserRepository userRepository;
    private final ILoanRepository loanRepository;

    public List<UserResponseDTO> getAllUsers(){
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        List<User> users = userRepository.findAllByEmailNot(email);

        return users.stream()
                .map(user -> new UserResponseDTO(
                        user.getId(),
                        user.getName(),
                        user.getEmail(),
                        user.isBlocked(),
                        user.getRole()
                ))
                .collect(Collectors.toList());
    }
    public UserResponseDTO blockUser(Long userId){
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findById(userId).orElse(null);

        if (user == null){
            throw new RuntimeException("User does not exist!");
        }
        if ( user.getEmail().equals(email) ){
            throw new RuntimeException("You cant block yourself!");
        }
        if (user.getRole().equals(UserRole.ADMIN)){
            throw new RuntimeException("You cant block another admin!");
        }
        if(user.isBlocked()){
            throw new RuntimeException("User already blocked!");
        }

        user.setBlocked(true);
        userRepository.save(user);
        return new UserResponseDTO(user.getId(), user.getName(),user.getEmail(),user.isBlocked(),user.getRole());

    }

    public List<LoanDTO> getUserLoans(Long userId) {
        List<Loan> loans = loanRepository.findByUser_Id(userId);

        return loans.stream()
                .map(loan -> new LoanDTO(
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

    public LoanDTO extendLoan(Long loanId){
        Loan loan = loanRepository.findById(loanId).orElse(null);
        if (loan == null){
            throw new RuntimeException("Loan does not exist!");
        }

        loan.setDataScadenta(loan.getDataScadenta().plusDays(7));
        loanRepository.save(loan);
        return new LoanDTO(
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
                ));
    }

    public LoanDTO changeLoanStatus(Long loanId, LoanStatus status){
        Loan loan = loanRepository.findById(loanId).orElseThrow(() -> new RuntimeException("Loan does not exist!"));
        loan.setStatus(status);
        loanRepository.save(loan);

        return new LoanDTO(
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
                ));
    }

    public UserResponseDTO unBlockUser(Long userId){
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findById(userId).orElse(null);

        if (user == null){
            throw new RuntimeException("User does not exist!");
        }
        if ( user.getEmail().equals(email) ){
            throw new RuntimeException("You cant unblock yourself!");
        }
        if(!user.isBlocked()){
            throw new RuntimeException("User is not blocked!");
        }

        user.setBlocked(false);
        userRepository.save(user);
        return new UserResponseDTO(user.getId(), user.getName(),user.getEmail(),user.isBlocked(),user.getRole());

    }
}
