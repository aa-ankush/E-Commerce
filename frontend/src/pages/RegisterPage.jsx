import React from 'react'
import { Link } from 'react-router-dom';
import signUp from "../assets/register.webp"
const RegisterPage = () => {

    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");
    const [name, setName] = React.useState("");

    const HandleSubmit = (e) => {
        e.preventDefault();
        console.log("user Registered with details: ", { name, email, password });}
        
  return (
    <div className="flex">
      <div className="w-full md:1/2 flex align-items-center justify-center items-center p-8 md:12">
        <form
          onSubmit={HandleSubmit}
          action="#"
          className="w-full max-w-md bg-white p-8 rounded-lg border shadow-sm"
        >
          <div className="flex justify-center mb-6 align-items-center">
            <h2 className="text-2xl font-bold">M&W STUDIO</h2>
          </div>
          <h2 className="text-xl font-semibold mb-4 text-center">
            Create an Account
          </h2>
          <p className="text-center mb-4">
            Please fill in the details to create your account.
          </p>{" "}
          <div className="mb-4">
            <label htmlFor="email" className="block text-sm font-medium mb-2">
              Name
            </label>
            <input
              type="text"
              id="email"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-gray-300 p-2 rounded-md"
              placeholder="Enter your Name"
            />
          </div>
          <div className="mb-4">
            <label htmlFor="email" className="block text-sm font-medium mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 p-2 rounded-md"
              placeholder="Enter your email"
            />
          </div>
          <div className="mb-6">
            <label
              htmlFor="password"
              className="block text-sm font-medium mb-2"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-300 p-2 rounded-md"
              placeholder="Enter your password"
            />
          </div>
          <button className="w-full bg-black text-white p-2 rounded-lg font-semibold hover:bg-gray-800 transition duration-200">
            Sign Up
          </button>
          <p className="text-center mt-4">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-500 hover:underline">
              Log In
            </Link>
          </p>
        </form>

        <div className="hidden md:block w-1/2 bg-gray-800">
          <div className="h-full flex flex-column justify-center items-center">
            <img
              src={signUp}
              alt="Login to Account"
              className="h-[750px] w-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default RegisterPage
