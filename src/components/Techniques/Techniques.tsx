import React from 'react';

const techniques = [
  {
    title: 'Art Therapy',
    description: 'Express and process emotions through creative mediums like painting, drawing, and sculpture.',
    icon: '🎨'
  },
  {
    title: 'Cognitive Behavioral Therapy',
    description: 'Identify and change negative thought patterns and behaviors to improve emotional regulation.',
    icon: '🧠'
  },
  {
    title: 'Mindfulness',
    description: 'Develop present-moment awareness to reduce stress and increase emotional well-being.',
    icon: '🌿'
  },
  {
    title: 'Narrative Therapy',
    description: 'Rewrite personal narratives to foster healing and personal growth.',
    icon: '📖'
  },
  {
    title: 'Guided Imagery',
    description: 'Use visualization techniques to promote relaxation and positive change.',
    icon: '🌅'
  },
  {
    title: 'Expressive Writing',
    description: 'Process emotions and experiences through guided writing exercises.',
    icon: '✍️'
  }
];

const Techniques = () => {
  return (
    <section id="techniques" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-4">Therapeutic Techniques</h2>
        <p className="text-xl text-center text-gray-600 mb-12 max-w-3xl mx-auto">
          Evidence-based approaches tailored to your unique needs and goals
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {techniques.map((technique, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <div className="text-4xl mb-4">{technique.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">{technique.title}</h3>
              <p className="text-gray-600">{technique.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Techniques;
