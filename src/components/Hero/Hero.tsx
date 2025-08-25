import React from 'react';

const Hero = () => {
  return (
    <section className="bg-gradient-to-r from-blue-50 to-indigo-100 py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-800 mb-6">
            Healing Through Art & CBT Therapy
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Discover the power of creative expression and cognitive behavioral therapy to transform your mental well-being.
          </p>
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-8 rounded-full transition duration-300">
            Book a Session
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
