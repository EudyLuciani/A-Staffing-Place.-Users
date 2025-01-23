import React from "react";
import Image from "next/image";

export default function OurWhy() {
  return (
    <div className="">
      <h1 className="text-7xl blue-text font-bold pt-20 mb-5 text-center">
        What we do &<span className="green-text"> Why it matters</span>
      </h1>
      <div className="flex flex-col items-center">
        <div className="flex flex-row px-0 py-0 items-center">
          <div className="w-3/5 pl-0">
            <Image width={800} height={800} alt="Logo" src="/iso+flag.png" />
          </div>
          <div className="flex items-center flex-col pt-20 w-3/5 our-why">
            <h4 className="text-2xl mb-32 text-justify">
              A Staffing Place was founded with the mission to connect
              world-class talent with opportunities in the U.S. job market. We
              offer dual support: helping companies fill their sales roles with
              top-tier professionals while empowering our sales community to
              build successful remote careers.
              <br />
              <br />
              Our platform streamlines the recruitment process by creating a
              marketplace where employers can quickly view candidates&apos;
              experience, ask questions, and schedule interviews seamlessly.
            </h4>
          </div>
        </div>
        <button className="background-blue h-20 rounded-full text-2xl text-gray-100 pt-2 pb-2 px-8 font-bold capitalize">
          Learn More About Us!
        </button>
      </div>
    </div>
  );
}
