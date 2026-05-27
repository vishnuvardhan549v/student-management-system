import { Link }
from "react-router-dom";
import "../styles/studentCard.css";

function StudentCard({

    student,
    handleDelete

}) {

    return (

        <div
            className="student-card"
        >

            <h3>{student.name}</h3>

            <p>{student.email}</p>

            <p>{student.course}</p>

            <Link
                to={`/student/${student.id}`}
            >

                <button>

                    View

                </button>

            </Link>

            <Link
                to={`/update-student/${student.id}`}
            >

                <button>

                    Edit

                </button>

            </Link>

            <button
                onClick={()=>
                    handleDelete(student.id)
                }
            >

                Delete

            </button>

        </div>
    );
}

export default StudentCard;