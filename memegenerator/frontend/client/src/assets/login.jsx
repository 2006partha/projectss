import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import './auth.css';

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("token", data.token);
        try {
          const payload = JSON.parse(atob(data.token.split('.')[1]));
          localStorage.setItem("user", JSON.stringify(payload));
        } catch(err) {
          console.error("Failed to parse token");
        }
        navigate("/dashboard");
      } else {
        setMessage(data.message || "Login failed");
      }
    } catch (error) {
      setMessage("Network error!");
      console.error(error);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card glass">
        <h2 className="gradient-text">Welcome Back</h2>
        <p className="auth-subtitle">Login to access your memes</p>
        <form onSubmit={handleLogin} className="auth-form">
          <div className="input-group">
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="input-group">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn-primary">Login</button>
        </form>
        {message && <p className="message error">{message}</p>}
        <p className="toggle">
          Don't have an account? <Link to="/register">Sign Up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
