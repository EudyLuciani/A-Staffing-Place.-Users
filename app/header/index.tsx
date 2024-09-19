import { UserCircleIcon } from "@heroicons/react/24/solid";
import Image from "next/image";
import React from "react";

export default function Header() {
  return (
    <header className="flex justify-between px-10 h-40">
      <div className="px-20 py-5">
        <a href="/">
          <Image width={400} height={200} alt="Logo" src="/white-logo.png" />
        </a>
      </div>
      <nav className="flex space-x-28 items-center mt-3 mr-10 ml-10">
        <a href="/talent-marketplace" className="text-4xl hover:text-pink-600">
          Talent Marketplace
        </a>
        <a href="/job-seekers" className="text-4xl hover:text-pink-600">
          Job Seekers
        </a>
        <a href="/about-us" className="text-4xl hover:text-pink-600">
          About us
        </a>
        <a href="/blog" className="text-4xl hover:text-pink-600">
          Blog
        </a>
        <a href="/contact-us" className="text-4xl hover:text-pink-600">
          Contact Us
        </a>
        <a href="/login" className="hover:text-pink-600 pr-5">
          <UserCircleIcon className="w-16 h-16 mr-2 green-text" />
        </a>
      </nav>
    </header>
  );
}
