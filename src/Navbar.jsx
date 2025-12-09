import React, { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="w-full shadow-md px-10 py-4 flex justify-between items-center bg-[#1e3831] text-white sticky top-0 z-50">

      <div className="flex items-center gap-10">
        <img
          src="https://upload.wikimedia.org/wikipedia/en/d/d3/Starbucks_Corporation_Logo_2011.svg"
          className="w-12"
        />

        <ul className="hidden md:flex gap-6 font-semibold">
          <li className="cursor-pointer transition border-b-2 border-transparent hover:border-white">
            MENU
          </li>
          <li className="cursor-pointer transition border-b-2 border-transparent hover:border-white">
            REWARDS
          </li>
          <li className="cursor-pointer transition border-b-2 border-transparent hover:border-white">
            GIFT CARDS
          </li>
        </ul>
      </div>

      <div className="flex items-center gap-5">
        <button className="hidden md:flex items-center gap-2 hover:text-gray-200 transition">
          <span className="material-icons">location_on</span>
          Find a store
        </button>

        <button className="border border-white px-5 py-1 rounded-full hover:bg-white hover:text-black transition">
          Sign in
        </button>

        <button className="bg-black text-white px-5 py-1 rounded-full hover:bg-gray-900 transition">
          Join now
        </button>
      </div>

    </div>
  );
};

export default Navbar;
