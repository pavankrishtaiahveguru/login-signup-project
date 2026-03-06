import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [msg, setMsg] = useState("");

  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setMsg("");
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return "Enter a valid email address";
    }

    return "";
  };

  const loginUser = async (e) => {
    e.preventDefault();

    const { email, password } = form;

    if (!email || !password) {
      setMsg("All fields are required");
      return;
    }

    const emailError = validateEmail(email);
    if (emailError) {
      setMsg(emailError);
      return;
    }

    try {
      const res = await axios.post("http://localhost:8080/api/auth/login", {
        email,
        password,
      });

      const { token, name, email: userEmail } = res.data;

      // store token
      localStorage.setItem("token", token);

      // store user
      localStorage.setItem(
        "user",
        JSON.stringify({
          name,
          email: userEmail,
        }),
      );

      setMsg("");

      const user = res.data;
      localStorage.setItem("userDetails", JSON.stringify(user));
      localStorage.setItem("token", user.token); // ⭐ IMPORTANT

      alert("Login successful");
      navigate("/");
      // window.location.reload();
    } catch (err) {
      if (err.response && err.response.data) {
        const errorData = err.response.data;

        if (typeof errorData === "string") {
          setMsg(errorData);
        } else if (errorData.message) {
          setMsg(errorData.message);
        } else if (errorData.error) {
          setMsg(errorData.error);
        } else {
          setMsg("Login failed");
        }
      } else {
        setMsg("Server error");
      }
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-center mb-6">
          Welcome to Login page
        </h2>

        <form onSubmit={loginUser} className="space-y-4">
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

          {/* fixed message space */}
          <p className="text-red-500  text-sm text-center h-3">{msg}</p>

          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition cursor-pointer"
          >
            Login
          </button>
        </form>

        <p className="text-center text-sm mt-4">
          Don’t have an account?{" "}
          <NavLink to="/signup" className="text-blue-500 font-semibold">
            Signup
          </NavLink>
        </p>
      </div>
    </div>
  );
};

export default Login;
