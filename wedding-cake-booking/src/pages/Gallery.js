import React, { useState } from 'react';
import CakeCard from '../components/CakeCard';
import { cakesData, categories } from '../data/cakesData';

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCakes = cakesData.filter((cake) => {
    const matchesCategory = selectedCategory === 'All' || cake.category === selectedCategory;
    const matchesSearch = cake.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cake.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-wedding-pink via-white to-wedding-cream py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-4">
            Our Cake Gallery
          </h1>
          <p className="text-xl text-gray-700">
            Explore our exquisite collection of wedding cakes
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <input
            type="text"
            placeholder="Search cakes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-6 py-4 rounded-lg border-2 border-wedding-gold focus:outline-none focus:ring-2 focus:ring-wedding-gold text-lg"
          />
        </div>

        {/* Category Filter */}
        <div className="mb-12">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 ${
                  selectedCategory === category
                    ? 'bg-wedding-gold text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-wedding-pink'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6 text-center">
          <p className="text-gray-700 text-lg">
            Showing <span className="font-bold text-wedding-gold">{filteredCakes.length}</span> cake{filteredCakes.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Cakes Grid */}
        {filteredCakes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCakes.map((cake) => (
              <CakeCard key={cake.id} cake={cake} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">No cakes found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        )}

        {/* Info Section */}
        <div className="mt-20 bg-white rounded-lg shadow-lg p-8 md:p-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
            Customization Options
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-wedding-gold mb-4">Flavors</h3>
              <ul className="space-y-2 text-gray-700">
                <li>✓ Vanilla Bean</li>
                <li>✓ Chocolate Truffle</li>
                <li>✓ Red Velvet</li>
                <li>✓ Lemon Lavender</li>
                <li>✓ Champagne</li>
                <li>✓ Strawberry</li>
                <li>✓ Salted Caramel</li>
                <li>✓ And many more...</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-wedding-gold mb-4">Decorations</h3>
              <ul className="space-y-2 text-gray-700">
                <li>✓ Fresh Flowers</li>
                <li>✓ Sugar Flowers</li>
                <li>✓ Gold Leaf Accents</li>
                <li>✓ Pearl Details</li>
                <li>✓ Lace Patterns</li>
                <li>✓ Geometric Designs</li>
                <li>✓ Custom Toppers</li>
                <li>✓ Personalized Messages</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Gallery;
