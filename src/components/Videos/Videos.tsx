import React from 'react';

const videos = [
  {
    id: 'example1',
    title: 'Introduction to Art Therapy',
    description: 'Learn the basics of how art therapy can help with emotional expression and healing.'
  },
  {
    id: 'example2',
    title: 'CBT Techniques for Anxiety',
    description: 'Practical cognitive behavioral therapy techniques to manage anxiety in daily life.'
  },
  {
    id: 'example3',
    title: 'Mindfulness Meditation Guide',
    description: 'A guided meditation to help you practice mindfulness and reduce stress.'
  }
];

const Videos = () => {
  return (
    <section id="videos" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-4">Educational Videos</h2>
        <p className="text-xl text-center text-gray-600 mb-12 max-w-3xl mx-auto">
          Watch and learn from our collection of therapeutic videos
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {videos.map((video, index) => (
            <div key={index} className="bg-gray-50 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="aspect-w-16 aspect-h-9 bg-gray-200 flex items-center justify-center">
                <div className="text-gray-400 text-lg">Video Placeholder: {video.title}</div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{video.title}</h3>
                <p className="text-gray-600">{video.description}</p>
                <button className="mt-4 text-indigo-600 font-medium hover:text-indigo-800 transition-colors">
                  Watch Now →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Videos;
