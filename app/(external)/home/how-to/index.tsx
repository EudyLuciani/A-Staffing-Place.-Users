import { GlobeAmericasIcon } from "@heroicons/react/24/solid";
import { CreditCardIcon } from "@heroicons/react/24/solid";
import { ComputerDesktopIcon } from "@heroicons/react/24/outline";
import { ChevronRightIcon } from "@heroicons/react/24/solid";
import React from "react";

export default function HowTo() {
  return (
    <>
      <div className="flex items-center justify-center h-1/5 flex-col mb-10">
        <h1 className="text-2xl blue-text text-center font-extrabold tracking-tight">
          HOW TO USE A STAFFING PLACE TO HIRE YOUR NEXT SALES TOP PERFORMER?
        </h1>
      </div>
      <div className="flex items-center justify-center h-3/5 text-xl">
        <div className="flex flex-col items-center justify-center mb-40 pt-10 pr-5 pl-12">
          <div className="green-text mb-8 mr-10 pl-56">
            <GlobeAmericasIcon className="w-24" />
          </div>
          <div className="pl-24 pr-4 font-medium">
            <h1>
              Go to Talent Marketplace and start filtering based on your
              requirements, watch candidates videos, ask them questions or set
              up an interview directly.
            </h1>
          </div>
        </div>
        <div className="flex items-center h-3/5 px-5">
          <ChevronRightIcon className="blue-text h-20" />
        </div>
        <div className="flex flex-col items-center justify-center mb-40 pt-10 px-5">
          <div className="green-text mb-8 mr-8">
            <ComputerDesktopIcon className="w-24" />
          </div>
          <div className="pl-8 pr-4 font-medium">
            <h1>
              Enter your availability for an interview and read the email you
              are going to receive with further instructions
            </h1>
          </div>
        </div>
        <div className="flex items-center h-3/5 px-5">
          <ChevronRightIcon className="blue-text h-20" />
        </div>
        <div className="flex flex-col items-center justify-center mb-40 pt-10 pl-5 pr-8">
          <div className="green-text mb-8 pl-16 mr-28">
            <CreditCardIcon className="w-24" />
          </div>
          <div className="pr-24 pl-4 font-medium w-full">
            <h1>
              Hire and pay them through A Staffing Place marketplace! With no
              fees, no markups nor hidden costs
            </h1>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center">
        <button className="background-blue w-4/12 h-20 rounded-full text-xl text-gray-100">
          Schedule a consultation
        </button>
      </div>
    </>
  );
}
