import { useEffect, useState }
from "react";

import {
    getAllStudents,
    deleteStudent
}
from "../services/studentService";

import StudentCard
from "../components/StudentCard";

import Pagination
from "../components/Pagination";

import { toast }
from "react-toastify";

function Students() {

    const [students, setStudents]
        = useState([]);

    const [search, setSearch]
        = useState("");

    const [sortType, setSortType]
        = useState("");

    const [loading, setLoading]
        = useState(true);

    const [page, setPage]
        = useState(0);

    const [size]
        = useState(5);

    const [totalPages, setTotalPages]
        = useState(0);

    useEffect(() => {

        fetchStudents();

    }, [page]);

    const fetchStudents = async () => {

        try {

            setLoading(true);

            const response =
                await getAllStudents(
                    page,
                    size
                );

            setStudents(
                response.data.content
            );

            setTotalPages(
                response.data.totalPages
            );

        } catch(error) {

            console.log(error);

            toast.error(
                "Failed To Fetch Students"
            );

        } finally {

            setLoading(false);
        }
    };

    const handleDelete = async (id) => {

        try {

            await deleteStudent(id);

            toast.success(
                "Student Deleted Successfully"
            );

            fetchStudents();

        } catch(error) {

            console.log(error);

            toast.error(
                "Failed To Delete Student"
            );
        }
    };

    if(loading){

        return <h2>Loading...</h2>;
    }

    const filteredStudents =
        [...students]

        .filter((student)=>

            student.name
            .toLowerCase()
            .includes(search.toLowerCase())
        )

        .sort((a, b)=>{

            if(sortType === "name"){

                return a.name.localeCompare(
                    b.name
                );
            }

            if(sortType === "course"){

                return a.course.localeCompare(
                    b.course
                );
            }

            return 0;
        });

    return (

        <div>

            <h1>Students List</h1>

            <input
                type="text"
                placeholder="Search Student"
                value={search}
                onChange={(e)=>
                    setSearch(e.target.value)
                }
            />

            <br /><br />

            <select

                value={sortType}

                onChange={(e)=>
                    setSortType(e.target.value)
                }
            >

                <option value="">
                    Sort By
                </option>

                <option value="name">
                    Name
                </option>

                <option value="course">
                    Course
                </option>

            </select>

            <br /><br />

            {
                filteredStudents.length === 0

                ? (

                    <h3>No Students Found</h3>
                )

                : (

                    filteredStudents.map((student)=>(

                        <StudentCard

                            key={student.id}

                            student={student}

                            handleDelete={handleDelete}
                        />
                    ))
                )
            }

            <Pagination

                page={page}

                totalPages={totalPages}

                setPage={setPage}
            />

        </div>
    );
}

export default Students;