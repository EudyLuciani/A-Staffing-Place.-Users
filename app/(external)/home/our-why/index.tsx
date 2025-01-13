import React from "react";

export default function OurWhy() {
  return (
    <div className="flex items-center flex-col pt-48 w-3/5 our-why">
      <h1 className="text-3xl blue-text font-bold tracking-tight mb-32">
        What we do and Why it matters
      </h1>
      <h4 className="text-2xl w-3/5 mb-36 text-justify">
        A Staffing Place was created with the mission of connecting world-class
        talent with opportunities in the U.S. job market by offering dual
        support: helping business owners fill their revenue operations roles
        with top-notch professionals while empowering job seekers to build
        successful remote sales careers.
      </h4>
      <button className="background-blue h-16 rounded-full text-2xl text-gray-100 pb-2 px-6">
        More about ASP
      </button>
    </div>
  );
}
