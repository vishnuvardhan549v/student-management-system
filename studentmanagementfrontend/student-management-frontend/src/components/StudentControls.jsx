function StudentControls({

    search,
    setSearch,

    sortType,
    setSortType

}) {

    return (

        <div>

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

        </div>
    );
}

export default StudentControls;