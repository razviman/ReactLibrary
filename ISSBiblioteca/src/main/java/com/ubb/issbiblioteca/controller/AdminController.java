package com.ubb.issbiblioteca.controller;

import com.ubb.issbiblioteca.dtos.UserResponseDTO;
import com.ubb.issbiblioteca.entity.enums.LoanStatus;
import com.ubb.issbiblioteca.service.AdminService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final AdminService adminService;

    @GetMapping("/users")
    public ResponseEntity<List<UserResponseDTO>>  getAllUsers() {
        try {
            List<UserResponseDTO> users = adminService.getAllUsers();
            return new ResponseEntity<>(users, HttpStatus.OK);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @PutMapping("/blockUser/{userId}")
    public ResponseEntity<?> blockUser(@PathVariable Long userId) {
        try {
            return ResponseEntity.ok(adminService.blockUser(userId));
        } catch (RuntimeException e)
            {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(e.getMessage());
            }
    }

    @GetMapping("/users/{userId}/loans")
    public ResponseEntity<?> getUserLoans(@PathVariable Long userId) {
        try {
            return ResponseEntity.ok(adminService.getUserLoans(userId));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(e.getMessage());
        }
    }

    @PutMapping("/loans/{loanId}/extend")
    public ResponseEntity<?> extendLoan(@PathVariable Long loanId) {
        try {
            return ResponseEntity.ok(adminService.extendLoan(loanId));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    @PutMapping("/loans/{loanId}/status")
    public ResponseEntity<?> changeLoanStatus(@PathVariable Long loanId, @RequestParam LoanStatus status) {
        try {
            return ResponseEntity.ok(adminService.changeLoanStatus(loanId, status));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    @PutMapping("/unBlockUser/{userId}")
    public ResponseEntity<?> unBlockUser(@PathVariable Long userId) {
        try {
            return ResponseEntity.ok(adminService.unBlockUser(userId));
        } catch (RuntimeException e)
        {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(e.getMessage());
        }
    }
}
