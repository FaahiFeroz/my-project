import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function Login() {
  const [number, setNumber] = useState("");
  const [password, setPassword] = useState("");
  const { loginWithToken } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:8081/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ number, password }),
      });

      if (!res.ok) {
        const errorText = await res.text();
        alert(errorText || "Login failed");
        return;
      }

      const data = await res.json(); // expect { token, user }

      if (data.token) {
        // save token & update AuthContext
        loginWithToken(data.token);
        alert("Login successful ✅");

        // redirect to home (or /profile if you prefer)
        navigate("/");
      } else {
        alert("No token received from server");
      }
    } catch (err) {
      console.error("Login error", err);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="form-container">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Phone Number"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
