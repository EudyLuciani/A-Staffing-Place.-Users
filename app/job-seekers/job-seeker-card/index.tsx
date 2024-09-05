import React from "react";
import Image from "next/image";

function JobSeekerCard() {
  //const { picture, name, country, experience } = salesman;

  return (
    <div className="flex flex-row my-8">
      <div className="max-w-md w-2/5 rounded overflow-hidden shadow-lg shadow-gray-700">
        <img
          className="w-full h-[400px]"
          src="https://images.pexels.com/photos/771742/pexels-photo-771742.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500"
        />
        <div className="px-6 py-5">
          <div className="font-bold text-xl mb-5">John Doe</div>
          <p className="text-gray-700 text-base mb-5">Venezuela</p>  
          <p className="text-gray-700 text-base">experience ...</p>
        </div>
        <div className="px-6 py-5">
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mb-3">
            Contact
          </button>
        </div>
      </div>
      <div className="max-w-md w-2/5 rounded overflow-hidden shadow-lg shadow-gray-700 ml-16">
        <img
          className="w-full h-[400px]"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5q9GlWCAoQHPpOiDOECuYUeXW9MQP7Ddt-Q&s"
        />
        <div className="px-6 py-5">
          <div className="font-bold text-xl mb-5">Valentina Diaz</div>
          <p className="text-gray-700 text-base mb-5">Colombia</p>  
          <p className="text-gray-700 text-base">experience ...</p>
        </div>
        <div className="px-6 py-5">
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mb-3">
            Contact
          </button>
        </div>
      </div>
      <div className="max-w-md w-2/5 rounded overflow-hidden shadow-lg shadow-gray-700 ml-16">
        <img
          className="w-full h-[400px]"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQi2Mm5P8j09P4hPKa1B-t9eIOHzHmR7IBkw&s"
        />
        <div className="px-6 py-5">
          <div className="font-bold text-xl mb-5">Jose Lopez</div>
          <p className="text-gray-700 text-base mb-5">Mexico</p>  
          <p className="text-gray-700 text-base">experience ...</p>
        </div>
        <div className="px-6 py-5">
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mb-3">
            Contact
          </button>
        </div>
      </div>
      <div className="max-w-md w-2/5 rounded overflow-hidden shadow-lg shadow-gray-700 ml-16">
        <img
          className="w-full h-[400px]"
          src="https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500"
        />
        <div className="px-6 py-5">
          <div className="font-bold text-xl mb-5">Maria Gallardo</div>
          <p className="text-gray-700 text-base mb-5">Peru</p>  
          <p className="text-gray-700 text-base">experience ...</p>
        </div>
        <div className="px-6 py-5">
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mb-3">
            Contact
          </button>
        </div>
      </div>
    </div>
  );
}

export default JobSeekerCard;
