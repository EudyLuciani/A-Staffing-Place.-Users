import React from "react";
import Image from "next/image";
import { SocialIcon } from "react-social-icons";

export default function Footer() {
  return (
    <div className="footer h-82 pt-0 flex flex-row">
      <div className="pl-5 pt-2 pr-0">
        <Image width={320} height={320} alt="Logo" src="/Isotipo2.png" />
      </div>
      <div className="">
        <ul className="flex flex-row justify-center space-x-44 text-gray-100 pt-28 text-xl">
          <li className="font-bold">
            | <span className="pl-2">For Empoyers</span>
            <ul className="font-normal pt-5 pl-5">
              <li>point 1</li>
              <li>point 2</li>
              <li>point 3</li>
            </ul>
          </li>
          <li className="font-bold">
            | <span className="pl-2">For ob Seekers</span>
            <ul className="font-normal pt-5 pl-5">
              <li>point 1</li>
              <li>point 2</li>
              <li>point 3</li>
            </ul>
          </li>
          <li className="font-bold">
            | <span className="pl-2">Resources</span>
            <ul className="font-normal pt-5 pl-5">
              <li>point 1</li>
              <li>point 2</li>
              <li>point 3</li>
            </ul>
          </li>
          <li className="font-bold">
            | <span className="pl-2">Company</span>
            <ul className="font-normal pt-5 pl-5">
              <li>point 1</li>
              <li>point 2</li>
              <li>point 3</li>
            </ul>
          </li>
        </ul>
      </div>
      <div className="media-sites pl-2 pt-7">
        <ul className="flex flex-col space-y-2">
          <li>
            <SocialIcon
              className=""
              url="https://www.instagram.com"
              bgColor="#5ec733"
            />
          </li>
          <li>
            <SocialIcon
              className=""
              url="https://www.x.com"
              bgColor="#5ec733"
            />
          </li>
          <li>
            <SocialIcon
              className=""
              url="https://www.linkedin.com"
              bgColor="#5ec733"
            />
          </li>
        </ul>
      </div>
    </div>
  );
}
