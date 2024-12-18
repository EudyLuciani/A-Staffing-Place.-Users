import { UserCircleIcon } from "@heroicons/react/24/solid";
import Image from "next/image";
import React from "react";

export default function Header() {
  return (
    <header className="flex justify-between px-10 h-28">
      <div className="items-center flex px-20">
        <a href="/">
          <Image width={300} height={200} alt="Logo" src="/white-logo.png" />
        </a>
      </div>
      <nav className="flex space-x-12 items-center mt-3 mr-10 ml-10 text-xl font-medium pr-5 text-gray-700">
        <a href="/talent-marketplace" className="hover:text-pink-600">
          Talent Marketplace
        </a>
        <a href="/job-seekers" className="hover:text-pink-600">
          Job Seekers
        </a>
        <a href="/about-us" className="hover:text-pink-600">
          About us
        </a>
        <a href="/blog" className="hover:text-pink-600">
          Blog
        </a>
        <a href="/contact-us" className="hover:text-pink-600">
          Contact Us
        </a>
        <a href="/login" className="hover:text-pink-600 pr-5">
          <UserCircleIcon className="w-12 h-12 mr-2 green-text" />
        </a>
      </nav>
    </header>
  );
}
