import { useState }
from "react";

import { useNavigate }
from "react-router-dom";

import { toast }
from "react-toastify";

import { addStudent }
from "../services/studentService";

import StudentForm
from "../components/StudentForm";

function AddStudent() {

    const navigate = useNavigate();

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

            await addStudent(student);

            toast.success(
                "Student Added Successfully"
            );

            navigate("/students");

        } catch(error) {

            console.log(error);

            toast.error(
                "Failed To Add Student"
            );
        }
    };

    return (

        <div>

            <h1>Add Student</h1>

            <StudentForm

                student={student}

                errors={errors}

                handleChange={handleChange}

                handleSubmit={handleSubmit}

                buttonText="Add Student"
            />

        </div>
    );
}

export default AddStudent;