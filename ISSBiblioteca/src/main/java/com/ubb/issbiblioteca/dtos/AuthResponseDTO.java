package com.ubb.issbiblioteca.dtos;

import com.ubb.issbiblioteca.entity.enums.UserRole;
import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class AuthResponseDTO {
    private Long  id;
    private String email;
    private UserRole role;
    private String token;
}
