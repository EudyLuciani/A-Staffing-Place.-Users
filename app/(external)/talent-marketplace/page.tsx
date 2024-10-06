import React from "react";
import TalentCard from "./talent-card";
import Filters from "./filters/intex";
const data = ["1 years", "3 years", "6 years"];

export default function TalentMarketplace() {
  return (
    <div className="flex w-full">
      <div className="w-2/5 h-screen shadow shadow-pink-700 pt-14">
        <Filters></Filters>
      </div>
      <div className="w-3/5 ml-32 pt-14">
        {data.map((talent) => {
          return <TalentCard key={talent} talent={talent} />;
        })}
      </div>
    </div>
  );
}
