import React from "react";
import Image from "next/image";

export default function OurWhy() {
  return (
    <div>
      <h1 className="text-7xl blue-text font-bold pt-20 mb-2 text-center">
        What we do and <span className="green-text">Why it matters</span>
      </h1>
      <div className="flex flex-row px-0 py-0 items-center">
        <div className="w-3/5 pl-0">
          <Image width={800} height={800} alt="Logo" src="/Isotipo.png" />
        </div>
        <div className="flex items-center flex-col pt-20 w-3/5 our-why">
          <h4 className="text-2xl mb-20 text-justify">
            A Staffing Place was created with the mission of connecting
            world-class talent with opportunities in the U.S. job market by
            offering dual support: helping business owners fill their revenue
            operations roles with top-notch professionals while empowering job
            seekers to build successful remote sales careers. <br />
            <br />
            We streamline the recruitment process by creating a marketplace that
            allows employers to see candidates&apos; experiences quickly, ask
            them questions, and set up interviews right away.
          </h4>
          <button className="background-blue h-16 rounded-full text-2xl text-gray-100 pb-2 px-16">
            More about ASP
          </button>
        </div>
      </div>
    </div>
  );
}
