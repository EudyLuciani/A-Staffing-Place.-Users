import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  MagnifyingGlassIcon,
  CalendarIcon,
  BuildingOffice2Icon,
  ChatBubbleLeftRightIcon,
} from "@heroicons/react/24/solid"; // O tu conjunto de iconos preferido

function Home() {
  return (
    <div className="container mx-auto px-4">
      <h1 className="text-4xl font-bold text-center">
        Slogan: Where Talent and Opportunity Come Together
      </h1>
      <h2 className="text-2xl text-center">
        Top International Talent for US Businesses
      </h2>

      <div className="text-center mt-8">
        <p>
          Start Building Your Dream Team Today! Search our talent pool by
          skills, experience, software expertise and more.
        </p>
        <Link
          href="/talent-marketplace"
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Browse Available Talent Now!
        </Link>
      </div>

      <h3 className="text-xl mt-12">
        How to use A Staffing Place to hire your next sales top performer?
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
        <div className="flex items-center">
          <MagnifyingGlassIcon className="w-8 h-8 mr-2" />
          <p>Search our talent pool and filter by your specific needs.</p>
        </div>
        <div className="flex items-center">
          <CalendarIcon className="w-8 h-8 mr-2" />
          <p>Schedule interviews directly through our platform.</p>
        </div>
        <div className="flex items-center">
          <BuildingOffice2Icon className="w-8 h-8 mr-2" />
          <p>Hire and pay with ease, no hidden fees.</p>
        </div>
      </div>

      <div className="text-center mt-8">
        <p>Need a more personalized approach? Contact our specialists.</p>
        <Link
          href="/contact"
          className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
        >
          Contact Us
        </Link>
      </div>

      <h3 className="text-xl mt-12">Our Why</h3>
      <p>
        A Staffing Place is dedicated to connecting world-class talent with U.S.
        businesses.
      </p>
      <Link href="/about-us" className="text-blue-500 hover:underline">
        Learn more
      </Link>

      <div className="bg-gray-700 p-8 mt-8 rounded-lg">
        <h3 className="text-xl">Did you know?</h3>
        <br />
        <p>
          Companies using remote sales teams experience [inserta dato
          interesante aquí] growth.
        </p>
        <br />
        <p>[Otro dato interesante sobre el uso de talento remoto]</p>
      </div>
    </div>
  );
}

export default Home;
