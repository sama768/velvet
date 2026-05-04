import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../components/context/AuthContext";
import { toast } from "react-hot-toast";
import "./auth.css";

function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    try {
      await login(form.name.trim(), form.password);
      toast.success("Login successful.");
      navigate("/");
    } catch (err) {
      setError(err.message || "Invalid name or password.");
    }
  };

  return (
    <div className="auth_page">
      <div className="auth_card">
        <h2>Login</h2>
        {error && <p className="error_message">{error}</p>}
        <form onSubmit={handleSubmit}>
          <label>
            Name
            <input name="name" value={form.name} onChange={handleChange} type="text" required />
          </label>
          <label>
            Password
            <input name="password" value={form.password} onChange={handleChange} type="password" required />
          </label>
          <button type="submit">Login</button>
        </form>
        <p className="auth_footer">
          Don’t have an account? <Link to="/signup">Sign up</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
