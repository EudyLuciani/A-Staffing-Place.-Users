import { MagnifyingGlassIcon } from "@heroicons/react/24/solid";
import React from "react";

export default function TalentMarketplaceShortcut() {
  return (
    <>
      <div className="flex items-center justify-center h-3/5 flex-col mb-26">
        <h1 className="text-6xl text-center font-bold pt-48">
          Start Building Your Dream Team Today!
        </h1>
        <h3 className="text-5xl text-center mt-4">
          Top International talent for US businesses
        </h3>
      </div>
      <div className="flex items-center justify-center mt-10">
        <div className="flex bg-gray-300 h-36 items-center bordered w-full pl-8 pr-8">
          <MagnifyingGlassIcon className="relative left-14 h-8 w-8 blue-text rotate-90" />
          <input
            className="h-16 rounded-full pl-16 text-2xl text-gray-800 mr-32 w-3/5"
            placeholder="Search our talent pool by skills, industry experience, software expertise and more."
          />
          <button className="background-blue h-16 rounded-full text-2xl px-6">
            Browse Available Talent Now!
          </button>
        </div>
      </div>
      <div className="home-talent-search"></div>
    </>
  );
}
