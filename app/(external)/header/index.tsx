import { UserCircleIcon } from "@heroicons/react/24/solid";
import Image from "next/image";
import React from "react";
const menu_items = [
  { url: "/talent-marketplace", name: "Talent Marketplace" },
  { url: "/job-seekers", name: "Job Seekers" },
  { url: "/about-us", name: "About Us" },
  { url: "/blog", name: "Blog" },
  { url: "/contact-us", name: "Contact Us" },
];

export default function Header() {
  return (
    <header className="flex justify-between px-2 h-28">
      <div className="items-center flex px-20">
        <a href="/">
          <Image
            width={320}
            height={200}
            alt="Logo"
            src="/Logotipo_Principal.png"
          />
        </a>
      </div>
      <nav className="flex space-x-12 items-center mt-3 mr-10 ml-10 text-2xl font-medium pr-5 text-gray-700">
        {menu_items.map((item) => {
          return (
            <a href={item.url} className="menu-item" key={item.name}>
              {item.name}
            </a>
          );
        })}
        <a href="/login" className="pr-5">
          <UserCircleIcon className="w-12 h-12 mr-2 green-text" />
        </a>
      </nav>
    </header>
  );
}
