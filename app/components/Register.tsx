"use client";
import { useState } from "react";
import Link from "next/link";

export default function RegisterForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(form);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F5F7FB] px-6">
      <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-8">
        
        {/* Title */}
        <h1 className="text-2xl font-extrabold text-[#135DBF] tracking-widest text-center mb-6">
          REGISTER
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Name */}
          <input
            type="text"
            name="name"
            placeholder="Userame"
            value={form.name}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-[#135DBF]"
          />

          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-[#135DBF]"
          />

          {/* Password */}
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-[#135DBF]"
          />

          {/* Confirm Password */}
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={form.confirmPassword}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-[#135DBF]"
          />

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-[#135DBF] text-white py-2 rounded font-semibold hover:bg-[#0f4fa3] transition cursor-pointer"
          >
            Create Account
          </button>
        </form>

        {/* Login link */}
        <p className="text-center text-sm mt-4 text-gray-600 cursor-default">
          Already have an account ?{" "}
          <Link href="/login">
          <span className="text-[#135DBF] font-semibold cursor-pointer">
            Login
          </span>
          </Link>
        </p>
      </div>
    </div>
  );
}