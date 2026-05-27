function Pagination({

    page,
    totalPages,
    setPage

}) {

    return (

        <div>

            <button

                disabled={page === 0}

                onClick={()=>
                    setPage(page - 1)
                }
            >

                Previous

            </button>

            <button

                disabled={
                    page + 1 >= totalPages
                }

                onClick={()=>
                    setPage(page + 1)
                }
            >

                Next

            </button>

            <p>

                Page {page + 1}
                of {totalPages}

            </p>

        </div>
    );
}

export default Pagination;