import React from "react";

export default function NewsCard({ news }: { news: string }) {
  return (
    <div className="flex items-center justify-center flex-col mb-40 px-10 pt-10 w-2/5">
      <img
        className="w-[280px] h-[200px] bordered-25"
        src="https://images.pexels.com/photos/771742/pexels-photo-771742.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500"
      />
      <h1 className="text-xl pl-20 pr-12 pt-12">
        How your resumes presentation affect the hiring rate on big companies..{" "}
        {news}
        <p className="blue-text pt-10">read more...</p>
      </h1>
    </div>
  );
}
