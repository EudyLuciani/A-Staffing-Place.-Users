import { MagnifyingGlassIcon } from "@heroicons/react/24/solid";
import React from "react";

export default function TalentMarketplaceShortcut() {
  return (
    <>
      <div className="flex items-center justify-center h-3/5 flex-col mb-26">
        <h1 className="text-6xl text-center font-bold pt-48">
          WHERE TALENT AND <br />
          OPPORTUNITY COME TOGETHER
        </h1>
        <h3 className="text-4xl text-center mt-2">
          Top International talent for US businesses
        </h3>
      </div>
      <div className="flex items-center justify-center mt-10">
        <div className="flex bg-gray-300 h-40 w-4/5 items-center justify-center bordered">
          <MagnifyingGlassIcon className="relative left-32 h-12 w-12 blue-text rotate-90" />
          <input
            className="w-3/5 h-24 rounded-full pl-40 text-2xl text-gray-800 mr-32"
            placeholder="skills, experience, software expertise and more"
          />
          <button className="background-blue w-1/5 h-24 rounded-full text-2xl">
            Discover your next hire
          </button>
        </div>
      </div>
    </>
  );
}
