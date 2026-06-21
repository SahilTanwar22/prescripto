import { useNavigate } from "react-router-dom";

function DoctorCard({ doctor }) {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 border border-gray-100">

      <img
        src={doctor.image}
        alt={doctor.name}
        className="w-full h-72 object-cover"
      />

      <div className="p-5">

        <div className="flex items-center justify-between mb-2">
          <span className="text-green-600 text-sm font-semibold">
            ● Available
          </span>

          <span className="text-yellow-500">
            ⭐ 4.9
          </span>
        </div>

        <h2 className="text-2xl font-bold text-gray-800">
          {doctor.name}
        </h2>

        <p className="text-blue-600 font-medium mt-1">
          {doctor.speciality}
        </p>

        <p className="text-gray-500 mt-1">
          {doctor.experience} Experience
        </p>

        <p className="text-gray-600 text-sm mt-3">
          Expert healthcare professional providing quality treatment and patient care.
        </p>

        <button
          onClick={() => navigate("/appointment")}
          className="w-full mt-5 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition duration-300"
        >
          Book Appointment
        </button>

      </div>
    </div>
  );
}

export default DoctorCard;