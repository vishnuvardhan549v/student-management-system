package com.vishnu.studentmanagement.service.impl;

import com.vishnu.studentmanagement.entity.Student;
import com.vishnu.studentmanagement.repository.StudentRepository;
import com.vishnu.studentmanagement.service.StudentService;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;

import org.springframework.stereotype.Service;

@Service
public class StudentServiceImpl
        implements StudentService {

    private final StudentRepository
            studentRepository;

    public StudentServiceImpl(
            StudentRepository studentRepository){

        this.studentRepository =
                studentRepository;
    }

    @Override
    public Student addStudent(
            Student student){

        return studentRepository
                .save(student);
    }

    @Override
    public Page<Student> getAllStudents(

            int page,

            int size,

            String keyword
    ){

        Pageable pageable =
                PageRequest.of(page, size);

        if(keyword != null
                && !keyword.isEmpty()){

            return studentRepository

                    .findByNameContainingIgnoreCase(
                            keyword,
                            pageable
                    );
        }

        return studentRepository
                .findAll(pageable);
    }

    @Override
    public Student getStudentById(
            Long id){

        return studentRepository
                .findById(id)
                .orElse(null);
    }

    @Override
    public Student updateStudent(
            Long id,
            Student student){

        Student existingStudent =

                studentRepository
                        .findById(id)
                        .orElse(null);

        if(existingStudent != null){

            existingStudent.setName(
                    student.getName()
            );

            existingStudent.setEmail(
                    student.getEmail()
            );

            existingStudent.setCourse(
                    student.getCourse()
            );

            existingStudent.setDepartment(
                    student.getDepartment()
            );

            existingStudent.setPhoneNumber(
                    student.getPhoneNumber()
            );

            return studentRepository
                    .save(existingStudent);
        }

        return null;
    }

    @Override
    public void deleteStudent(
            Long id){

        studentRepository
                .deleteById(id);
    }
}