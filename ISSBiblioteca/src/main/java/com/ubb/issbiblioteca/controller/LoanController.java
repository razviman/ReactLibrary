package com.ubb.issbiblioteca.controller;

import com.ubb.issbiblioteca.dtos.LoanDTO;
import com.ubb.issbiblioteca.service.LoanService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("api/loans")
@RequiredArgsConstructor
public class LoanController {

    private final LoanService loanService;

    @PostMapping("/borrow/{bookId}")
    public ResponseEntity<String> borrowBook(@PathVariable("bookId") Long bookId){
        try {
            loanService.borrowBook(bookId);
            return new ResponseEntity<>("Book Borrowed", HttpStatus.OK);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @PostMapping("/return/{loanId}")
    public ResponseEntity<String> returnBook(@PathVariable Long loanId) {
        try {
            loanService.returnBook(loanId);
            return ResponseEntity.ok("Cartea a fost returnată cu succes!");
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/my-loans")
    public ResponseEntity<List<LoanDTO>> getMyLoans(){
        try {
            return ResponseEntity.ok(loanService.getAllMyLoans());
        } catch (RuntimeException e) {
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }
    }
}
