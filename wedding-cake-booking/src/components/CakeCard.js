import React from 'react';
import { Link } from 'react-router-dom';

const CakeCard = ({ cake }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl">
      <div className="relative h-64 bg-gradient-to-br from-wedding-pink to-wedding-cream overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center p-6">
            <div className="text-6xl mb-2">{cake.icon}</div>
            <p className="text-sm text-gray-600 font-medium">{cake.category}</p>
          </div>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-2xl font-bold text-gray-800 mb-2">{cake.name}</h3>
        <p className="text-gray-600 mb-4 line-clamp-2">{cake.description}</p>
        <div className="flex justify-between items-center mb-4">
          <span className="text-2xl font-bold text-wedding-gold">${cake.price}</span>
          <span className="text-sm text-gray-500">{cake.servings} servings</span>
        </div>
        <div className="flex flex-wrap gap-2 mb-4">
          {cake.flavors.slice(0, 3).map((flavor, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-wedding-pink text-gray-700 rounded-full text-xs font-medium"
            >
              {flavor}
            </span>
          ))}
        </div>
        <Link
          to="/booking"
          state={{ selectedCake: cake }}
          className="block w-full text-center bg-wedding-gold text-white py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-all duration-300"
        >
          Book This Cake
        </Link>
      </div>
    </div>
  );
};

export default CakeCard;
