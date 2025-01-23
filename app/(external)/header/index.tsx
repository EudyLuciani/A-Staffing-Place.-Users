"use client";
import { UserCircleIcon } from "@heroicons/react/24/solid";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import navbarItems from "@/app/static/navbar";

export default function Header() {
  const [prevScrollPos, setPrevScrollPos] = useState(0);
  const [visible, setVisible] = useState(true);

  const handleScroll = () => {
    const currentScrollPos = window.scrollY;

    setVisible(prevScrollPos > currentScrollPos || currentScrollPos <= 0);
    setPrevScrollPos(currentScrollPos);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [prevScrollPos, visible, handleScroll]);
  return (
    <header
      className={`fixed w-full bg-gray-100 z-40 left-0 top-0 flex justify-between px-20 h-28 transition-transform duration-300 ease-in-out ${
        visible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="items-center flex px-20">
        <a href="/">
          <Image
            width={350}
            height={180}
            alt="Logo"
            src="/Logotipo_Principal.png"
          />
        </a>
      </div>
      <nav className="flex space-x-12 items-center mt-3 mr-10 ml-10 text-2xl font-medium pr-5 text-gray-700">
        {navbarItems.map((item) => {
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
