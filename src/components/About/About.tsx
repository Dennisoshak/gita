import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
            About Me
          </h2>
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="md:w-1/3">
              <div className="bg-gray-200 rounded-full w-64 h-64 mx-auto">
                {/* Replace with your image */}
                <div className="w-full h-full rounded-full bg-indigo-100 flex items-center justify-center">
                  <span className="text-gray-400">Therapist Photo</span>
                </div>
              </div>
            </div>
            <div className="md:w-2/3">
              <p className="text-lg text-gray-600 mb-4">
                Welcome to my practice. I'm a licensed Art and Cognitive Behavioral Therapist with over 10 years of experience helping individuals navigate life's challenges through creative expression and evidence-based therapeutic approaches.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                My approach combines traditional CBT techniques with art therapy to provide a unique, holistic path to healing and personal growth.
              </p>
              <div className="bg-indigo-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-indigo-800 mb-3">My Credentials</h3>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <span className="text-indigo-600 mr-2">•</span>
                    <span>Licensed Professional Counselor (LPC)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-indigo-600 mr-2">•</span>
                    <span>Board Certified Art Therapist (ATR-BC)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-indigo-600 mr-2">•</span>
                    <span>Certified Cognitive Behavioral Therapist (CCBT)</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
