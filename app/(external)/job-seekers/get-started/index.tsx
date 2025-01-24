import React from "react";

export default function GetStarted() {
  return (
    <div className="get-started mb-12 h-screen pl-0">
      <div className="interlude people"></div>
      <div className="text-center">
        <div className="font-bold pt-4 capitalize blue-text text-7xl">
          <p>
            Sales Remote jobs paying <br />
          </p>
          <p className="pt-3">
            <span className="green-text">USD1,000-3,000 </span>base +
            Commissions
          </p>
        </div>
        <div className="pt-10">
          <p className="text-2xl font-bold tracking-tight mb-10">
            Join for free to our community and we&apos;ll promote your profile
            to US companies
          </p>
          <button className="background-blue px-8 h-20 rounded-full text-2xl text-gray-100 capitalize font-bold">
            Get started today!
          </button>
        </div>
      </div>
    </div>
  );
}
