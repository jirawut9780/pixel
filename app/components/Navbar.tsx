"use client";
import Link from "next/link";
import { useState } from "react";
import { BiBoltCircle } from "react-icons/bi";
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="relative bg-white shadow">
      {/* Navbar */}
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-5">
<Link href="/">
        {/* Logo */}
        <div className="font-extrabold text-xl tracking-widest text-[#135DBF] cursor-pointer flex item-center gap-1">
          <BiBoltCircle className="text-2xl"/>
          ELECTRON
        </div>
</Link>
        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8">
          <li >
            <Link href="/" className="text-lg font-semibold hover:text-[#405C9C] cursor-pointer">
            home
            </Link>
          </li>
          <li >
            <Link href="/" className="text-lg font-semibold hover:text-[#405C9C] cursor-pointer">
            service
            </Link>
          </li>
          <li >
            <Link href="/" className="text-lg font-semibold hover:text-[#405C9C] cursor-pointer">
            product
            </Link>
          </li>
          <li >
            <Link href="/" className="text-lg font-semibold hover:text-[#405C9C] cursor-pointer">
            contact
            </Link>
          </li>
        </ul>

        {/* Desktop Login */}
        <ul className="hidden md:flex gap-3">
          <li >
            <Link href="/register" className="text-lg font-semibold px-3 py-1 cursor-pointer">
            Register
            </Link>
          </li>
          <li>
            <Link href="/login" className="text-lg font-semibold bg-[#135DBF] text-white px-3 py-1 cursor-pointer">
            Sign in
            </Link>
            
          </li>
        </ul>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex flex-col justify-center gap-1.5 cursor-pointer "
        >
          <span
            className={`block h-0.5 w-6 bg-black transition-all duration-300  ${
              isOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-black transition-all duration-300  ${
              isOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-black transition-all duration-300  ${
              isOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      
      </div>

      {/* Mobile Menu */}
       <div
    className={`absolute top-full left-0 w-full bg-white shadow-lg z-50 transition-all duration-500 overflow-hidden ${
      isOpen ? "max-h-96" : "max-h-0"
    }`}
  >
        <hr className=" border-[#D1D4E3] border-1" />
        
        <ul className="flex flex-col items-center gap-4 px-6 pb-4 pt-3 text-lg">
          <li className="font-semibold cursor-pointer">home</li>
          <li className="font-semibold cursor-pointer">service</li>
          <li className="font-semibold cursor-pointer">product</li>
          <li className="font-semibold cursor-pointer">contact</li>

          <hr className="w-full border-[#D1D4E3] border-2" />

          <li className="font-semibold cursor-pointer"><Link href="/register">register</Link></li>

          <li className="bg-[#135DBF] text-white px-4 py-2 rounded cursor-pointer">
            <Link href="/login">sign up</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}