import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate} from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({
    email: "",
    password: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/loginuser", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(credentials)
      });

      const json = await response.json();
      console.log("Login Response:", json);

      if (!response.ok) {
        alert(json.errors[0].msg);
        return;
      }

      if (!json.success) {
        alert(json.error);
        return;
      }

 
      alert("Login successful ✅");
      localStorage.setItem("authtoken",json.authtoken);
      console.log(localStorage.getItem("authtoken"));
      navigate("/");
   
    } catch (error) {
      console.error(error);
      alert("Server error");
    }
  };

  return (
    <div className="container">
      <form onSubmit={handleSubmit}>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            value={credentials.email}
            onChange={(e) =>
              setCredentials({ ...credentials, email: e.target.value })
            }
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            value={credentials.password}
            onChange={(e) =>
              setCredentials({ ...credentials, password: e.target.value })
            }
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Login
        </button>

        <Link to="/createuser" className="m-3 btn btn-danger">
          New User?
        </Link>

      </form>
    </div>
  );
}