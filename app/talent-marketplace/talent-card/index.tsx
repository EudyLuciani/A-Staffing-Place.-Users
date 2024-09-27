import React from "react";

function TalentCard() {
  //const { picture, name, country, experience } = salesman;

  return (
    <div className="flex flex-row">
      <div className="w-full mr-20 rounded overflow-hidden shadow-lg shadow-gray-700 flex pt-10 border-t-gray-300 border">
        <div className="w-2/5 ml-32 text-left">
          <label className="inline font-bold text-2xl">Experience:</label>
          <p className="inline ml-2 text-2xl">8 years</p>
          <br />
          <label className="inline font-bold text-2xl">English level:</label>
          <p className="inline ml-2 text-2xl">C1</p>
          <br />
          <label className="inline font-bold text-2xl">Availability:</label>
          <p className="inline ml-2 text-2xl">Immediate</p>
          <br />
          <label className="inline font-bold text-2xl">Location:</label>
          <p className="inline ml-2 text-2xl">Venezuela</p>
          <br />
          <label className="inline font-medium text-2xl">USD 1,500-2,000</label>
          <br />
          <div className="flex">
            <button className="background-green text-white font-medium py-2 px-4 bordered mb-3 mt-10 w-2/5 mr-10 text-xl">
              Marketing
            </button>
            <button className="background-green text-white text-xl font-medium py-2 px-4 bordered mb-3 mt-10 w-2/5 ">
              Salesforce
            </button>
          </div>
          <div className="flex">
            <button className="background-green text-white font-medium text-xl py-2 px-4 bordered mb-3 mt-10 w-2/5 mr-10">
              Hubspot
            </button>
            <button className="background-green text-white font-medium text-xl py-2 px-4 bordered mb-3 mt-10 w-2/5">
              Excel
            </button>
          </div>
        </div>
        <div className="w-2/5 ml-20 text-center">
          <img
            className="w-[250px] h-[250px] bordered-25"
            src="https://images.pexels.com/photos/771742/pexels-photo-771742.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500"
          />
          <div className="text-2xl mt-5 mb-1">Pedro</div>
          <div className="font-bold text-2xl mb-7">Account Executive</div>
        </div>
        <div className="w-2/5 items-center flex flex-col pr-5">
          <iframe
            className="w-[250px] h-[250px]"
            src="https://www.youtube.com/embed/8kvFtXphmMU"
          ></iframe>
          <button className="background-blue text-white text-xl font-bold py-3 px-10 bordered mb-3 mt-10">
            Contact
          </button>
        </div>
      </div>
    </div>
  );
}

export default TalentCard;
