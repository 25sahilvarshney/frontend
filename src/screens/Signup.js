import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Signup() {

  const [credentials, setCredentials] = useState({
    name: "",
    email: "",
    password: "",
    location: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/createuser", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(credentials)
      });

      const json = await response.json();
      console.log("Response:", json);

    
      if (!response.ok) {
        alert(json.errors[0].msg);
        return;
      }

    
      if (!json.success) {
        alert(json.error);
        return;
      }
      alert("User created successfully ✅");

    } catch (error) {
      console.error(error);
      alert("Server not responding");
    }
  };

  return (
    <div className="container">
      <form onSubmit={handleSubmit}>

        <div className="mb-3">
          <label className="form-label">User Name</label>
          <input
            type="text"
            className="form-control"
            value={credentials.name}
            onChange={(e) =>
              setCredentials({ ...credentials, name: e.target.value })
            }
          />
        </div>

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

        <div className="mb-3">
          <label className="form-label">Location</label>
          <input
            type="text"
            className="form-control"
            value={credentials.location}
            onChange={(e) =>
              setCredentials({ ...credentials, location: e.target.value })
            }
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Submit
        </button>

        <Link to="/Login" className="m-3 btn btn-danger">
          Already a user
        </Link>

      </form>
    </div>
  );
}