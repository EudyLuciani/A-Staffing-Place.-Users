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
      <div className="flex items-center justify-center flex-col mb-24">
        <h1 className="text-7xl blue-text text-center font-bold tracking-tight pt-24 capitalize">
          Find the content you need
        </h1>
      </div>
      <div className="flex items-center justify-center px-2">
        {data.map((news) => {
          return <NewsCard key={news} news={news} />;
        })}
      </div>
    </div>
  );
}
