package com.ubb.issbiblioteca.controller;

import com.ubb.issbiblioteca.dtos.BookDTO;
import com.ubb.issbiblioteca.dtos.BookRequestDTO;
import com.ubb.issbiblioteca.entity.Book;
import com.ubb.issbiblioteca.service.BookService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/books")
@RequiredArgsConstructor
public class BookController {

    private final BookService bookService;

    @PostMapping("/add")
    public ResponseEntity<String> addBook(@RequestBody BookRequestDTO request) {
        try {
            bookService.addBook(request);
            return ResponseEntity.ok("Book added successfully");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping()
    public ResponseEntity<List<BookDTO>> getAllBooks() {
        try {
            bookService.getAllBooks();
            return  ResponseEntity.ok(bookService.getAllBooks());
        } catch (Exception e) {
            return  new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
}