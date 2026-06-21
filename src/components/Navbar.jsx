import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="text-2xl font-bold text-blue-600">
          Prescripto
        </h1>

        <div className="space-x-6">
          <Link to="/">Home</Link>
          <Link to="/doctors">Doctors</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">
          Book Appointment
        </button>

      </div>
    </nav>
  );
}

export default Navbar;