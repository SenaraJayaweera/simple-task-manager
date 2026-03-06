import { useState } from "react";
import { signup } from "../services/auth";
import { Link } from "react-router-dom";

export default function Signup({ onSignup }) {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!form.username) newErrors.username = "Username is required";
    if (!form.email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = "Invalid email format";

    if (!form.password) newErrors.password = "Password is required";
    else if (form.password.length < 8) newErrors.password = "Password must be at least 8 characters";
    else if (!/[A-Z]/.test(form.password)) newErrors.password = "Must contain uppercase";
    else if (!/[a-z]/.test(form.password)) newErrors.password = "Must contain lowercase";
    else if (!/[0-9]/.test(form.password)) newErrors.password = "Must contain number";
    else if (!/[!@#$%^&*]/.test(form.password)) newErrors.password = "Must contain special character";

    if (form.password !== form.confirmPassword) newErrors.confirmPassword = "Passwords do not match";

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
      await signup(form.username, form.email, form.password, form.confirmPassword);
      onSignup();
    } catch (err) {
      alert(err.response?.data?.error || "Signup failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-slate-900 to-black px-6">
      <form
        onSubmit={handleSubmit}
        className="p-6 bg-black border border-green-400 rounded-3xl shadow-[0_0_20px_rgba(34,197,94,0.6)] max-w-lg w-full"
      >
        <h2 className="text-3xl font-extrabold text-green-400 mb-8 text-center">
          Signup
        </h2>

        {/* Username */}
        <div className="mb-6">
          <label className="block text-sm font-bold text-green-300 uppercase tracking-widest mb-2">
            Username
          </label>
          <input
            name="username"
            placeholder="Enter your username"
            value={form.username}
            onChange={handleChange}
            className="w-full bg-black border border-green-400 rounded-2xl px-5 py-3 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-green-400 focus:ring-4 focus:ring-green-500/30"
          />
          {errors.username && <p className="text-red-500 text-sm mt-2">{errors.username}</p>}
        </div>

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
            className="w-full bg-black border border-green-400 rounded-2xl px-5 py-3 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-green-400 focus:ring-4 focus:ring-green-500/30"
          />
          {errors.email && <p className="text-red-500 text-sm mt-2">{errors.email}</p>}
        </div>

        {/* Password */}
        <div className="mb-6">
          <label className="block text-sm font-bold text-green-300 uppercase tracking-widest mb-2">
            Password
          </label>
          <input
            name="password"
            type="password"
            placeholder="Enter a strong password"
            value={form.password}
            onChange={handleChange}
            className="w-full bg-black border border-green-400 rounded-2xl px-5 py-3 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-green-400 focus:ring-4 focus:ring-green-500/30"
          />
          {errors.password && <p className="text-red-500 text-sm mt-2">{errors.password}</p>}
        </div>

        {/* Confirm Password */}
        <div className="mb-8">
          <label className="block text-sm font-bold text-green-300 uppercase tracking-widest mb-2">
            Confirm Password
          </label>
          <input
            name="confirmPassword"
            type="password"
            placeholder="Re-enter your password"
            value={form.confirmPassword}
            onChange={handleChange}
            className="w-full bg-black border border-green-400 rounded-2xl px-5 py-3 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-green-400 focus:ring-4 focus:ring-green-500/30"
          />
          {errors.confirmPassword && <p className="text-red-500 text-sm mt-2">{errors.confirmPassword}</p>}
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full py-3 rounded-2xl bg-gradient-to-r from-green-400 to-emerald-500 hover:from-green-500 hover:to-emerald-600 text-black text-base font-bold shadow-[0_0_15px_rgba(34,197,94,0.7)] transition-all active:scale-95"
        >
          Signup
        </button>

        {/* Navigate to Signin */}
        <p className="text-sm text-slate-400 mt-6 text-center">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-green-400 font-semibold hover:underline hover:text-green-300"
          >
            Sign in
          </Link>
        </p>
      </form>
    </div>
  );
}
