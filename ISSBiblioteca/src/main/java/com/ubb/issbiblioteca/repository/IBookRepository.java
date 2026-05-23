package com.ubb.issbiblioteca.repository;

import com.ubb.issbiblioteca.entity.Book;
import org.springframework.data.jpa.repository.JpaRepository;

public interface IBookRepository extends JpaRepository<Book, Long> {

}
