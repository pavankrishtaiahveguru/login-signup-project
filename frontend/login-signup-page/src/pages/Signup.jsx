import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import axios from "axios";

const Signup = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [msg, setMsg] = useState("");

  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setMsg("");
  };

  const validateUsername = (name) => {
    const usernameRegex = /^[A-Za-z]{3,}$/;

    if (!usernameRegex.test(name)) {
      return "Username must contain only letters and minimum 3 characters";
    }

    return "";
  };

  const validatePassword = (password) => {
    const upper = /[A-Z]/;
    const lower = /[a-z]/;
    const number = /[0-9]/;
    const special = /[!@#$%^&*]/;

    if (password.length < 8) {
      return "Password must be at least 8 characters";
    }

    if (!upper.test(password)) {
      return "Password must contain one uppercase letter";
    }

    if (!lower.test(password)) {
      return "Password must contain one lowercase letter";
    }

    if (!number.test(password)) {
      return "Password must contain one number";
    }

    if (!special.test(password)) {
      return "Password must contain one special character";
    }

    return "";
  };

  const signupUser = async (e) => {
    e.preventDefault();

    const { name, email, password, confirmPassword } = form;

    if (!name || !email || !password || !confirmPassword) {
      setMsg("All fields are mandatory");
      return;
    }

    const usernameError = validateUsername(name);
    if (usernameError) {
      setMsg(usernameError);
      return;
    }

    const passwordError = validatePassword(password);
    if (passwordError) {
      setMsg(passwordError);
      return;
    }

    if (password !== confirmPassword) {
      setMsg("Passwords do not match");
      return;
    }

    try {
      const res = await axios.post("http://localhost:8080/api/auth/signup", {
        name,
        email,
        password,
      });

      alert("Signup successful");

      navigate("/login");
    } catch (err) {
      if (err.response) {
        setMsg(err.response.data);
      } else {
        setMsg("Server error");
      }

      console.log(err);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-center mb-6">Create Account</h2>

        <form onSubmit={signupUser} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Username"
            onChange={change}
            className="w-full border p-2 rounded"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={change}
            className="w-full border p-2 rounded"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={change}
            className="w-full border p-2 rounded"
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            onChange={change}
            className="w-full border p-2 rounded"
          />

          <p className="text-red-500 text-sm text-center h-3">{msg}</p>

          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition cursor-pointer"
          >
            Sign Up
          </button>
        </form>

        <p className="text-center text-sm mt-4">
          Already have an account?{" "}
          <NavLink to="/login" className="text-blue-500 font-semibold">
            Login
          </NavLink>
        </p>
      </div>
    </div>
  );
};

export default Signup;
