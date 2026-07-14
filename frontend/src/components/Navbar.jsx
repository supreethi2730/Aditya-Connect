import { Link, useNavigate } from "react-router-dom";

function Navbar(){

    const navigate = useNavigate();


    const student = JSON.parse(
        localStorage.getItem("student")
    );


    const logout = () => {

        localStorage.removeItem("token");

        localStorage.removeItem("student");

        navigate("/");

    };


    return(

        <nav className="navbar">


            <h2>
                🎓 Aditya Connect
            </h2>


            <div>


                <Link to="/">
                    Home
                </Link>


                {
                    student && (

                        <Link to="/dashboard">
                            Dashboard
                        </Link>

                    )
                }


                {
                    student ? (

                        <>
                            <span>
                                Welcome {student.name} 👋
                            </span>


                            <button onClick={logout}>
                                Logout
                            </button>

                        </>

                    ) : (

                        <>

                            <Link to="/login">
                                Login
                            </Link>


                            <Link to="/register">
                                Register
                            </Link>

                        </>

                    )
                }


            </div>


        </nav>

    );

}


export default Navbar;