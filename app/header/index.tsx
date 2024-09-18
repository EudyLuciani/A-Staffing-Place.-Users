import { UsersIcon } from "@heroicons/react/24/solid";
import Image from "next/image";
import React from "react";

export default function Header() {
  return (
    <header className="flex justify-between px-10 h-40">
      <div className="px-20 py-7">
        <a href="/">
          <Image width={400} height={200} alt="Logo" src="/white-logo.png" />
        </a>
      </div>
      <nav className="flex space-x-32 items-center mt-8 mr-32">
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
        <a href="/login" className="hover:text-pink-600 px-5">
          <UsersIcon className="w-14 h-14 mr-2" />
        </a>
      </nav>
    </header>
  );
}
