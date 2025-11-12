import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-wedding-pink via-white to-wedding-cream py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-4">About Sweet Dreams</h1>
          <p className="text-xl text-gray-700">Crafting Memories Since 2005</p>
        </div>

        {/* Story Section */}
        <div className="bg-white rounded-lg shadow-2xl p-8 md:p-12 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Story</h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Sweet Dreams was founded in 2005 by master baker Sarah Johnson, who turned her passion for 
                creating beautiful wedding cakes into a thriving business. What started as a small home-based 
                operation has grown into one of the most sought-after wedding cake studios in the region.
              </p>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Our journey began with a simple belief: every couple deserves a wedding cake that not only 
                looks stunning but tastes absolutely divine. Over the years, we've had the honor of creating 
                over 2,000 custom wedding cakes, each one unique and special.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Today, our team of talented bakers and decorators continues to push the boundaries of cake 
                design while maintaining the highest standards of quality and taste that our clients have 
                come to expect.
              </p>
            </div>
            <div className="bg-gradient-to-br from-wedding-gold to-wedding-rose rounded-lg p-12 text-white text-center">
              <div className="text-6xl mb-4">🎂</div>
              <h3 className="text-4xl font-bold mb-4">2000+</h3>
              <p className="text-xl">Wedding Cakes Created</p>
              <div className="mt-8 text-6xl mb-4">⭐</div>
              <h3 className="text-4xl font-bold mb-4">4.9/5</h3>
              <p className="text-xl">Average Rating</p>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-8 text-center transform hover:scale-105 transition-all duration-300">
              <div className="text-5xl mb-4">💎</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Quality First</h3>
              <p className="text-gray-700">
                We use only premium ingredients and never compromise on quality. Every cake is made fresh 
                to order with the finest materials available.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-8 text-center transform hover:scale-105 transition-all duration-300">
              <div className="text-5xl mb-4">🎨</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Creative Excellence</h3>
              <p className="text-gray-700">
                Our team stays current with the latest trends while respecting timeless classics. We bring 
                your vision to life with artistic precision.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-8 text-center transform hover:scale-105 transition-all duration-300">
              <div className="text-5xl mb-4">❤️</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Personal Touch</h3>
              <p className="text-gray-700">
                Every couple is unique, and so is every cake we create. We work closely with you to ensure 
                your cake reflects your personal style.
              </p>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="bg-white rounded-lg shadow-2xl p-8 md:p-12 mb-12">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-wedding-gold to-wedding-rose rounded-full mx-auto mb-4 flex items-center justify-center text-5xl">
                👩‍🍳
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Sarah Johnson</h3>
              <p className="text-wedding-gold font-semibold mb-2">Founder & Master Baker</p>
              <p className="text-gray-600">
                20+ years of experience in creating award-winning wedding cakes
              </p>
            </div>
            <div className="text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-wedding-gold to-wedding-rose rounded-full mx-auto mb-4 flex items-center justify-center text-5xl">
                👨‍🍳
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Michael Chen</h3>
              <p className="text-wedding-gold font-semibold mb-2">Head Decorator</p>
              <p className="text-gray-600">
                Specializes in intricate sugar flowers and modern designs
              </p>
            </div>
            <div className="text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-wedding-gold to-wedding-rose rounded-full mx-auto mb-4 flex items-center justify-center text-5xl">
                👩‍🍳
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Emily Rodriguez</h3>
              <p className="text-wedding-gold font-semibold mb-2">Senior Baker</p>
              <p className="text-gray-600">
                Expert in flavor combinations and custom recipes
              </p>
            </div>
          </div>
        </div>

        {/* Process Section */}
        <div className="bg-white rounded-lg shadow-2xl p-8 md:p-12 mb-12">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Our Process</h2>
          <div className="space-y-8">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-wedding-gold text-white rounded-full flex items-center justify-center font-bold text-xl mr-6">
                1
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Consultation</h3>
                <p className="text-gray-700">
                  We meet with you to discuss your vision, wedding theme, and preferences. This is where 
                  we get to know you and understand what makes your celebration special.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-wedding-gold text-white rounded-full flex items-center justify-center font-bold text-xl mr-6">
                2
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Design & Tasting</h3>
                <p className="text-gray-700">
                  We create custom design sketches and provide tastings of our most popular flavors. 
                  You'll be able to see and taste before making your final decision.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-wedding-gold text-white rounded-full flex items-center justify-center font-bold text-xl mr-6">
                3
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Creation</h3>
                <p className="text-gray-700">
                  Our team begins crafting your cake with meticulous attention to detail. Every element 
                  is handmade with care and precision.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-wedding-gold text-white rounded-full flex items-center justify-center font-bold text-xl mr-6">
                4
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Delivery & Setup</h3>
                <p className="text-gray-700">
                  We personally deliver and set up your cake at your venue, ensuring it arrives in 
                  perfect condition and looks stunning for your big day.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-wedding-gold to-wedding-rose text-white rounded-lg p-12">
          <h2 className="text-4xl font-bold mb-4">Ready to Start Your Journey?</h2>
          <p className="text-xl mb-8">
            Let's create the wedding cake of your dreams together!
          </p>
          <Link
            to="/booking"
            className="inline-block px-10 py-4 bg-white text-wedding-gold rounded-lg font-semibold text-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-lg"
          >
            Book a Consultation
          </Link>
        </div>
      </div>
    </div>
  );
};

export default About;
