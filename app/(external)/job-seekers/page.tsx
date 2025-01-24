import React from "react";
import GetStarted from "./get-started";
import Benefits from "./benefits";
import Steps from "./steps";
import FAQ from "./faq";

export default function JobSeekers() {
  return (
    <div className="mx-auto px-4 min-h-screen">
      <GetStarted />
      <Benefits />
      <Steps />
      <FAQ />
    </div>
  );
}
