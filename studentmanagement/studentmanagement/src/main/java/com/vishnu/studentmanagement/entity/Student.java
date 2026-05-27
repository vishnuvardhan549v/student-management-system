package com.vishnu.studentmanagement.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Student {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "name is required")
    private String name;
    @Email(message = "Invlaid email")
    @NotBlank(message = "Email is required")
    private String email;
    @NotBlank(message = "Course is required")
    private String course;
    @NotBlank(message = "Department is required")
    private String department;

    @NotBlank(message = "phone number is required")
    @Column(name="phone_number")
    private String phoneNumber;
}