import { Link } from "react-router";
import { HiMenu } from "react-icons/hi";
import React from "react";

const NavBar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const mobileButton = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className="flex items-center justify-between p-4 bg-amber-200 fixed w-full top-0 z-10">
      <nav className="flex items-center justify-between container mx-auto">
        <Link to="/" className="text-3xl font-bold text-amber-600">Notes App</Link>

        <button className="md:hidden cursor-pointer " onClick={mobileButton}>
          <HiMenu className="w-6 h-6 text-amber-600" />
        </button>
        <ul className={`ml-4 fixed flex-col top-17 right-0 h-auto w-40 justify-between rounded-md overflow-hidden md:flex md:static md:w-auto md:flex-row  ${isOpen ? "flex" : "hidden"} `}>
          <li className="bg-amber-400 ">
            <Link to="/" className="block p-4 md:p-2 hover:bg-amber-300" onClick={mobileButton}>
              Notes
            </Link>
          </li>
          <li className="bg-amber-400">
            <Link to="/add" className="block p-4 md:p-2 hover:bg-amber-300" onClick={mobileButton}>
              Add Note
            </Link>
          </li>
          <li className="bg-amber-400">
            <Link to="/archive" className="block p-4 md:p-2 hover:bg-amber-300" onClick={mobileButton}>
              Archive Note
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default NavBar;
