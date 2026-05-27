package com.vishnu.studentmanagement.service;

import com.vishnu.studentmanagement.entity.Student;

import org.springframework.data.domain.Page;

public interface StudentService {

    Student addStudent(Student student);

    Page<Student> getAllStudents(

            int page,

            int size,

            String keyword
    );

    Student getStudentById(Long id);

    Student updateStudent(
            Long id,
            Student student
    );

    void deleteStudent(Long id);
}