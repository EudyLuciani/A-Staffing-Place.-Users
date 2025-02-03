import { CheckCircleIcon } from "@heroicons/react/24/outline";
import React from "react";
import values from "@/app/static/ourValues";

export default function OurFuture() {
  return (
    <div>
      <h1 className="text-7xl font-bold pt-28 blue-text text-center">
        Our Future
      </h1>
      <div className="pt-28">
        <h4 className="text-2xl mb-40 text-justify">
          We envision being the go-to when it comes to hiring top remote
          salespeople from abroad, leaving our footprint in millions of closed
          deals thanks to putting together great candidates with great
          companies.
        </h4>
      </div>
      <h1 className="text-7xl font-bold blue-text text-center">Our Values</h1>
      <div className="flex space-x-32 pl-0 my-28 text-xl font-bold text-gray-700 capitalize">
        {values.map((item) => {
          return (
            <div className="flex flex-row space-x-0 px-0 mx-0">
              <div className="px-0 pr-4">
                <CheckCircleIcon
                  key={item.name}
                  className="w-14 green-text mx-0 px-0"
                />
              </div>
              <h1 className="pt-3">{item.name}</h1>
            </div>
          );
        })}
      </div>
    </div>
  );
}
