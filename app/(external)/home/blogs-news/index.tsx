import {
  ChevronRightIcon,
  ComputerDesktopIcon,
  CreditCardIcon,
  GlobeAmericasIcon,
} from "@heroicons/react/24/solid";
import React from "react";
import NewsCard from "./news-card";
const data = ["News 1", "News 2", "News 3"];

export default function BlogsNews() {
  return (
    <div>
      <div className="flex items-center justify-center h-1/5 flex-col mb-24">
        <h1 className="text-2xl blue-text text-center font-extrabold tracking-tight pt-24">
          TAKE A LOOK AT OUR LATEST NEWS
        </h1>
      </div>
      <div className="flex items-center justify-center h-3/5">
        {data.map((news) => {
          return <NewsCard key={news} news={news} />;
        })}
      </div>
    </div>
  );
}
