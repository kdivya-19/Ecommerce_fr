import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState(false);
  const navigate=useNavigate();


      const loginBtn = async (event) => {

          event.preventDefault();

          if (email === "") {
              alert("Email should not be empty.");
              return;
          }

          if (password === "") {
              alert("Password should not be empty.");
              return;
          }

          try {

              const res = await fetch("https://ecommerce-1-ryq5.onrender.com/users/login", {
                  method: "POST",
                  headers: {
                      "Content-Type": "application/json"
                  },
                  body: JSON.stringify({
                      email: email,
                      password: password
                  })
              });

              if (res.ok) {

                  const data = await res.json();

                  alert("Login Successful");

                  localStorage.setItem(
                      "userObj",
                      JSON.stringify(data)
                  );

                  setEmail("");
                  setPassword("");
                  setErr(false);

                  navigate("/");

              } else if (res.status === 401) {

                  alert("Invalid Credentials");
                  setErr(true);

              } else {

                  alert("Login failed.");
              }

          } catch (error) {

              console.error("Login error:", error);
              alert("Something went wrong. Please try again.");
          }
      };  

  return (
    <div className="login-container">
      <form className="login-card">
        <h1>Welcome Back</h1>
        <p className="subtitle">Login to continue shopping</p>

        <input
          type="email"
          placeholder="Enter your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter your Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={loginBtn} type="submit">
          Login
        </button>
          <p className="error">
            Don't have an account 
            <Link to="/register"> Register here</Link>
          </p>

          

        {err && (
          <p className="error">
            User does not exist.
            
          </p>
        )}
      </form>
    </div>
  );
}

export default Login;