import React from "react";

function TalentCard({ talent }: { talent: string }) {
  //const { picture, name, country, experience } = salesman;

  return (
    <div className="flex flex-row">
      <div className="w-full mr-10 rounded overflow-hidden shadow-lg shadow-gray-700 flex flex-col pt-10 border-t-gray-300 border mb-12">
        <div className="flex">
          <div className="w-2/5 ml-20 text-left text-lg">
            <div className="mb-1 font-medium text-xl text-center">Pedro</div>
            <div className="font-bold text-xl text-center mb-5">
              Account Executive
            </div>
            <label className="inline font-bold">Experience:</label>
            <p className="inline ml-2">{talent}</p>
            <br />
            <label className="inline font-bold">Industries:</label>
            <p className="inline ml-2">Economy, Medicine, Education</p>
            <br />
            <label className="inline font-bold">Softwares:</label>
            <p className="inline ml-2">Salesforce, Excel, Wordpress ...</p>
            <br />
            <label className="inline font-bold">Salary Range:</label>
            <p className="inline ml-2">USD 1,500-2,000</p>
            <br />
            <label className="inline font-bold">Location:</label>
            <p className="inline ml-2">Venezuela</p>
            <br />
            <label className="inline font-bold">Availability:</label>
            <p className="inline ml-2">Immediately</p>
            <br />
          </div>
          <div className="w-4/5 ml-20">
            <div className="flex justify-between mx-20">
              <div className="">
                <img
                  className="w-[250px] h-[250px] bordered-25"
                  src="https://images.pexels.com/photos/771742/pexels-photo-771742.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500"
                />
              </div>
              <div className="">
                <iframe
                  className="w-[250px] h-[250px]"
                  src="https://www.youtube.com/embed/8kvFtXphmMU"
                ></iframe>
              </div>
            </div>
            <div className="flex flex-col justify-center text-center text-xl">
              <div className="justify-center items-center text-center text-lg font-medium text-white space-x-2 mb-5">
                <button className="background-blue py-2 px-5 bordered mb-3 mt-10">
                  Ask a question
                </button>
                <button className="background-blue py-2 px-5 bordered mb-3 mt-10">
                  Resume
                </button>
                <button className="background-blue py-2 px-5 bordered mb-3 mt-10">
                  Schedule an interview
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TalentCard;
