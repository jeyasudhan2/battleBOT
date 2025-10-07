import React from "react";
import { Link, NavLink } from "react-router-dom";
import DropdownMenu from "../Components/Dropdownmenu";

import '../index.css'



const Navbar = () => {



   

  return (
    <>
      <nav className="  bg-amber-50  h-[90px] w-full  flex justify-center p-6 items-center border-b-2   sticky  ">
        <img
          className="  rounded"
          src="/src/assets/New-BB-Logo.png"
          height="50px"
          width="300px"
          alt="LOGO"
        />
      </nav>
      <div  className="flex  saira    justify-center  ">
        <div  className="flex   justify-evenly font-font-sans fixed   top-20  lg:w-5/12 md:w-5/9 py-2   z-20 gap-5 border-l-stone-500  text-black border rounded-[8px] bg-[#ffffff]">
          <Link to="/">Home</Link>
          <Link to="/live">Live</Link>
          <DropdownMenu label="Matches ▾">
            <Link
              to="/upcomming"
              className="block px-4 py-2 text-sm border-b text-gray-700 hover:bg-stone-800 hover:text-amber-50"
            >
              Upcoming
            </Link>
            <Link
              to="/featurematch"
              className="block px-4 py-2 text-sm text-gray-700 tracking-tighter hover:bg-stone-800 hover:text-amber-50"
            >
              Feature-MatchesList
            </Link>
          </DropdownMenu>
          <Link to="/news">News</Link>
          <Link
            to="/scoreboard"
          >
            ScoreBoard
          </Link>
        </div>
      </div>
    </>
  );
};

export default Navbar;
