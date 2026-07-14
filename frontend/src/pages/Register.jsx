import { useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

function Register() {

  const navigate = useNavigate();

  const [student, setStudent] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
  });


  const handleChange = (e) => {

    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });

  };


  const registerStudent = async (e) => {

    e.preventDefault();

    try {

      const res = await API.post("/register", student);

      alert(res.data.message);

      navigate("/login");


    } catch (err) {

      console.log(err);

      alert(
        err.response?.data?.message || 
        "Registration Failed"
      );

    }

  };


  return (

    <>

      <Navbar />


      <div className="form-container">

        <h1>Student Registration</h1>


        <form onSubmit={registerStudent}>


          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={student.name}
            onChange={handleChange}
            required
          />


          <input
            type="email"
            name="email"
            placeholder="Email"
            value={student.email}
            onChange={handleChange}
            required
          />


          <input
            type="password"
            name="password"
            placeholder="Password"
            value={student.password}
            onChange={handleChange}
            required
          />


          <button type="submit">
            Register
          </button>


        </form>


      </div>

    </>

  );

}

export default Register;