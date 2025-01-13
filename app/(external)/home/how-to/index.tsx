import { GlobeAmericasIcon } from "@heroicons/react/24/solid";
import { CreditCardIcon } from "@heroicons/react/24/outline";
import { MagnifyingGlassCircleIcon } from "@heroicons/react/24/outline";
import { ComputerDesktopIcon } from "@heroicons/react/24/outline";
import { ChevronRightIcon } from "@heroicons/react/24/solid";
import React from "react";

export default function HowTo() {
  return (
    <>
      <div className="flex items-center justify-center h-1/5 flex-col mb-20 pt-5">
        <h1 className="text-7xl blue-text text-center font-bold">
          How to use A Staffing Place for hiring?
        </h1>
      </div>
      <div className="flex items-center h-2/5 text-2xl bg-gray-300 bordered mb-36 text-center">
        <div className="flex flex-col items-center justify-center mb-5 pt-2 pl-0">
          <div className="green-text mb-8 mr-16 globe-icon">
            <MagnifyingGlassCircleIcon className="w-24" />
          </div>
          <div className="pl-10 pr-4">
            <h1>
              Go to{" "}
              <a href="/talent-marketplace" className="blue-text">
                Talent Marketplace
              </a>{" "}
              and start filtering based on your requirements, watch candidates
              videos, ask them questions or set up an interview directly.
            </h1>
          </div>
        </div>
        <div className="flex items-center h-3/5 px-2">
          <ChevronRightIcon className="blue-text h-20" />
        </div>
        <div className="flex flex-col items-center justify-center mb-5 pt-2 px-5">
          <div className="green-text mb-8 ml-3">
            <ComputerDesktopIcon className="w-24" />
          </div>
          <div className="pl-8 pr-4">
            <h1>
              Enter your availability for an interview and read the email you
              are going to receive with further instructions.
            </h1>
          </div>
        </div>
        <div className="flex items-center h-3/5 px-5">
          <ChevronRightIcon className="blue-text h-20" />
        </div>
        <div className="flex flex-col items-center justify-center mb-5 pt-2 px-5">
          <div className="green-text mb-9 pl-20 mr-8">
            <CreditCardIcon className="w-24" />
          </div>
          <div className="pr-10 pl-4 w-full">
            <h1>
              Hire and pay them through A Staffing Place marketplace! With no
              fees, no markups nor hidden costs.
            </h1>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center">
        <button className="background-blue w-3/12 h-20 rounded-full text-2xl text-gray-100">
          Schedule a consultation
        </button>
      </div>
    </>
  );
}
