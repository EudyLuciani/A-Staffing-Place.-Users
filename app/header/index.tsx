import { UsersIcon } from "@heroicons/react/24/solid";
import Image from "next/image";
import React from "react";

export default function Header() {
  return (
    <header className="flex justify-between px-10 h-20">
      <div className="px-1">
        <a href="/">
          <Image width={200} height={60} alt="Logo" src="/logo.png" />
        </a>
      </div>
      <nav className="flex space-x-4 items-center mb-5">
        <a href="/talent-marketplace" className="hover:text-gray-300">
          Talent Marketplace
        </a>
        <a href="/job-seekers" className="hover:text-gray-300">
          Job Seekers
        </a>
        <a href="/about-us" className="hover:text-gray-300">
          About us
        </a>
        <a href="/blog" className="hover:text-gray-300">
          Blog
        </a>
        <a href="/log-in" className="hover:text-gray-300 px-5">
          <UsersIcon className="w-8 h-8 mr-2" />
          Log-In
        </a>
      </nav>
    </header>
  );
}
