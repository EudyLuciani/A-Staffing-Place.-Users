import React from "react";
import Image from "next/image";
import { ClockIcon } from "@heroicons/react/24/solid";

export default function Steps() {
  return (
    <div className="us-companies-pitch h-screen">
      <div className="text-center pt-3 pb-5">
        <p className="blue-text text-4xl capitalize font-bold pt-2">
          Secure your dream sales job! Here&apos;s how the process works:
        </p>
      </div>
      <div className="flex flex-row">
        <div className="step-card"></div>
        <div className="step-card second"></div>
        <div className="step-card third"></div>
      </div>
      <div className="flex flex-row steps-row">
        <div className="w-2/5 tracking-tight">
          <div className="px-0 flex flex-col items-center recruiting-step">
            <Image
              width={80}
              height={80}
              alt="Join our talent"
              src="/How-it-works-icon-1.png"
              className="max-w-2xl pb-2"
            />
            <p className="text-xl blue-text font-bold px-14 py-5 text-center capitalize">
              Join our sales community
              <span className="green-text"> — for FREE</span>
            </p>
            <p className="text-xl px-14">
              Create a profile highlighting your experience and upload a video
              introduction to get access to our platform.
            </p>
          </div>
          <p className="font-bold text-gray-400 text-xl text-center">1</p>
        </div>
        <div className="w-2/5 tracking-tight pb-0 mb-0">
          <div className="px-0 flex flex-col items-center recruiting-step">
            <ClockIcon
              width={80}
              height={80}
              className="green-text"
            ></ClockIcon>
            <p className="text-xl blue-text font-bold px-14 py-5 text-center capitalize">
              Get your profile approved
            </p>
            <p className="text-xl px-14 pb-8">
              Our team will review your profile and video within a few days. If
              there are any issues, we&apos;ll reach out to guide you through
              making the necessary updates.
            </p>
          </div>
          <p className="font-bold text-gray-400 text-xl text-center">2</p>
        </div>
        <div className="w-2/5 tracking-tight pb-0 mb-0">
          <div className="px-0 flex flex-col items-center recruiting-step">
            <Image
              width={80}
              height={80}
              alt="Join our talent"
              src="/How-it-works-icon-3.png"
              className="max-w-2xl pb-2"
            />
            <p className="text-xl blue-text font-bold px-14 py-5 text-center capitalize">
              Go live — your profile is active
            </p>
            <p className="text-xl px-14 pb-8">
              Once approved, your profile becomes visible to hiring managers.
              They can reach out with questions and ask to schedule interviews
              directly.
            </p>
          </div>
          <p className="font-bold text-gray-400 text-xl text-center">3</p>
        </div>
      </div>
      <div className="flex flex-row bg-second-row">
        <div className="step-card"></div>
        <div className="step-card second"></div>
        <div className="step-card third"></div>
      </div>
      <div className="flex flex-row steps-row second-row">
        <div className="w-2/5 tracking-tight">
          <div className="px-0 flex flex-col items-center recruiting-step">
            <Image
              width={80}
              height={80}
              alt="Join our talent"
              src="/How-it-works-icon-4.png"
              className="bordered-25 max-w-2xl"
            />
            <p className="text-xl blue-text font-bold px-14 py-5 text-center capitalize">
              Ace your job interviews
            </p>
            <p className="text-xl px-14 pb-8">
              When selected for an interview, our specialists will help you
              schedule a convenient time and provide tips to ensure you&apos;re
              prepared to impress.
            </p>
          </div>
          <p className="font-bold text-gray-400 text-xl text-center">4</p>
        </div>
        <div className="w-2/5 tracking-tight">
          <div className="px-0 flex flex-col items-center recruiting-step">
            <Image
              width={80}
              height={80}
              alt="Join our talent"
              src="/How-it-works-icon-5.png"
              className="bordered-25 max-w-2xl"
            />
            <p className="text-xl blue-text font-bold px-14 py-5 text-center capitalize">
              Receive a job offer
            </p>
            <p className="text-xl px-14 pb-8">
              If you&apos;re offered a role, our team will notify you and guide
              you through the next steps.
            </p>
          </div>
          <p className="font-bold text-gray-400 text-xl text-center">5</p>
        </div>
        <div className="w-2/5 tracking-tight pb-12">
          <div className="px-0 flex flex-col items-center recruiting-step">
            <Image
              width={80}
              height={80}
              alt="Join our talent"
              src="/How-it-works-icon-6.png"
              className="bordered-25 max-w-2xl"
            />
            <p className="text-xl blue-text font-bold px-14 py-5 text-center capitalize">
              Smooth onboarding to your new role
            </p>
            <p className="text-xl px-14 pb-8">
              After signing your offer, we&apos;ll walk you through the
              onboarding process, providing all the tools and resources you need
              for a successful first day.
            </p>
          </div>
          <p className="font-bold text-gray-400 text-xl text-center">6</p>
        </div>
      </div>
    </div>
  );
}
