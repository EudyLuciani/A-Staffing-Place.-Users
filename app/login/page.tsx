//import React, { useState } from "react";

function LoginView() {
  //const [email, setEmail] = useState("");
  //const [password, setPassword] = useState("");

  /*const handleSubmit = (event) => {
    event.preventDefault();

    // Implement login logic here, e.g., using NextAuth.js or your preferred authentication solution
    console.log('Submitting login form:', email, password);
  };*/

  return (
    <div className="flex h-screen items-center justify-center bg-gradient-to-r from-gray-200 to-gray-300">
      <div className="bg-white shadow-md rounded-lg px-8 py-6 max-w-sm">
        <h2 className="text-2xl font-medium text-center mb-4">Login</h2>
        <form>
          <div className="mb-4">
            <label
              htmlFor="email"
              className="block text-gray-700 text-sm font-bold mb-2"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              value=""
              //onChange={(e) => setEmail(e.target.value)}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 focus:outline-blue-500 focus:ring-blue-500 ring-1"
              required
            />
          </div>
          <div className="mb-6">
            <label
              htmlFor="password"
              className="block text-gray-700 text-sm font-bold mb-2"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              value=""
              //onChange={(e) => setPassword(e.target.value)}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 focus:outline-blue-500 focus:ring-blue-500 ring-1"
              required
            />
          </div>
          <div className="flex items-center justify-between">
            <button
              type="submit"
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Login
            </button>
            <a
              href="/forgot-password"
              className="inline-block align-baseline text-sm font-semibold text-blue-500 hover:text-blue-800"
            >
              Forgot your password?
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}

export default LoginView;
