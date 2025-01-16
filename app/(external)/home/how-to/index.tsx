import { GlobeAmericasIcon } from "@heroicons/react/24/solid";
import { CreditCardIcon } from "@heroicons/react/24/outline";
import { MagnifyingGlassCircleIcon } from "@heroicons/react/24/outline";
import { ComputerDesktopIcon } from "@heroicons/react/24/outline";
import { ChevronRightIcon } from "@heroicons/react/24/solid";
import { CheckCircleIcon } from "@heroicons/react/24/outline";
import React from "react";

export default function HowTo() {
  return (
    <>
      <div className="flex items-center justify-center h-1/5 flex-col mb-10 pt-5">
        <h1 className="text-7xl blue-text text-center font-bold">
          How to use A Staffing Place for hiring?
        </h1>
      </div>
      <div className="flex items-center h-2/5 text-2xl bg-gray-300 bordered mb-16 text-center shadow shadow-gray-500">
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
      <div className="flex flex-row space-x-32 mb-16 text-xl font-bold text-gray-700 capitalize">
        <div className="flex flex-row space-x-0 px-0 mx-0">
          <div className="px-0 pr-4">
            <CheckCircleIcon className="w-14 green-text mx-0 px-0" />
          </div>
          <h1>We work in your same time zone</h1>
        </div>
        <div className="flex flex-row space-x-0 px-0 mx-0">
          <div className="px-0 pr-4">
            <CheckCircleIcon className="w-14 green-text mx-0 px-0" />
          </div>
          <h1>No Fees or Hidden Costs</h1>
        </div>
        <div className="flex flex-row space-x-0 px-0 mx-0">
          <div className="px-0 pr-4">
            <CheckCircleIcon className="w-14 green-text mx-0 px-0" />
          </div>
          <h1>100% flexible contract</h1>
        </div>
        <div className="flex flex-row space-x-0 px-0 mx-0">
          <div className="px-0 pr-4">
            <CheckCircleIcon className="w-14 green-text mx-0 px-0" />
          </div>
          <h1>Comprehensive Support</h1>
        </div>
      </div>
      <div className="flex items-center justify-center">
        <button className="background-blue w-3/12 h-20 rounded-full text-2xl text-gray-100 capitalize">
          let&apos;s book a call!
        </button>
      </div>
    </>
  );
}
