import React from "react";

export default function OurWhy() {
  return (
    <div className="flex items-center flex-col pt-40">
      <h1 className="text-3xl blue-text text-center font-extrabold tracking-tight mb-24">
        OUR WHY
      </h1>
      <h4 className="text-2xl w-3/5 font-medium mb-28 text-justify">
        A Staffing Place was created with the mission of connecting world-class
        talent with opportunities in the U.S. job market by offering dual
        support: helping business owners fill their revenue operations roles
        with top-notch professionals while empowering job seekers to build
        successful remote sales careers.
      </h4>
      <div className="flex items-center justify-center w-full">
        <button className="w-1/5 background-blue h-24 rounded-full text-2xl text-gray-100">
          More about ASP
        </button>
      </div>
    </div>
  );
}
