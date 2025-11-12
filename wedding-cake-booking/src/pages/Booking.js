import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { cakesData } from '../data/cakesData';

const Booking = () => {
  const location = useLocation();
  const selectedCakeFromState = location.state?.selectedCake;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    weddingDate: '',
    selectedCake: selectedCakeFromState?.id || '',
    servings: selectedCakeFromState?.servings || 100,
    tiers: selectedCakeFromState?.tiers || 3,
    flavor: '',
    decorations: '',
    specialRequests: '',
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone is required';
    } else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Phone must be 10 digits';
    }
    if (!formData.weddingDate) newErrors.weddingDate = 'Wedding date is required';
    if (!formData.selectedCake) newErrors.selectedCake = 'Please select a cake';
    if (!formData.flavor.trim()) newErrors.flavor = 'Please select a flavor';

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true);
      console.log('Booking submitted:', formData);
    } else {
      setErrors(newErrors);
    }
  };

  const calculatePrice = () => {
    const selectedCake = cakesData.find((cake) => cake.id === parseInt(formData.selectedCake));
    if (!selectedCake) return 0;

    let price = selectedCake.price;
    const servingDiff = formData.servings - selectedCake.servings;
    if (servingDiff > 0) {
      price += servingDiff * 2;
    }

    const tierDiff = formData.tiers - selectedCake.tiers;
    if (tierDiff > 0) {
      price += tierDiff * 100;
    }

    return price;
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-wedding-pink via-white to-wedding-cream py-24 flex items-center justify-center">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="bg-white rounded-lg shadow-2xl p-12">
            <div className="text-6xl mb-6">🎉</div>
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Booking Confirmed!</h2>
            <p className="text-xl text-gray-700 mb-6">
              Thank you for choosing Sweet Dreams! We've received your booking request.
            </p>
            <div className="bg-wedding-pink p-6 rounded-lg mb-6">
              <p className="text-gray-700 mb-2">
                <strong>Name:</strong> {formData.name}
              </p>
              <p className="text-gray-700 mb-2">
                <strong>Email:</strong> {formData.email}
              </p>
              <p className="text-gray-700 mb-2">
                <strong>Wedding Date:</strong> {new Date(formData.weddingDate).toLocaleDateString()}
              </p>
              <p className="text-gray-700 mb-2">
                <strong>Estimated Price:</strong> <span className="text-wedding-gold font-bold">${calculatePrice()}</span>
              </p>
            </div>
            <p className="text-gray-600 mb-8">
              Our team will contact you within 24 hours to discuss your cake design and finalize the details.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="px-8 py-3 bg-wedding-gold text-white rounded-lg font-semibold hover:bg-opacity-90 transition-all duration-300"
            >
              Make Another Booking
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-wedding-pink via-white to-wedding-cream py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-4">Book Your Dream Cake</h1>
          <p className="text-xl text-gray-700">Fill out the form below to reserve your wedding cake</p>
        </div>

        <div className="bg-white rounded-lg shadow-2xl p-8 md:p-12">
          <form onSubmit={handleSubmit}>
            {/* Personal Information */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Personal Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-wedding-gold ${
                      errors.name ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="John & Jane Doe"
                  />
                  {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-wedding-gold ${
                      errors.email ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="your@email.com"
                  />
                  {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Phone *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-wedding-gold ${
                      errors.phone ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="(555) 123-4567"
                  />
                  {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Wedding Date *</label>
                  <input
                    type="date"
                    name="weddingDate"
                    value={formData.weddingDate}
                    onChange={handleChange}
                    min={new Date().toISOString().split('T')[0]}
                    className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-wedding-gold ${
                      errors.weddingDate ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {errors.weddingDate && <p className="text-red-500 text-sm mt-1">{errors.weddingDate}</p>}
                </div>
              </div>
            </div>

            {/* Cake Selection */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Cake Details</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Select Cake *</label>
                  <select
                    name="selectedCake"
                    value={formData.selectedCake}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-wedding-gold ${
                      errors.selectedCake ? 'border-red-500' : 'border-gray-300'
                    }`}
                  >
                    <option value="">Choose a cake design</option>
                    {cakesData.map((cake) => (
                      <option key={cake.id} value={cake.id}>
                        {cake.name} - ${cake.price}
                      </option>
                    ))}
                  </select>
                  {errors.selectedCake && <p className="text-red-500 text-sm mt-1">{errors.selectedCake}</p>}
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Number of Servings</label>
                  <input
                    type="number"
                    name="servings"
                    value={formData.servings}
                    onChange={handleChange}
                    min="50"
                    max="500"
                    step="10"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-wedding-gold"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Number of Tiers</label>
                  <select
                    name="tiers"
                    value={formData.tiers}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-wedding-gold"
                  >
                    <option value="1">1 Tier</option>
                    <option value="2">2 Tiers</option>
                    <option value="3">3 Tiers</option>
                    <option value="4">4 Tiers</option>
                    <option value="5">5 Tiers</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Cake Flavor *</label>
                  <select
                    name="flavor"
                    value={formData.flavor}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-wedding-gold ${
                      errors.flavor ? 'border-red-500' : 'border-gray-300'
                    }`}
                  >
                    <option value="">Choose a flavor</option>
                    <option value="Vanilla">Vanilla</option>
                    <option value="Chocolate">Chocolate</option>
                    <option value="Red Velvet">Red Velvet</option>
                    <option value="Lemon">Lemon</option>
                    <option value="Strawberry">Strawberry</option>
                    <option value="Champagne">Champagne</option>
                    <option value="Salted Caramel">Salted Caramel</option>
                    <option value="Coconut">Coconut</option>
                  </select>
                  {errors.flavor && <p className="text-red-500 text-sm mt-1">{errors.flavor}</p>}
                </div>
              </div>
            </div>

            {/* Additional Details */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Additional Details</h2>
              <div className="mb-6">
                <label className="block text-gray-700 font-semibold mb-2">Decoration Preferences</label>
                <input
                  type="text"
                  name="decorations"
                  value={formData.decorations}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-wedding-gold"
                  placeholder="e.g., Fresh roses, gold accents, pearls"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Special Requests</label>
                <textarea
                  name="specialRequests"
                  value={formData.specialRequests}
                  onChange={handleChange}
                  rows="4"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-wedding-gold"
                  placeholder="Any dietary restrictions, design ideas, or special requirements..."
                ></textarea>
              </div>
            </div>

            {/* Price Estimate */}
            {formData.selectedCake && (
              <div className="mb-8 bg-wedding-pink p-6 rounded-lg">
                <h3 className="text-xl font-bold text-gray-800 mb-2">Estimated Price</h3>
                <p className="text-4xl font-bold text-wedding-gold">${calculatePrice()}</p>
                <p className="text-sm text-gray-600 mt-2">
                  *Final price may vary based on customization details
                </p>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-wedding-gold text-white py-4 rounded-lg font-bold text-lg hover:bg-opacity-90 transform hover:scale-105 transition-all duration-300 shadow-lg"
            >
              Submit Booking Request
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Booking;
