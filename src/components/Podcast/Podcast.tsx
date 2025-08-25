import React from 'react';

const episodes = [
  {
    id: 1,
    title: 'The Healing Power of Art',
    date: 'June 15, 2023',
    duration: '42 min',
    description: 'Exploring how creative expression can facilitate emotional healing and personal growth.'
  },
  {
    id: 2,
    title: 'CBT for Everyday Life',
    date: 'May 28, 2023',
    duration: '38 min',
    description: 'Practical CBT techniques you can apply to manage stress and anxiety in your daily routine.'
  },
  {
    id: 3,
    title: 'Mindfulness and Mental Health',
    date: 'May 10, 2023',
    duration: '35 min',
    description: 'Understanding the science behind mindfulness and its benefits for mental well-being.'
  },
  {
    id: 4,
    title: 'Art Therapy for Children',
    date: 'April 22, 2023',
    duration: '45 min',
    description: 'How art therapy helps children express and process their emotions in a safe environment.'
  }
];

const Podcast = () => {
  return (
    <section id="podcast" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-4">Therapy Talks Podcast</h2>
        <p className="text-xl text-center text-gray-600 mb-12 max-w-3xl mx-auto">
          Listen to insightful conversations about mental health, therapy, and personal growth
        </p>
        
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="p-1 bg-gradient-to-r from-indigo-500 to-purple-600"></div>
            <div className="p-8">
              <div className="flex items-center mb-6">
                <div className="bg-indigo-100 p-3 rounded-full mr-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-6-18a3 3 0 013-3h2a3 3 0 013 3v6a3 3 0 01-3 3h-2a3 3 0 01-3-3V5z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800">Therapy Talks</h3>
                  <p className="text-gray-600">With Your Therapist</p>
                </div>
              </div>
              
              <div className="space-y-6">
                {episodes.map((episode) => (
                  <div key={episode.id} className="border-b border-gray-100 pb-6 last:border-0 last:pb-0">
                    <div className="flex items-start">
                      <div className="bg-gray-100 p-3 rounded-lg mr-4">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <h4 className="text-lg font-semibold text-gray-800">{episode.title}</h4>
                          <span className="text-sm text-gray-500">{episode.duration}</span>
                        </div>
                        <p className="text-gray-600 mt-1">{episode.description}</p>
                        <div className="flex items-center mt-2">
                          <span className="text-sm text-indigo-600">Listen Now</span>
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-indigo-600 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 text-center">
                <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-6 rounded-full inline-flex items-center transition duration-300">
                  <span>View All Episodes</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Podcast;
