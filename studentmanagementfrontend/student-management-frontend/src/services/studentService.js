import axios
from "axios";

const BASE_URL =
    "http://localhost:8080/students";

export const getAllStudents =
(page, size) => {

    return axios.get(

        `${BASE_URL}?page=${page}&size=${size}`
    );
};

export const getStudentById =
(id) => {

    return axios.get(

        `${BASE_URL}/${id}`
    );
};

export const addStudent =
(student) => {

    return axios.post(
        BASE_URL,
        student
    );
};

export const updateStudent =
(id, student) => {

    return axios.put(

        `${BASE_URL}/${id}`,
        student
    );
};

export const deleteStudent =
(id) => {

    return axios.delete(

        `${BASE_URL}/${id}`
    );
};