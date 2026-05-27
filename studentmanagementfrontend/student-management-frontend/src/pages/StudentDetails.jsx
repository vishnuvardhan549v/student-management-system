import { useEffect, useState }
from "react";

import { useParams, Link }
from "react-router-dom";

import { toast }
from "react-toastify";

import { getStudentById }
from "../services/studentService";

import "../styles/studentDetails.css";

function StudentDetails() {

    const { id } = useParams();

    const [student, setStudent]
        = useState(null);

    const [loading, setLoading]
        = useState(true);

    useEffect(() => {

        fetchStudent();

    }, []);

    const fetchStudent = async () => {

        try {

            setLoading(true);

            const response =
                await getStudentById(id);

            setStudent(response.data);

        } catch(error) {

            console.log(error);

            toast.error(
                "Failed To Fetch Student"
            );

        } finally {

            setLoading(false);
        }
    };

    if(loading){

        return <h2>Loading...</h2>;
    }

    if(!student){

        return <h2>Student Not Found</h2>;
    }

    return (

        <div className="student-details">

            <h1>Student Details</h1>

            <h2>{student.name}</h2>

            <p>

                <strong>Email:</strong>

                {student.email}

            </p>

            <p>

                <strong>Course:</strong>

                {student.course}

            </p>

            <p>

                <strong>Department:</strong>

                {student.department}

            </p>

            <p>

                <strong>Phone:</strong>

                {student.phoneNumber}

            </p>

            <Link to="/students">

                <button>

                    Back

                </button>

            </Link>

        </div>
    );
}

export default StudentDetails;