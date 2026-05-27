package com.vishnu.studentmanagement.controller;

import com.vishnu.studentmanagement.entity.Student;
import com.vishnu.studentmanagement.service.StudentService;

import jakarta.validation.Valid;

import org.springframework.data.domain.Page;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/students")
@CrossOrigin(origins = "http://localhost:5173")
public class StudentController {

    private final StudentService
            studentService;

    public StudentController(
            StudentService studentService){

        this.studentService =
                studentService;
    }

    @PostMapping
    public Student addStudent(

            @Valid
            @RequestBody Student student){

        return studentService
                .addStudent(student);
    }

    @GetMapping
    public Page<Student> getAllStudents(

            @RequestParam(
                    defaultValue = "0"
            )
            int page,

            @RequestParam(
                    defaultValue = "5"
            )
            int size,

            @RequestParam(
                    defaultValue = ""
            )
            String keyword
    ){

        return studentService
                .getAllStudents(
                        page,
                        size,
                        keyword
                );
    }

    @GetMapping("/{id}")
    public Student getStudentById(

            @PathVariable Long id){

        return studentService
                .getStudentById(id);
    }

    @PutMapping("/{id}")
    public Student updateStudent(

            @Valid
            @RequestBody Student student,

            @PathVariable Long id){

        return studentService
                .updateStudent(
                        id,
                        student
                );
    }

    @DeleteMapping("/{id}")
    public void deleteStudent(

            @PathVariable Long id){

        studentService
                .deleteStudent(id);
    }
}