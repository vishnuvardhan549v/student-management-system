import { Link }
from "react-router-dom";

import "../styles/navbar.css";

function Navbar() {

    return (

        <nav className="navbar">

            <h2>

                Student Management

            </h2>

            <div className="nav-links">

                <Link to="/students">

                    Students

                </Link>

                <Link to="/add-student">

                    Add Student

                </Link>

            </div>

        </nav>
    );
}

export default Navbar;