package com.ubb.issbiblioteca.service;

import com.ubb.issbiblioteca.dtos.BookDTO;
import com.ubb.issbiblioteca.dtos.BookRequestDTO;
import com.ubb.issbiblioteca.entity.Book;
import com.ubb.issbiblioteca.repository.IBookRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BookService {

    private final IBookRepository bookRepository;

    public void addBook(BookRequestDTO request) {
        Book book = new Book();
        book.setTitle(request.getTitle());
        book.setAuthor(request.getAuthor());

        book.setTotalStock(request.getTotalStock());
        book.setCurrentStock(request.getTotalStock());

        book.setCategory(request.getCategory());

        bookRepository.save(book);
    }

    public List<BookDTO> getAllBooks() {
        return bookRepository.findAll()
                .stream()
                .map(book -> new BookDTO(
                        book.getId(),
                        book.getTitle(),
                        book.getAuthor(),
                        book.getCategory(),
                        book.getCurrentStock(),
                        book.getTotalStock()
                ))
                .collect(Collectors.toList());
    }
}