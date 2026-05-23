package com.ubb.issbiblioteca.dtos;

import com.ubb.issbiblioteca.entity.enums.UserRole;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class UserResponseDTO {
    private Long id;
    private String name;
    private String email;
    private boolean status;
    private UserRole role;
}
