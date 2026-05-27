import { useEffect, useState }
from "react";

import {
    getStudentById,
    updateStudent
}
from "../services/studentService";

import {
    useNavigate,
    useParams
}
from "react-router-dom";

import { toast }
from "react-toastify";

import StudentForm
from "../components/StudentForm";

function UpdateStudent() {

    const navigate = useNavigate();

    const { id } = useParams();

    const [student, setStudent]
        = useState({

        name: "",
        email: "",
        course: "",
        department: "",
        phoneNumber: ""

    });

    const [errors, setErrors]
        = useState({});

    useEffect(() => {

        fetchStudent();

    }, []);

    const fetchStudent = async () => {

        try {

            const response =
                await getStudentById(id);

            setStudent(response.data);

        } catch(error) {

            console.log(error);

            toast.error(
                "Failed To Fetch Student"
            );
        }
    };

    const handleChange = (e) => {

        const { name, value }
            = e.target;

        setStudent({

            ...student,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        const validationErrors = {};

        if(!student.name.trim()){

            validationErrors.name =
                "Name is required";
        }

        if(!student.email.trim()){

            validationErrors.email =
                "Email is required";
        }

        if(!student.course.trim()){

            validationErrors.course =
                "Course is required";
        }

        if(!student.department.trim()){

            validationErrors.department =
                "Department is required";
        }

        if(!student.phoneNumber.trim()){

            validationErrors.phoneNumber =
                "Phone Number is required";
        }

        if(Object.keys(validationErrors)
            .length > 0){

            setErrors(validationErrors);

            return;
        }

        try {

            await updateStudent(id, student);

            toast.success(
                "Student Updated Successfully"
            );

            navigate("/students");

        } catch(error) {

            console.log(error);

            toast.error(
                "Failed To Update Student"
            );
        }
    };

    return (

        <div>

            <h1>Update Student</h1>

            <StudentForm

                student={student}

                errors={errors}

                handleChange={handleChange}

                handleSubmit={handleSubmit}

                buttonText="Update Student"
            />

        </div>
    );
}

export default UpdateStudent;