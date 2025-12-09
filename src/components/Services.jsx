import React from 'react';
import { ChevronRight } from 'lucide-react';

const services = [
  { title: 'Corporate Events', icon: '🏢', desc: 'Professional corporate gatherings', color: 'from-blue-500 to-blue-600' },
  { title: 'Launch Events', icon: '🚀', desc: 'Product & brand launches', color: 'from-purple-500 to-purple-600' },
  { title: 'Employee Engagement', icon: '👥', desc: 'Team building activities', color: 'from-green-500 to-green-600' },
  { title: 'MICE Events', icon: '✈️', desc: 'Conferences & exhibitions', color: 'from-orange-500 to-orange-600' },
  { title: 'Brand Activations', icon: '🎯', desc: 'Marketing campaigns', color: 'from-pink-500 to-pink-600' },
  { title: 'Artist Management', icon: '🎭', desc: 'Entertainment & performers', color: 'from-red-500 to-red-600' },
];

const Services = () => (
  <section id="services" className="py-16 md:py-24 bg-white/60 backdrop-blur-sm relative">
    <div className="container mx-auto px-4">
      <div className="text-center mb-12 md:mb-16">
        <div className="inline-block mb-4">
          <span className="text-orange-600 font-bold text-sm uppercase tracking-widest bg-orange-100 px-4 py-2 rounded-full">
            Our Services
          </span>
        </div>
        <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">Services We Offer</h2>
        <div className="w-32 h-2 bg-gradient-to-r from-orange-600 to-red-600 mx-auto rounded-full" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto">
        {services.map((service, idx) => (
          <div
            key={idx}
            className="group bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all border-2 border-transparent hover:border-orange-200 transform hover:-translate-y-2 relative overflow-hidden"
          >
            <div
              className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity`}
            />
            <div
              className={`w-20 h-20 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center text-4xl mb-5 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all`}
            >
              {service.icon}
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors">
              {service.title}
            </h3>
            <p className="text-gray-600 text-sm md:text-base leading-relaxed">{service.desc}</p>
            <div className="mt-4 text-orange-600 font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center">
              Learn More <ChevronRight size={16} className="ml-1" />
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
