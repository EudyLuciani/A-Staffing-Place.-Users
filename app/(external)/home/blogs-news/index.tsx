import {
  ChevronRightIcon,
  ComputerDesktopIcon,
  CreditCardIcon,
  GlobeAmericasIcon,
} from "@heroicons/react/24/solid";
import React from "react";
import NewsCard from "./news-card";
const data = ["News 1", "news 2", "news 3"];

export default function BlogsNews() {
  return (
    <div>
      <div className="flex items-center justify-center flex-col mb-24 px-0">
        <h1 className="text-7xl blue-text text-center font-bold tracking-tight pt-24 capitalize">
          Find the content you need
        </h1>
      </div>
      <div className="flex space-x-10 px-0 pb-14">
        {data.map((news) => {
          return <NewsCard key={news} news={news} />;
        })}
      </div>
      <div className="flex flex-col items-center">
        <button className="background-blue h-20 rounded-full text-2xl text-gray-100 pt-2 pb-2 px-8 font-bold capitalize">
          <a href="/blog">
            Dive into More Articles <span className="green-text">HERE!</span>
          </a>
        </button>
      </div>
    </div>
  );
}
