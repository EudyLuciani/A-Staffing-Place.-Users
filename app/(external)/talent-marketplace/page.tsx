import React from "react";
import TalentCard from "./talent-card";
import Filters from "./filters/intex";
const data = ["1 years", "3 years", "6 years"];

export default function TalentMarketplace() {
  return (
    <div className="flex w-full">
      <div className="w-4/12 h-screen shadow shadow-pink-700 pt-14">
        <Filters></Filters>
      </div>
      <div className="w-4/5 ml-20 pt-14">
        {data.map((talent) => {
          return <TalentCard key={talent} talent={talent} />;
        })}
      </div>
    </div>
  );
}
