import { Link } from "react-router";
const NavBar = () => {
  return (
    <nav className="flex items-center justify-between p-4 bg-amber-200">
      <div className="flex items-center justify-between container mx-auto">
        <h1 className="text-3xl font-bold text-amber-600">Notes App</h1>
        <ul className="ml-4 flex gap-4 ">
          <li className="bg-amber-400">
            <Link to="/" className="block p-2">
              Notes
            </Link>
          </li>
          <li className="bg-amber-400">
            <Link to="/add" className="block p-2">
              Add Note
            </Link>
          </li>
          <li className="bg-amber-400">
            <Link to="/archive" className="block p-2">
              Archive Note
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default NavBar;
