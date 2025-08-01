import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function LoginForm() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      alert("Please fill in all fields");
      return;
    }

    try {
      const res = await axios.post('http://localhost:5000/login', formData);

      // Log response to debug
      console.log("🔥 FULL RESPONSE from backend:", res.data);

      // Check backend response and redirect
      if (res.data && res.data.status === 'success') {
        alert("Login Successful");
        navigate(`/welcome/${encodeURIComponent(res.data.email)}`);
      } else {
        alert("Login failed");
      }

    } catch (err) {
      console.error("❌ Login error:", err.response?.data);

      const message = err.response?.data?.message;
      if (message === "User does not exist") {
        alert("User does not exist");
      } else if (message === "Enter correct password") {
        alert("Enter correct password");
      } else {
        alert("Login failed");
      }
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Login</h2>
      <form onSubmit={handleSubmit} className="card p-4 shadow">
        <div className="form-group mb-3">
          <label>Email</label>
          <input
            type="email"
            name="email"
            className="form-control"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group mb-3">
          <label>Password</label>
          <input
            type="password"
            name="password"
            className="form-control"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary">Login</button>
      </form>
    </div>
  );
}

export default LoginForm;