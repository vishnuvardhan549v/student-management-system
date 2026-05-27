import {

    Routes,
    Route

} from "react-router-dom";

import Students
from "../pages/Students";

import AddStudent
from "../pages/AddStudent";

import UpdateStudent
from "../pages/UpdateStudent";

import StudentDetails
from "../pages/StudentDetails";

function AppRoutes(){

    return (

        <Routes>

            <Route
                path="/students"
                element={<Students />}
            />

            <Route
                path="/add-student"
                element={<AddStudent />}
            />

            <Route
                path="/update-student/:id"
                element={<UpdateStudent />}
            />

            <Route
                path="/student/:id"
                element={<StudentDetails />}
            />

        </Routes>
    );
}

export default AppRoutes;