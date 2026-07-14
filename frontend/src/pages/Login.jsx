import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import API from "../services/api";

function Login() {

  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });


  const handleChange = (e) => {

    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });

  };


  const loginStudent = async (e) => {

    e.preventDefault();

    try {

      const response = await API.post("/login", loginData);


      console.log("Login Response:", response.data);


      // Save token
      localStorage.setItem(
        "token",
        response.data.token
      );


      // FIXED: backend sends user, not student
      localStorage.setItem(
        "student",
        JSON.stringify(response.data.user)
      );


      alert(response.data.message);


      navigate("/dashboard");


    } catch (error) {

      console.error("Login Error:", error);


      if (error.response) {

        alert(
          error.response.data.message || "Login failed"
        );

      } else {

        alert(
          "Cannot connect to backend server."
        );

      }

    }

  };


  return (

    <>

      <Navbar />


      <div className="form-container">

        <h1>Student Login</h1>


        <form onSubmit={loginStudent}>


          <input

            type="email"

            name="email"

            placeholder="Enter Email"

            value={loginData.email}

            onChange={handleChange}

            required

          />


          <input

            type="password"

            name="password"

            placeholder="Enter Password"

            value={loginData.password}

            onChange={handleChange}

            required

          />


          <button type="submit">

            Login

          </button>


        </form>


      </div>


    </>

  );

}


export default Login;