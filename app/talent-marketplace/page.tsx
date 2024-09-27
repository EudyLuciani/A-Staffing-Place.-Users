import React from "react";
import TalentCard from "./talent-card";
import Filters from "./filters/intex";

export default function TalentMarketplace() {
  return (
    <div className="flex w-full">
      <div className="w-2/5 h-screen shadow shadow-pink-700">
        <Filters></Filters>
      </div>
      <div className="w-3/5 ml-32 mt-20">
        <TalentCard />
      </div>
    </div>
  );
}
