import React from 'react';
import { Link } from 'react-router-dom';
import CakeCard from '../components/CakeCard';
import { cakesData } from '../data/cakesData';

const Home = () => {
  const featuredCakes = cakesData.slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-gradient-to-br from-wedding-pink via-wedding-cream to-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 text-9xl">🎂</div>
          <div className="absolute bottom-20 right-10 text-9xl">💐</div>
          <div className="absolute top-40 right-20 text-7xl">🌸</div>
          <div className="absolute bottom-40 left-20 text-7xl">💍</div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-gray-800 mb-6 animate-fade-in">
            Sweet Dreams Wedding Cakes
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-8 animate-fade-in-delay">
            Creating Unforgettable Moments, One Slice at a Time
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-delay-2">
            <Link
              to="/gallery"
              className="px-8 py-4 bg-wedding-gold text-white rounded-lg font-semibold text-lg hover:bg-opacity-90 transform hover:scale-105 transition-all duration-300 shadow-lg"
            >
              View Gallery
            </Link>
            <Link
              to="/booking"
              className="px-8 py-4 bg-white text-wedding-gold border-2 border-wedding-gold rounded-lg font-semibold text-lg hover:bg-wedding-gold hover:text-white transform hover:scale-105 transition-all duration-300 shadow-lg"
            >
              Book Now
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-16">
            Why Choose Us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center transform hover:scale-105 transition-all duration-300">
              <div className="text-6xl mb-4">👨‍🍳</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Expert Bakers</h3>
              <p className="text-gray-600">
                Our master bakers have over 20 years of experience creating stunning wedding cakes.
              </p>
            </div>
            <div className="text-center transform hover:scale-105 transition-all duration-300">
              <div className="text-6xl mb-4">🌟</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Premium Quality</h3>
              <p className="text-gray-600">
                We use only the finest ingredients to ensure every bite is absolutely delicious.
              </p>
            </div>
            <div className="text-center transform hover:scale-105 transition-all duration-300">
              <div className="text-6xl mb-4">🎨</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Custom Designs</h3>
              <p className="text-gray-600">
                Every cake is uniquely designed to match your wedding theme and vision perfectly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Cakes Section */}
      <section className="py-20 bg-gradient-to-br from-wedding-pink to-wedding-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-4">
            Featured Cakes
          </h2>
          <p className="text-center text-gray-700 mb-12 text-lg">
            Discover our most popular wedding cake designs
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredCakes.map((cake) => (
              <CakeCard key={cake.id} cake={cake} />
            ))}
          </div>
          <div className="text-center">
            <Link
              to="/gallery"
              className="inline-block px-8 py-4 bg-wedding-gold text-white rounded-lg font-semibold text-lg hover:bg-opacity-90 transform hover:scale-105 transition-all duration-300 shadow-lg"
            >
              View All Cakes
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-16">
            What Our Couples Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-wedding-pink p-8 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-300">
              <div className="text-4xl mb-4">⭐⭐⭐⭐⭐</div>
              <p className="text-gray-700 mb-4 italic">
                "The cake was absolutely stunning and tasted even better than it looked! Our guests couldn't stop talking about it."
              </p>
              <p className="font-semibold text-gray-800">- Sarah & Michael</p>
            </div>
            <div className="bg-wedding-pink p-8 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-300">
              <div className="text-4xl mb-4">⭐⭐⭐⭐⭐</div>
              <p className="text-gray-700 mb-4 italic">
                "Sweet Dreams made our dream cake a reality. The attention to detail was incredible!"
              </p>
              <p className="font-semibold text-gray-800">- Emily & James</p>
            </div>
            <div className="bg-wedding-pink p-8 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-300">
              <div className="text-4xl mb-4">⭐⭐⭐⭐⭐</div>
              <p className="text-gray-700 mb-4 italic">
                "Professional, creative, and delicious! We highly recommend Sweet Dreams for any wedding."
              </p>
              <p className="font-semibold text-gray-800">- Jessica & David</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-wedding-gold to-wedding-rose text-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Create Your Dream Cake?
          </h2>
          <p className="text-xl mb-8">
            Book a consultation today and let's bring your vision to life!
          </p>
          <Link
            to="/booking"
            className="inline-block px-10 py-4 bg-white text-wedding-gold rounded-lg font-semibold text-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-lg"
          >
            Book Your Consultation
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
