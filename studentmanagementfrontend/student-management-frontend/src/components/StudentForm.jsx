

function StudentForm({

    student,
    errors,
    handleChange,
    handleSubmit,
    buttonText

}) {

    return (

        <form onSubmit={handleSubmit}>

            <input
                type="text"
                name="name"
                placeholder="Enter Name"
                value={student.name}
                onChange={handleChange}
            />

            <p>{errors.name}</p>

            <input
                type="email"
                name="email"
                placeholder="Enter Email"
                value={student.email}
                onChange={handleChange}
            />

            <p>{errors.email}</p>

            <input
                type="text"
                name="course"
                placeholder="Enter Course"
                value={student.course}
                onChange={handleChange}
            />

            <p>{errors.course}</p>

            <input
                type="text"
                name="department"
                placeholder="Enter Department"
                value={student.department}
                onChange={handleChange}
            />

            <p>{errors.department}</p>

            <input
                type="text"
                name="phoneNumber"
                placeholder="Enter Phone Number"
                value={student.phoneNumber}
                onChange={handleChange}
            />

            <p>{errors.phoneNumber}</p>

            <button type="submit">

                {buttonText}

            </button>

        </form>
    );
}

export default StudentForm;