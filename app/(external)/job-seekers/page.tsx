import React from "react";
import Image from "next/image";

export default function JobSeekers() {
  return (
    <div className="mx-auto px-4 min-h-screen">
      <div className="get-started mb-12">
        <div className="interlude people"></div>
        <div className="text-center">
          <div className="font-bold pt-7 uppercase blue-text text-5xl">
            <p>
              Sales Remote jobs paying <br />
            </p>
            <p className="pt-3">
              <span className="green-text">USD1,000-3,000 </span>base +
              Commissions
            </p>
          </div>
          <div className="pt-10">
            <p className="text-2xl font-bold tracking-tight mb-12">
              Join for free to our community and we&apos;ll promote your profile
              to US companies looking for remote staff
            </p>
            <button className="background-blue h-16 rounded-full text-2xl px-20 pb-2 text-gray-100">
              Get started today!
            </button>
          </div>
        </div>
      </div>
      <div className="remote-working-benefits text-center pb-14 bg-gray-300">
        <p className="font-bold pt-7 uppercase blue-text text-2xl mb-16">
          Benefits of working remotely
        </p>
        <div className="flex flex-row">
          <div className="w-2/5 flex flex-col items-center">
            <Image
              width={170}
              height={170}
              alt="Join our talent"
              src="/Benefits-icon-1.png"
              className="bordered-25 max-w-2xl mb-4"
            />
            <p className="text-2xl">Work from anywhere</p>
          </div>
          <div className="w-2/5 flex flex-col items-center">
            <Image
              width={170}
              height={170}
              alt="Join our talent"
              src="/Benefits-icon-2.png"
              className="bordered-25 max-w-2xl mb-4"
            />
            <p className="text-2xl">Great compensation</p>
          </div>
          <div className="w-2/5 flex flex-col items-center">
            <Image
              width={170}
              height={170}
              alt="Join our talent"
              src="/Benefits-icon-1.png"
              className="bordered-25 max-w-2xl mb-4"
            />
            <p className="text-2xl">Top US companies</p>
          </div>
        </div>
      </div>
      <div className="interlude first-interlude mb-5"></div>
      <div className="us-companies-pitch">
        <div className="text-center pt-3 pb-5">
          <p className="text-2xl tracking-tight pb-3">
            US Companies use ASP Marketplace to review, interview and hire top
            of the line candidates from everywhere.
          </p>
          <p className="blue-text text-2xl uppercase font-bold">
            Land your dream sales job with us! Here&apos;s how it works:
          </p>
        </div>
        <div className="flex flex-row">
          <div className="step-card"></div>
          <div className="step-card second"></div>
          <div className="step-card third"></div>
        </div>
        <div className="flex flex-row steps-row">
          <div className="w-2/5 tracking-tight">
            <div className="px-0 flex flex-col items-center recruiting-step">
              <Image
                width={80}
                height={80}
                alt="Join our talent"
                src="/How-it-works-icon-1.png"
                className="max-w-2xl pb-2"
              />
              <p className="text-xl blue-text font-bold px-14 py-5">
                Join our free community for top salespeople.
              </p>
              <p className="text-xl px-14">
                Create a profile with your experience and upload a video to get
                access to our resources.
              </p>
            </div>
            <p className="font-bold text-gray-400 text-xl text-center">1</p>
          </div>
          <div className="w-2/5 tracking-tight pb-0 mb-0">
            <div className="px-0 flex flex-col items-center recruiting-step">
              <Image
                width={80}
                height={80}
                alt="Join our talent"
                src="/How-it-works-icon-1.png"
                className="max-w-2xl pb-2"
              />
              <p className="text-xl blue-text font-bold px-14 py-5">
                Your profile is currently pending marketplace approval.
              </p>
              <p className="text-xl px-14 pb-8">
                This process usually takes a few days. If any issues are found
                with your profile or video, you&apos;ll be contacted to make the
                necessary changes.
              </p>
            </div>
            <p className="font-bold text-gray-400 text-xl text-center">2</p>
          </div>
          <div className="w-2/5 tracking-tight pb-0 mb-0">
            <div className="px-0 flex flex-col items-center recruiting-step">
              <Image
                width={80}
                height={80}
                alt="Join our talent"
                src="/How-it-works-icon-3.png"
                className="max-w-2xl pb-2"
              />
              <p className="text-xl blue-text font-bold px-14 py-5">
                Your profile will be visible to hiring managers soon.
              </p>
              <p className="text-xl px-14 pb-8">
                You will be notified when they can start contacting you for
                interviews.
              </p>
            </div>
            <p className="font-bold text-gray-400 text-xl text-center">3</p>
          </div>
        </div>
        <div className="flex flex-row bg-second-row">
          <div className="step-card"></div>
          <div className="step-card second"></div>
          <div className="step-card third"></div>
        </div>
        <div className="flex flex-row steps-row second-row">
          <div className="w-2/5 tracking-tight">
            <div className="px-0 flex flex-col items-center recruiting-step">
              <Image
                width={80}
                height={80}
                alt="Join our talent"
                src="/How-it-works-icon-4.png"
                className="bordered-25 max-w-2xl"
              />
              <p className="text-xl blue-text font-bold px-14 py-5">
                Job interviews.
              </p>
              <p className="text-xl px-14 pb-8">
                Once selected for an interview, a specialist will schedule a
                convenient time and provide necessary information to prepare.
              </p>
            </div>
            <p className="font-bold text-gray-400 text-xl text-center">4</p>
          </div>
          <div className="w-2/5 tracking-tight">
            <div className="px-0 flex flex-col items-center recruiting-step">
              <Image
                width={80}
                height={80}
                alt="Join our talent"
                src="/How-it-works-icon-5.png"
                className="bordered-25 max-w-2xl"
              />
              <p className="text-xl blue-text font-bold px-14 py-5">
                Job Offers.
              </p>
              <p className="text-xl px-14 pb-8">
                If the company wants to extend an offer you will be notified
                from one of our Specialists to take further actions.
              </p>
            </div>
            <p className="font-bold text-gray-400 text-xl text-center">5</p>
          </div>
          <div className="w-2/5 tracking-tight pb-12">
            <div className="px-0 flex flex-col items-center recruiting-step">
              <Image
                width={80}
                height={80}
                alt="Join our talent"
                src="/How-it-works-icon-6.png"
                className="bordered-25 max-w-2xl"
              />
              <p className="text-xl blue-text font-bold px-14 py-5">
                Job Onboarding.
              </p>
              <p className="text-xl px-14 pb-8">
                After having the offer signed we will be guiding you on the
                onboarding process to provide you all tools necessary to
                &quot;show up&quot; the very first day at your new sales role.
              </p>
            </div>
            <p className="font-bold text-gray-400 text-xl text-center">6</p>
          </div>
        </div>
      </div>
      <div className="interlude second-interlude second-interlude-img"></div>
      <div className="interlude second-interlude">
        <div className=" text-gray-100 text-center pr-36">
          <p className="uppercase text-4xl pt-10 pb-4 font-bold">
            We do not find jobs, we help improve careers!
          </p>
          <p className="text-2xl pb-8 tracking-tight">
            As a vital part of our mission we empower salespeople to find great
            opportunities in <br /> the market and be top performers since
            onboarding
          </p>
          <button className="background-blue h-16 rounded-full text-2xl px-24 pb-2 font-bold">
            contact us
          </button>
        </div>
      </div>
      <div className="top-questions"></div>
    </div>
  );
}
