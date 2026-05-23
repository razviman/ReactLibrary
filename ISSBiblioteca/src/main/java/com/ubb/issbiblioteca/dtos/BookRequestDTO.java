package com.ubb.issbiblioteca.dtos;

import lombok.Data;

@Data
public class BookRequestDTO {
    private String title;
    private String author;
    private int totalStock;
    private String category;
}
