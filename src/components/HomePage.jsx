import React from 'react';
import { Link } from 'react-router-dom';
import banner from '../assets/banner.jpg';

function HomePage() {
  return (
    <div className="bg-gradient-to-r from-yellow-300 to-yellow-100">

      <div className="relative h-[50vh] overflow-hidden">
    
        <img
          src={banner}
          alt="Banner"
          className="absolute w-full h-full object-cover top-0 left-0 z-0"
        />
        <div className="absolute w-full h-full bg-black opacity-30 z-10"></div>

        <div className="relative z-20 flex flex-col justify-center items-center text-center text-white h-full px-4">
          <h1 className="text-3xl md:text-5xl font-bold">
            Basti Ki Pathshala Foundation
          </h1>
          <p className="italic md:text-xl mt-4">
            Empowering education and building brighter communities
          </p>
          <Link to="/volunteer">
            <button className="bg-yellow-500 mt-6 text-white px-6 py-2 rounded hover:opacity-70 transition-opacity duration-300">
              Join Us
            </button>
          </Link>
        </div>
      </div>
      <div className="px-6 py-12 text-center space-y-6 text-gray-800">
        <p className="text-lg max-w-3xl mx-auto italic">
          “Basti Ki Pathshala Foundation is a youth-led NGO committed to making education accessible for underprivileged children and promoting community growth through volunteer-driven programs.”
        </p>

        <p className="text-xl font-semibold">Want to make a difference?</p>

        <Link to="/volunteer">
          <button className="bg-yellow-600 text-white px-6 py-2 rounded hover:opacity-80 transition">
            Become a Volunteer
          </button>
        </Link>
      </div>

    </div>
  );
}

export default HomePage;
