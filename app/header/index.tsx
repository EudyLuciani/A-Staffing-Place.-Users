import Image from "next/image";
import React from "react";

export default function Header() {
  return (
    <header className="container flex justify-between px-4 mb-4 border-b border-b-red-50 h-16">
      <div className="px-1">
        <a href="/home">
          <Image width={200} height={60} alt="Logo" src="/logo.png" />
        </a>
      </div>
      <nav className="flex space-x-4">
        <a href="/home" className="hover:text-gray-300">
          Sign Up
        </a>
        <a href="/about" className="hover:text-gray-300">
          About
        </a>
        <a href="/contact" className="hover:text-gray-300">
          Contact
        </a>
      </nav>
    </header>
  );
}
