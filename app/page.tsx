import React from "react";
import HowTo from "./home/how-to/page";
import TalentMarketplaceShortcut from "./home/talent-marketplace-shortcut/page";
import JoinOurTalent from "./home/join-our-talent/page";
import OurWhy from "./home/our-why/page";

function Home() {
  return (
    <div className="mx-auto w-full">
      <div className="h-screen shadow shadow-pink-700">
        <TalentMarketplaceShortcut />
      </div>
      <div className="h-screen shadow shadow-pink-700">
        <HowTo />
      </div>
      <div className="h-screen shadow shadow-pink-700">
        <JoinOurTalent />
      </div>
      <div className="h-screen shadow shadow-pink-700">
        <OurWhy />
      </div>
    </div>
  );
}

export default Home;
