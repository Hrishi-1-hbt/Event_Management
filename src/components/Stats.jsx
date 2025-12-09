// src/components/Stats.jsx
import React from 'react';

const Stats = ({ eventCount }) => {
  return (
    <section className="py-12 bg-white/60 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">

          {/* Events Created */}
          <div className="text-center p-6 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl text-white shadow-xl transform hover:scale-105 transition-all">
            <div className="text-4xl font-black mb-2">
              {eventCount}+
            </div>
            <div className="text-sm font-semibold opacity-90">
              Events Created
            </div>
          </div>

          {/* Years Experience */}
          <div className="text-center p-6 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl text-white shadow-xl transform hover:scale-105 transition-all">
            <div className="text-4xl font-black mb-2">
              15+
            </div>
            <div className="text-sm font-semibold opacity-90">
              Years Experience
            </div>
          </div>

          {/* Client Satisfaction */}
          <div className="text-center p-6 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl text-white shadow-xl transform hover:scale-105 transition-all">
            <div className="text-4xl font-black mb-2">
              100%
            </div>
            <div className="text-sm font-semibold opacity-90">
              Client Satisfaction
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Stats;
