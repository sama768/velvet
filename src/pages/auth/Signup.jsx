import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../components/context/AuthContext";
import { toast } from "react-hot-toast";
import "./auth.css";

function Signup() {
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    country: "",
    password: "",
    confirmPassword: "",
    agreeTerms: false,
  });
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!form.country) {
      setError("Please select your country.");
      return;
    }
    if (!form.agreeTerms) {
      setError("You must agree to the terms.");
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError("Password and confirm password must match.");
      return;
    }

    try {
      await register({
        name: form.name.trim(),
        email: form.email.trim(),
        address: form.address.trim(),
        country: form.country,
        password: form.password,
      });
      toast.success("Signup successful. Welcome!");
      navigate("/");
    } catch (err) {
      setError(err.message || "Unable to register.");
    }
  };

  return (
    <div className="auth_page">
      <div className="auth_card">
        <h2>Create account</h2>
        {error && <p className="error_message">{error}</p>}
        <form onSubmit={handleSubmit}>
          <div className="form_row">
            <label>
              Name
              <input name="name" value={form.name} onChange={handleChange} type="text" required />
            </label>
            <label>
              Email
              <input name="email" value={form.email} onChange={handleChange} type="email" required />
            </label>
          </div>

          <div className="form_row">
            <label>
              Address
              <input name="address" value={form.address} onChange={handleChange} type="text" required />
            </label>
            <label>
              Country
              <select name="country" value={form.country} onChange={handleChange} required>
                <option value="">Choose your country </option>
              <option value="Afghanistan">Afghanistan</option>
              <option value="Australia">Australia</option>
              <option value="Bahrain">Bahrain</option>
              <option value="Brazil">Brazil</option>
              <option value="Canada">Canada</option>
              <option value="China">China</option>
              <option value="Egypt">Egypt</option>
              <option value="France">France</option>
              <option value="Germany">Germany</option>
              <option value="India">India</option>
              <option value="Indonesia">Indonesia</option>
              <option value="Iraq">Iraq</option>
              <option value="Israel">Israel</option>
              <option value="Japan">Japan</option>
              <option value="Jordan">Jordan</option>
              <option value="Kuwait">Kuwait</option>
              <option value="Lebanon">Lebanon</option>
              <option value="Malaysia">Malaysia</option>
              <option value="Mexico">Mexico</option>
              <option value="Morocco">Morocco</option>
              <option value="Netherlands">Netherlands</option>
              <option value="Nigeria">Nigeria</option>
              <option value="Oman">Oman</option>
              <option value="Pakistan">Pakistan</option>
              <option value="Palestine">Palestine</option>
              <option value="Qatar">Qatar</option>
              <option value="Saudi Arabia">Saudi Arabia</option>
              <option value="South Africa">South Africa</option>
              <option value="South Korea">South Korea</option>
              <option value="Spain">Spain</option>
              <option value="Sweden">Sweden</option>
              <option value="Switzerland">Switzerland</option>
              <option value="Turkey">Turkey</option>
              <option value="United Arab Emirates">United Arab Emirates</option>
              <option value="United Kingdom">United Kingdom</option>
              <option value="United States">United States</option>
              <option value="Yemen">Yemen</option>
            </select>
            </label>
          </div>

          <div className="form_row">
            <label>
              Password
              <input name="password" value={form.password} onChange={handleChange} type="password" required />
            </label>
            <label>
              Confirm Password
              <input name="confirmPassword" value={form.confirmPassword} onChange={handleChange} type="password" required />
            </label>
          </div>

          <label className="checkbox_label">
            <input name="agreeTerms" checked={form.agreeTerms} onChange={handleChange} type="checkbox" />
            I agree to all terms
          </label>
          <button type="submit">Sign Up</button>
        </form>
        <p className="auth_footer">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;
