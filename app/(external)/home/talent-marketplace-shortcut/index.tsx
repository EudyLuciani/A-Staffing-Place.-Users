import { MagnifyingGlassIcon } from "@heroicons/react/24/solid";
import React from "react";

export default function TalentMarketplaceShortcut() {
  return (
    <>
      <div className="flex items-center justify-center h-3/5 flex-col mb-26">
        <h1 className="text-8xl text-center font-bold pt-48">
          WHERE TALENT AND <br />
          OPPORTUNITY COME TOGETHER
        </h1>
        <h3 className="text-5xl text-center">
          Top International talent for US businesses
        </h3>
      </div>
      <div className="flex items-center justify-center">
        <div className="flex bg-gray-300 h-52 w-4/5 items-center justify-center bordered">
          <MagnifyingGlassIcon className="relative left-32 h-16 w-16 blue-text rotate-90" />
          <input
            className="w-3/5 h-32 rounded-full pl-40 text-4xl text-gray-800 mr-32"
            placeholder="skills, experience, software expertise and more"
          />
          <button className="background-blue w-1/5 h-32 rounded-full text-4xl">
            Discover your next hire
          </button>
        </div>
      </div>
    </>
  );
}
