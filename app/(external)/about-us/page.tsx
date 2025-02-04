import React from "react";
import AboutOurWhy from "./about-our-why";
import OurFuture from "./our-future";
import WhyChooseUs from "./why-choose-us";

export default function AboutUs() {
  return (
    <div className="mx-0 w-full">
      <div className="h-screen">
        <AboutOurWhy />
      </div>
      <div className="h-screen">
        <OurFuture />
      </div>
      <div className="min-h-screen">
        <WhyChooseUs />
      </div>
    </div>
  );
}
