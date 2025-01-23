"use client";
import React, { useState } from "react";

const Accordion: React.FC<{ title: string; answer: string }> = ({
  title,
  answer,
}) => {
  const [accordionOpen, setAccordionOpen] = useState(false);
  return (
    <div className="py-2">
      <button
        onClick={() => setAccordionOpen(!accordionOpen)}
        className="flex justify-between w-full bg-gray-300 h-16 items-center px-8 blue-text capitalize text-2xl font-bold"
      >
        <span>{title}</span>
        {accordionOpen ? (
          <span className="green-text">-</span>
        ) : (
          <span className="green-text">+</span>
        )}
      </button>
      <div
        className={`grid overflow-hidden transition-all duration-300 ease-in-out shadow shadow-gray-400 px-0 py-4 text-xl ${
          accordionOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">{answer}</div>
      </div>
    </div>
  );
};
export default Accordion;
