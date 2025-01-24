import React from "react";
import Accordion from "../../Accordion";
import accordionData from "@/app/static/faq";

export default function FAQ() {
  return (
    <div className="min-h-screen faq">
      <div className="interlude second-interlude">
        <div className="text-gray-100 text-center pr-36">
          <p className="capitalize text-5xl pt-8 pb-4 font-bold">
            We do not find jobs, we help improve careers!
          </p>
          <p className="text-2xl pb-8 tracking-tight">
            As a vital part of our mission, we empower salespeople to excel{" "}
            <br /> by finding the best market opportunities and setting them up
            for success.
          </p>
          <button className="background-blue px-8 h-20 rounded-full text-2xl text-gray-100 capitalize font-bold">
            join us <span className="green-text">NOW!</span>
          </button>
        </div>
      </div>
      <div className="interlude second-interlude second-interlude-img"></div>
      <div className="top-questions flex flex-col mb-0 pb-0">
        <p className="font-bold pt-7 capitalize blue-text text-7xl mb-4 text-center">
          FAQ
        </p>
        {accordionData.map((question) => {
          return (
            <Accordion
              title={question.title}
              answer={question.answer}
              key={question.title}
            />
          );
        })}
      </div>
    </div>
  );
}
