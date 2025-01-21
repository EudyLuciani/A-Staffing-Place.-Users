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
      <div className="flex items-center text-2xl bg-gray-300 bordered mb-16 text-center shadow shadow-gray-500">
        <div className="flex flex-col justify-center items-center mb-8 pt-3 px-0 auto-cols-auto">
          <div className="green-text mb-2">
            <MagnifyingGlassCircleIcon className="w-24" />
          </div>
          <div className="px-0">
            <h1 className="blue-text pb-2 text-3xl font-bold">Step #1</h1>
            <h1 className="blue-text pb-4 font-bold">
              <a href="/talent-marketplace" className="blue-text">
                Explore the Talent Marketplace
              </a>
            </h1>
            <p className="text-justify">
              Search and filter candidates based on your specific criteria.
              Review their profiles, watch video introductions, and ask
              questions if you want to know something specific about their
              background.
            </p>
          </div>
        </div>
        <div className="flex items-center h-3/5 px-2">
          <ChevronRightIcon className="blue-text h-20" />
        </div>
        <div className="flex flex-col justify-center items-center mb-8 pt-3 px-0 auto-cols-auto">
          <div className="green-text mb-2">
            <ComputerDesktopIcon className="w-24 h-24" />
          </div>
          <div className="px-0">
            <h1 className="blue-text pb-2 text-3xl font-bold">Step #2</h1>
            <h1 className="blue-text pb-4 font-bold">
              Choose and Schedule Interviews
            </h1>
            <p className="text-justify">
              Select the candidate(s) you&apos;d like to interview. Set your
              availability, and our team will guide you through the process to
              ensure a smooth and seamless interview experience.
            </p>
          </div>
        </div>
        <div className="flex items-center h-3/5 px-2">
          <ChevronRightIcon className="blue-text h-20" />
        </div>
        <div className="flex flex-col justify-center items-center mb-8 pt-3 px-0 auto-cols-auto">
          <div className="green-text mb-0">
            <CreditCardIcon className="w-28" />
          </div>
          <div className="px-0">
            <h1 className="blue-text pb-2 text-3xl font-bold">Step #3</h1>
            <h1 className="blue-text pb-4 font-bold">
              Hire and Pay Through Us
            </h1>
            <p className="text-justify">
              Extend an offer to your chosen candidate, and securely process
              payment through A Staffing Place. You&apos;ll have support
              throughout the entire process to ensure everything goes smoothly.
            </p>
          </div>
        </div>
      </div>
      <div className="flex flex-row space-x-32 mb-16 text-xl font-bold text-gray-700 capitalize">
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
          <h1>We work in your same time zone</h1>
        </div>
        <div className="flex flex-row space-x-0 px-0 mx-0">
          <div className="px-0 pr-4">
            <CheckCircleIcon className="w-14 green-text mx-0 px-0" />
          </div>
          <h1>Pre-vetted Sales Candidates</h1>
        </div>
      </div>
      <div className="flex items-center justify-center">
        <button className="background-blue px-8 h-20 rounded-full text-2xl text-gray-100 capitalize font-bold">
          let&apos;s book a call!
        </button>
      </div>
    </>
  );
}
