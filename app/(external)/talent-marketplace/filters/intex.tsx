import React from "react";

export default function Filters() {
  return (
    <div className="sticky top-20 items-center justify-center flex w-10/12 left-10 h-2/6 bg-pink-700">
      <div className="flex flex-col">
        <h1>Search</h1>
        <input className="pl-2" placeholder="Search People..." />
        <h1>Filters</h1>

        <div></div>
      </div>
    </div>
  );
}
