import React from "react";

function TalentCard() {
  //const { picture, name, country, experience } = salesman;

  return (
    <div className="flex flex-row">
      <div className="w-full mr-20 rounded overflow-hidden shadow-lg shadow-gray-700 flex">
        <div className="w-2/5 ml-32">
          <div className="font-bold text-xl mb-5">John Doe</div>
          <p className="text-gray-700 text-base mb-5">Venezuela</p>  
          <p className="text-gray-700 text-base">experience ...</p>
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mb-3">
            Contact
          </button>
        </div>
        <div className="w-2/5 ml-20">
          <img
            className="w-[250px] h-[250px] bordered-25"
            src="https://images.pexels.com/photos/771742/pexels-photo-771742.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500"
          />
        </div>
        <div className="w-2/5 ml-20">
          <iframe
            className="w-[250px] h-[250px]"
            src="https://www.youtube.com/embed/8kvFtXphmMU"
          ></iframe>
        </div>
      </div>
    </div>
  );
}

export default TalentCard;
