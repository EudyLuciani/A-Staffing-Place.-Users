import React from "react";
import Image from "next/image";

export default function NewsCard({ news }: { news: string }) {
  return (
    <div className="flex flex-col px-0 shadow shadow-gray-500 bordered-25 w-3/5">
      <div className="px-0">
        <h1 className="blog-flag background-green text-gray-100 bordered-25">
          For Job Seekers
        </h1>
        <Image
          width={400}
          height={200}
          alt=""
          src="/Blog-new.jpg"
          className="rounded-tl-2xl max-w-3xl pb-5"
        />
      </div>
      <div className="px-5 ">
        <h1 className="text-xl title blue-text pb-2 font-bold">
          3 important questions to ask yourself before changing your sales job.
        </h1>
        <h4 className="article-resume">
          When you are thinking about your next remote sales challenge you have
          to set yourself up for success before even starting visiting any job
          board.
          {news}
        </h4>
        <p className="blue-text py-5">
          <a href="/blog">read more...</a>
        </p>
      </div>
    </div>
  );
}
