// src/components/About.jsx
import React from 'react';
import { Clock, Users } from 'lucide-react';

const About = () => {
  return (
    <section className="py-16 md:py-20 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block mb-6">
            <span className="text-orange-600 font-bold text-sm uppercase tracking-widest bg-orange-100 px-4 py-2 rounded-full">
              About Us
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 leading-tight">
            We are{' '}
            <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              Event Storytellers
            </span>
          </h2>

          <p className="text-gray-600 text-lg md:text-xl leading-relaxed px-4 mb-8">
            Because, all our events have their own unique stories! It's been years of creating unique
            stories and experiences. We fall into a niche what you may call
            <span className="font-bold text-orange-600"> 'People who love their jobs' </span>
            and it shows in our work!
          </p>

          <div className="flex justify-center gap-4">
            <div className="flex items-center space-x-2 bg-orange-100 px-4 py-2 rounded-full">
              <Clock className="text-orange-600" size={20} />
              <span className="font-semibold text-gray-700">24/7 Support</span>
            </div>
            <div className="flex items-center space-x-2 bg-orange-100 px-4 py-2 rounded-full">
              <Users className="text-orange-600" size={20} />
              <span className="font-semibold text-gray-700">Expert Team</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// 🔴 IMPORTANT: default export
export default About;
