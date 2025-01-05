import React from "react";
import TalentMarketplaceShortcut from "./home/talent-marketplace-shortcut";
import HowTo from "./home/how-to";
import JoinOurTalent from "./home/join-our-talent";
import OurWhy from "./home/our-why";
import BlogsNews from "./home/blogs-news";

function Home() {
  return (
    <div className="mx-auto w-full">
      <div className="h-screen home-talent-search">
        <TalentMarketplaceShortcut />
      </div>
      <div className="h-screen background-gray">
        <HowTo />
      </div>
      <div className="h-screen join-our-talent">
        <JoinOurTalent />
      </div>
      <div className="h-screen shadow">
        <OurWhy />
      </div>
      <div className="h-screen blog-news">
        <BlogsNews />
      </div>
    </div>
  );
}

export default Home;
