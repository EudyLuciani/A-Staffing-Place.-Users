import React from "react";

export default function NewsCard({ news }: { news: string }) {
  return (
    <div className="flex h-3/5 w-2/5 items-center justify-center flex-col mb-40 pt-10">
      <img
        className="w-[450px] h-[250px] bordered-25"
        src="https://images.pexels.com/photos/771742/pexels-photo-771742.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500"
      />
      <h1 className="text-xl pl-32 pr-32 pt-10">
        How your resumes presentation affect the hiring rate on big companies..{" "}
        {news}
        <p className="blue-text pt-10">read more...</p>
      </h1>
    </div>
  );
}
