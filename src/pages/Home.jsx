import doctors from "../data/doctors";
import DoctorCard from "../components/DoctorCard";

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-slate-100">

      {/* Hero Section */}
      <section className="py-20 px-6">

        <div className="max-w-[1400px] mx-auto grid md:grid-cols-2 gap-10 items-center">

          <div>
            <h1 className="text-7xl md:text-8xl font-extrabold leading-tight">
              Find & Book Trusted Doctors
            </h1>

            <p className="text-gray-600 mt-6 text-xl">
              Connect with experienced healthcare professionals anytime,
              anywhere. Book appointments in just a few clicks.
            </p>

            <button className="mt-8 bg-blue-600 text-white px-8 py-4 rounded-xl hover:bg-blue-700 transition">
              Book Appointment
            </button>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800"
              alt="Doctor"
              className="rounded-3xl shadow-2xl"
            />
          </div>

        </div>

      </section>

      {/* Statistics */}
      <section className="max-w-[1400px] mx-auto px-6 py-12">

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
            <h2 className="text-5xl font-bold text-blue-600">100+</h2>
            <p className="text-gray-600 mt-2">Expert Doctors</p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
            <h2 className="text-5xl font-bold text-blue-600">10K+</h2>
            <p className="text-gray-600 mt-2">Happy Patients</p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
            <h2 className="text-5xl font-bold text-blue-600">24/7</h2>
            <p className="text-gray-600 mt-2">Support Available</p>
          </div>

        </div>

      </section>

      {/* Featured Doctors */}
      <section className="max-w-[1400px] mx-auto px-6 py-20">

        <h2 className="text-4xl font-bold text-center mb-4">
          Featured Doctors
        </h2>

        <p className="text-center text-gray-500 mb-12">
          Meet our experienced healthcare professionals.
        </p>

        <div className="grid md:grid-cols-3 gap-8">

          {doctors.map((doctor) => (
            <DoctorCard
              key={doctor.id}
              doctor={doctor}
            />
          ))}

        </div>

      </section>

      {/* Why Choose Us */}
      <section className="bg-blue-600 text-white py-20">

        <div className="max-w-6xl mx-auto px-6 text-center">

          <h2 className="text-4xl font-bold mb-12">
            Why Choose Prescripto?
          </h2>

          <div className="grid md:grid-cols-3 gap-10">

            <div>
              <h3 className="text-2xl font-bold mb-3">
                Verified Doctors
              </h3>
              <p>
                All doctors are verified and highly experienced.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-3">
                Easy Booking
              </h3>
              <p>
                Schedule appointments in less than a minute.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-3">
                24/7 Support
              </h3>
              <p>
                Our team is available anytime to assist you.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* Testimonials */}
      <section className="max-w-[1400px] mx-auto px-6 py-20">

        <h2 className="text-4xl font-bold text-center mb-12">
          What Patients Say
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <p>
              ⭐⭐⭐⭐⭐
            </p>
            <p className="mt-4">
              Booking an appointment was quick and easy.
            </p>
            <h4 className="font-bold mt-4">
              Rahul Sharma
            </h4>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <p>
              ⭐⭐⭐⭐⭐
            </p>
            <p className="mt-4">
              Great doctors and excellent service.
            </p>
            <h4 className="font-bold mt-4">
              Priya Singh
            </h4>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <p>
              ⭐⭐⭐⭐⭐
            </p>
            <p className="mt-4">
              Very professional healthcare platform.
            </p>
            <h4 className="font-bold mt-4">
              Aman Verma
            </h4>
          </div>

        </div>

      </section>

    </div>
  );
}

export default Home;