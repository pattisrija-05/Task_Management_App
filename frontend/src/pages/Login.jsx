import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post("/auth/login", formData);
      login(data.token, data.user);
      toast.success("Logged in successfully");
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="mx-auto mt-16 w-full max-w-md rounded-lg bg-white p-6 shadow dark:bg-slate-800">
      <h1 className="mb-4 text-2xl font-bold dark:text-white">Login</h1>
      <form onSubmit={handleSubmit} className="grid gap-3">
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="rounded border p-2 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          className="rounded border p-2 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          required
        />
        <button className="rounded bg-blue-600 py-2 text-white hover:bg-blue-700">
          Login
        </button>
      </form>
      <p className="mt-4 text-sm dark:text-slate-300">
        No account? <Link to="/register" className="text-blue-500">Register</Link>
      </p>
    </div>
  );
};

export default Login;
