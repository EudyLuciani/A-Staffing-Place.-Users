import {
  ChevronRightIcon,
  ComputerDesktopIcon,
  CreditCardIcon,
  GlobeAmericasIcon,
} from "@heroicons/react/24/solid";
import React from "react";

export default function BlogsNews() {
  return (
    <div>
      <div className="flex items-center justify-center h-1/5 flex-col mb-24">
        <h1 className="text-5xl blue-text text-center font-extrabold tracking-tight pt-24">
          TAKE A LOOK AT OUR LATEST NEWS
        </h1>
      </div>
      <div className="flex items-center justify-center h-3/5">
        <div className="flex h-3/5 w-2/5 items-center justify-center flex-col mb-40 pt-10">
          <img
            className="w-[350px] h-[250px] bordered-25"
            src="https://images.pexels.com/photos/771742/pexels-photo-771742.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500"
          />
          <h1 className="text-4xl pl-56 pr-10 pt-10">
            How your resumes presentation affect the hiring rate on big
            companies..
            <p className="blue-text pt-10">read more...</p>
          </h1>
        </div>
        <div className="flex h-3/5 w-2/5 items-center justify-center flex-col mb-40 mx-5 pt-10">
          <img
            className="w-[350px] h-[250px] bordered-25"
            src="https://images.pexels.com/photos/771742/pexels-photo-771742.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500"
          />
          <h1 className="text-4xl pl-56 pr-10 pt-10">
            How your resume{"'"}s presentation affect the hiring rate on big
            companies..
            <p className="blue-text pt-10">read more...</p>
          </h1>
        </div>
        <div className="flex h-3/5 w-2/5 items-center justify-center flex-col mb-40">
          <img
            className="w-[350px] h-[250px] bordered-25"
            src="https://images.pexels.com/photos/771742/pexels-photo-771742.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500"
          />
          <h1 className="text-4xl pl-56 pr-10 pt-10">
            How your resume{"'"}s presentation affect the hiring rate on big
            companies..
            <p className="blue-text pt-10">read more...</p>
          </h1>
        </div>
      </div>
    </div>
  );
}
