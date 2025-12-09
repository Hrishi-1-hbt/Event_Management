import React from 'react';
import { Plus, ChevronRight, Sparkles } from 'lucide-react';

const Hero = ({ onCreateClick, onViewEventsClick }) => {
  return (
    <section id="home" className="relative py-16 md:py-24 overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-2 rounded-full mb-6 shadow-lg animate-bounce">
            <Sparkles size={16} />
            <span className="text-sm font-bold">Welcome to Premium Event Management</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black mb-6 leading-tight">
            <span className="bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 bg-clip-text text-transparent drop-shadow-sm">
              Experience | Energize | Engage
            </span>
          </h1>

          <p className="text-lg md:text-2xl text-gray-700 mb-10 leading-relaxed px-4 font-medium">
            From Visualizing, Creative Designing, Event Strategy till Event Execution,
            <br className="hidden md:block" />
            <span className="text-orange-600 font-bold">we get our hands in everything!</span> We just like our work perfectly done!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={onCreateClick}
              className="group bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 text-white px-8 md:px-10 py-4 md:py-5 rounded-2xl font-bold text-base md:text-lg hover:shadow-2xl transition-all transform hover:scale-105 inline-flex items-center shadow-xl"
            >
              <Plus className="mr-2 group-hover:rotate-90 transition-transform" size={20} />
              Create Your Event
              <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </button>

            <button
              onClick={onViewEventsClick}
              className="bg-white text-orange-600 border-2 border-orange-600 px-8 md:px-10 py-4 md:py-5 rounded-2xl font-bold text-base md:text-lg hover:bg-orange-50 transition-all transform hover:scale-105 inline-flex items-center shadow-lg"
            >
              View Events
            </button>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-yellow-400 rounded-full opacity-50 blur-xl animate-pulse" />
      <div
        className="absolute bottom-20 right-10 w-32 h-32 bg-pink-400 rounded-full opacity-50 blur-xl animate-pulse"
        style={{ animationDelay: '0.5s' }}
      />
    </section>
  );
};

export default Hero;
