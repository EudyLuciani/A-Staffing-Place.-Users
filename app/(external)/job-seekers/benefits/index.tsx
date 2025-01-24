import React from "react";
import Image from "next/image";

export default function Benefits() {
  return (
    <div className="h-screen pl-0">
      <div className="remote-working-benefits text-center pb-14">
        <p className="font-bold pt-7 capitalize blue-text text-7xl mb-16">
          Benefits of working remotely
        </p>
        <div className="flex flex-row">
          <div className="w-2/5 flex flex-col items-center">
            <Image
              width={290}
              height={290}
              alt="Join our talent"
              src="/Benefits-icon-1.png"
              className="bordered-25 max-w-2xl mb-4"
            />
            <p className="text-3xl">Work from anywhere</p>
          </div>
          <div className="w-2/5 flex flex-col items-center">
            <Image
              width={290}
              height={290}
              alt="Join our talent"
              src="/Benefits-icon-2.png"
              className="bordered-25 max-w-2xl mb-4"
            />
            <p className="text-3xl">Great compensation</p>
          </div>
          <div className="w-2/5 flex flex-col items-center">
            <Image
              width={370}
              height={290}
              alt="Join our talent"
              src="/US-map.png"
              className="bordered-25 max-w-2xl mb-4"
            />
            <p className="text-3xl">Top US companies</p>
          </div>
        </div>
      </div>
      <div className="interlude first-interlude flex items-center justify-center">
        <div className="text-gray-100 text-center pr-36">
          <p className="capitalize text-5xl pb-0 font-bold px-16">
            US Companies use Our Marketplace to interview and hire
          </p>
          <p className="capitalize text-5xl pt-4 pb-4 font-bold px-16">
            top-of-the-line candidates from everywhere
          </p>
        </div>
      </div>
      <div className="interlude first-interlude mb-0 pb-0 first-interlude-img"></div>
    </div>
  );
}
