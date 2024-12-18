import React from "react";
import Image from "next/image";

export default function JoinOurTalent() {
  return (
    <>
      <div className="flex w-full pt-28 pl-0 pr-5">
        <div className="relative top-16 pl-10 pr-36">
          <Image
            width={500}
            height={400}
            alt="Join our talent"
            src="/join-our-talent-img.png"
            className="bordered-25 max-w-2xl"
          />
        </div>
        <div className="flex items-center flex-col px-0">
          <h1 className="text-2xl blue-text text-center font-extrabold tracking-tight mb-12">
            BE PART OF SOMETHING GREAT!
          </h1>
          <h4 className="text-xl font-medium mb-20 text-justify">
            A Staffing Place was created with the mission of connecting
            world-class talent with opportunities in the U.S. job market by
            offering dual support: helping business owners fill their revenue
            operations roles with top-notch professionals while empowering job
            seekers to build successful remote sales careers.
            <br />
            <br />
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem
            accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
            quae ab illo inventore veritatis et quasi architecto beatae vitae
            dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit
            aspernatur aut odit aut fugit, sed quia consequuntur magni dolores
            eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam.
          </h4>
          <button className="background-blue h-16 rounded-full text-2xl text-gray-100 px-6 pb-2">
            Join our talent pool
          </button>
        </div>
      </div>
    </>
  );
}
