import React from "react";
import Image from "next/image";

export default function News() {
  return (
    <div className="flex flex-col items-center min-h-screen text-justify text-xl">
      <div className="text-3xl font-bold blue-text pt-10 pb-20">
        <h1>
          3 important questions to ask yourself before changing your sales job.
        </h1>
      </div>
      <div className="grid grid-cols-11">
        <div className="col-start-1 col-span-7 pl-20">
          <p className="font-medium text-lg text-gray-500">
            by Eudy Luciani | October 16, 2024
          </p>
          <Image
            width={900}
            height={600}
            alt=""
            src="/Blog-new.jpg"
            className="bordered-25 max-w-3xl"
          />
        </div>
        <div className="flex flex-col justify-center col-span-3">
          <h4 className="text-2xl pb-10 font-medium">
            So, are you considering making a move in your sales career?
          </h4>
          <h5 className="">
            When you are thinking about your next remote sales challenge you
            have to set yourself up for success before even starting visiting
            any job board. Take some minutes to ask yourself these 3 important
            questions:
          </h5>
        </div>
      </div>
      <div className="flex flex-col items-center w-4/5 pb-20">
        <h4 className="font-medium py-10">
          1.- Do I want to continue my career in the same industry or switch?
        </h4>
        <h5>
          If you are engaged and feel passionate about your industry and want to
          stay within, you&apos;ll benefit from your existing knowledge,
          experience, and established relationships. This expertise can give you
          a competitive edge and help you navigate industry-specific challenges.
          Continuing in the same industry often means retaining your existing
          book of business and leads pipeline (Depending on non-compete
          agreements). This can provide a steady stream of opportunities and
          accelerate your ramp-up time in a new role.
          <br />
          <br />
          On the other hand, if you want to jump into another industry you have
          to do your homework. Even though sales is a timeless practice,
          understanding how your specific sales skills align with the demands of
          a new sector is crucial. Consider the unique selling points of the new
          field and how your expertise can contribute to success. Research the
          industry&apos;s current trends and forecast for the upcoming years to
          identify growth opportunities and potential challenges. This will help
          you make an informed decision and tailor your approach accordingly.
        </h5>
        <h4 className="font-medium py-10">
          2.- Do I know the kind of sales process I want to pursue?
        </h4>
        <h5>
          Understanding your current sales process from end to end is crucial.
          Once you have a thorough grasp of your role, you can identify your
          strengths, weaknesses, and the contributions of others.
          <br />
          <br />
          Let&apos;s use a couple of examples:
          <br />
          <br />
          <p className="px-20">
            <strong className="font-extrabold">- </strong> If you&apos;ve
            primarily focused on closing deals and have been provided with warm
            leads, you might question your ability to find new leads in a role
            that requires prospecting. This transition would necessitate
            developing new skills and stepping outside of your comfort zone.
            <br />
            <strong className="font-extrabold">- </strong> If you&apos;ve
            excelled at finding and converting leads for the account management
            team or outside salespeople, you might be tempted to apply for an
            Account Manager position. However, this new role often requires
            different skills than lead generation, and without the necessary
            expertise, you could struggle.
          </p>
          <br />
          To overcome these gaps or any other skill-related challenge, the first
          step is awareness. Once you recognize the gap, you can begin preparing
          yourself by developing the specific skills required for the new role.
          <br />
          <br />
          Another crucial thing when it comes to sales processes is the
          commission structure. As a top performer, you have to think in terms
          of &quot;how much do I want to make and how quickly?&quot;. Only you
          will know if you are willing to pursue a long sales process
          conversion, a fast-paced process with several transactions, or a
          combination/case-by-case environment.
        </h5>
        <h4 className="font-medium py-10">3.- Is my LinkedIn/CV updated?</h4>
        <h5>
          I&apos;m not talking about an expensive CV builder edition to show.
          Focus on showcasing your milestones, success cases, or awards.
          Quantify your achievements to demonstrate your impact. For example,
          instead of simply stating &apos;increased sales,&apos; say
          &apos;increased sales by 25% through effective cold calling, email,
          LinkedIn strategy…&apos;.
          <br />
          <br />
          Tailor your profile to highlight the skills and experiences most
          relevant to your target roles. Develop a strong personal brand that
          aligns with your career goals. By taking the time to update and
          optimize your LinkedIn and CV, you&apos;ll increase your chances of
          showing tangible results, also it works as an introspection exercise
          to identify important achievements in your career and be prepared for
          the interviews ahead.
          <br />
          <br />
          Before embarking on your next remote sales adventure, it&apos;s
          crucial to assess your readiness and align your career goals. By
          asking yourself the 3 key questions outlined in this article, you can
          make informed decisions and increase your chances of success. Remember
          that the A Staffing Place team will provide you with a bunch of
          information about the company that is willing to hire you through the
          marketplace so you have more info to make the best decision.
        </h5>
      </div>
    </div>
  );
}
