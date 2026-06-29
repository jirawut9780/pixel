"use client"
import { useState } from "react";

export default function Forgot(){

    const[form,setForm] = useState({email:""});

    const handleChange = (e:React.ChangeEvent<HTMLInputElement>) =>{
        setForm({
            ...form,[e.target.name]:e.target.value,});
    }

    const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    console.log(form);
    // TODO: เรียก API forgot
  };

    return (
    <div className="min-h-screen flex items-center justify-center bg-[#F5F7FB] px-6">
      <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-8">

        <h1 className="text-2xl font-extrabold text-[#135DBF] text-center mb-8 tracking-widest">
          FORGOT PASSWORD
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="w-full border rounded-lg p-3 outline-none focus:border-[#135DBF]"
          />

          <button
            type="submit"
            className="w-full bg-[#135DBF] text-white py-3 rounded-lg hover:bg-blue-700 transition cursor-pointer"
          >
            Send Code
          </button>

        </form>

      </div>
    </div>
  );



}