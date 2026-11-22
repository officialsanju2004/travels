// pages/FleetCar.jsx  ->  /fleet/:slug
import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import CarDetailLayout from './Reuseable';
import { fleetBySlug } from '../data/fleet';

const FleetCar = () => {
  const { slug } = useParams();
  const car = fleetBySlug[slug];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!car) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 px-4 text-center">
        <h1 className="text-3xl font-bold" style={{ color: '#1e2a3e' }}>Car not found</h1>
        <p className="text-gray-600">We couldn't find this vehicle in our fleet.</p>
        <Link
          to="/"
          className="px-6 py-2.5 rounded-xl font-semibold text-white"
          style={{ backgroundColor: '#e67e22' }}
        >
          Back to Home
        </Link>
      </div>
    );
  }

  return <CarDetailLayout carData={car} />;
};

export default FleetCar;
