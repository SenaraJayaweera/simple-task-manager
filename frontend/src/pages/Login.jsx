import { useState } from "react";
import { login } from "../services/auth";
import { Link } from "react-router-dom";

export default function Login({ onLogin }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!form.email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = "Invalid email format";

    if (!form.password) newErrors.password = "Password is required";
    else if (form.password.length < 8) newErrors.password = "Password must be at least 8 characters";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      await login(form.email, form.password);
      onLogin();
    } catch (err) {
      alert(err.response?.data?.error || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-slate-900 to-black px-6">
      <form
        onSubmit={handleSubmit}
        className="p-10 bg-black border border-green-400 rounded-3xl shadow-[0_0_20px_rgba(34,197,94,0.6)] max-w-lg w-full"
      >
        <h2 className="text-3xl font-extrabold text-green-400 mb-8 text-center">
          Login
        </h2>

        {/* Email */}
        <div className="mb-6">
          <label className="block text-sm font-bold text-green-300 uppercase tracking-widest mb-2">
            Email
          </label>
          <input
            name="email"
            type="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            className="w-full bg-black border border-green-400 rounded-2xl px-5 py-4 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-green-400 focus:ring-4 focus:ring-green-500/30"
          />
          {errors.email && <p className="text-red-500 text-sm mt-2">{errors.email}</p>}
        </div>

        {/* Password */}
        <div className="mb-8">
          <label className="block text-sm font-bold text-green-300 uppercase tracking-widest mb-2">
            Password
          </label>
          <input
            name="password"
            type="password"
            placeholder="Enter your password"
            value={form.password}
            onChange={handleChange}
            className="w-full bg-black border border-green-400 rounded-2xl px-5 py-4 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-green-400 focus:ring-4 focus:ring-green-500/30"
          />
          {errors.password && <p className="text-red-500 text-sm mt-2">{errors.password}</p>}
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full py-3 rounded-2xl bg-gradient-to-r from-green-400 to-emerald-500 hover:from-green-500 hover:to-emerald-600 text-black text-base font-bold shadow-[0_0_15px_rgba(34,197,94,0.7)] transition-all active:scale-95"
        >
          Login
        </button>

        {/* Navigate to Signup */}
        <p className="text-sm text-slate-400 mt-6 text-center">
          Don’t have an account?{" "}
          <Link
            to="/signup"
            className="text-green-400 font-semibold hover:underline hover:text-green-300"
          >
            Sign up
          </Link>
        </p>
      </form>
    </div>
  );
}
