import React from "react";
import Image from "next/image";

export default function JoinOurTalent() {
  return (
    <>
      <div className="flex w-full pt-40 px-36">
        <div className="relative left-10 ">
          <Image
            width={700}
            height={400}
            alt="Join our talent"
            src="/join-our-talent-img.png"
            className="bordered-25 max-w-3xl"
          />
        </div>
        <div className="flex items-center flex-col">
          <h1 className="text-5xl blue-text text-center font-extrabold tracking-tight mb-24">
            BE PART OF SOMETHING GREAT!
          </h1>
          <h4 className="text-4xl w-3/5 font-medium mb-24 text-justify">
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
          <div className="flex items-center justify-center pb-32 w-full">
            <button className="w-2/5 background-blue h-32 rounded-full text-4xl text-gray-100">
              Join our talent pool
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
