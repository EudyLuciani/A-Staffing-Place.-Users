import React from "react";
import whyChooseUs from "@/app/static/whyChooseUs";

export default function WhyChooseUs() {
  return (
    <div>
      <h1 className="text-7xl font-bold pt-10 blue-text text-center">
        Why Choose Us
      </h1>
      <ul className="flex flex-row justify-center space-x-20 pt-20 text-xl">
        {whyChooseUs.map((item) => {
          return (
            <li className="font-bold" key={item.title}>
              <span className="pl-0 text-3xl green-text">| {item.title}</span>
              <ul className="font-normal pt-10 pl-5">
                {item.result.map((resp) => {
                  return (
                    <li className="flex pb-10" key={resp.title}>
                      <span className="w-3/5 font-bold">{resp.title}</span>
                      <span className="w-4/5">{resp.description}</span>
                    </li>
                  );
                })}
              </ul>
            </li>
          );
        })}
      </ul>
      <div className="flex justify-center w-full pt-10 pb-14">
        <button className="background-blue h-20 rounded-full text-2xl text-gray-100 pt-2 pb-2 px-8 font-bold capitalize">
          Join Our Community!
        </button>
      </div>
    </div>
  );
}
