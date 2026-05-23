package com.ubb.issbiblioteca.dtos;

import lombok.Data;

@Data
public class AuthRequestDTO {
    private String email;
    private String password;
    private String name; // username ul care se va folosi doar la register

}
