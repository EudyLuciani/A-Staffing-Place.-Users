import { GlobeAmericasIcon } from "@heroicons/react/24/solid";
import { CreditCardIcon } from "@heroicons/react/24/solid";
import { ComputerDesktopIcon } from "@heroicons/react/24/outline";
import { ChevronRightIcon } from "@heroicons/react/24/solid";
import React from "react";

export default function HowTo() {
  return (
    <>
      <div className="flex items-center justify-center h-1/5 flex-col mb-10">
        <h1 className="text-3xl blue-text text-center font-extrabold tracking-tight">
          HOW TO USE A STAFFING PLACE TO HIRE YOUR NEXT SALES TOP PERFORMER?
        </h1>
      </div>
      <div className="flex items-center justify-center h-3/5 text-xl">
        <div className="flex h-3/5 w-2/5 items-center justify-center flex-col mb-40 pt-10">
          <GlobeAmericasIcon className="h-40 green-text mb-5 ml-28" />
          <h1 className="pl-56 pr-10 font-medium">
            Go to Talent Marketplace and start filtering based on your
            requirements, watch candidates videos, ask them questions or set up
            an interview directly.
          </h1>
        </div>
        <div className="flex items-center justify-center h-3/5">
          <ChevronRightIcon className="blue-text h-20" />
        </div>
        <div className="flex h-3/5 w-1/5 items-center justify-center flex-col mb-40 mx-5 pt-10">
          <ComputerDesktopIcon className="h-40 green-text mb-5" />
          <h1 className="font-medium">
            Enter your availability for an interview and read the email you are
            going to receive with further instructions
          </h1>
        </div>
        <div className="flex items-center justify-center h-3/5">
          <ChevronRightIcon className="blue-text h-20" />
        </div>
        <div className="flex h-3/5 w-2/5 items-center justify-center flex-col mb-40">
          <CreditCardIcon className="h-40 green-text mb-5 mr-56" />
          <h1 className="font-medium pl-16 pr-48">
            Hire and pay them through A Staffing Place marketplace! With no
            fees, no markups nor hidden costs
          </h1>
        </div>
      </div>
      <div className="flex items-center justify-center">
        <button className="background-blue w-2/12 h-20 rounded-full text-2xl text-gray-100">
          Schedule a consultation
        </button>
      </div>
    </>
  );
}
