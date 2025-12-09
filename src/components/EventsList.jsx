import React from 'react';
import { Calendar, MapPin, Trash2 } from 'lucide-react';

const formatDate = (dateString) => {
  if (!dateString) return 'Date not specified';
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString(undefined, options);
};

const EventsList = ({ events, onDelete, onCreateClick }) => (
  <section id="events" className="py-16 md:py-24 relative">
    <div className="container mx-auto px-4">
      <div className="text-center mb-12 md:mb-16">
        <div className="inline-block mb-4">
          <span className="text-orange-600 font-bold text-sm uppercase tracking-widest bg-orange-100 px-4 py-2 rounded-full">
            Upcoming
          </span>
        </div>
        <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">Upcoming Events</h2>
        <div className="w-32 h-2 bg-gradient-to-r from-orange-600 to-red-600 mx-auto rounded-full mb-6" />
        <p className="text-gray-600 text-lg">
          <span className="font-bold text-orange-600 text-2xl">{events.length}</span>{' '}
          {events.length === 1 ? 'event' : 'events'} scheduled
        </p>
      </div>

      {events.length === 0 ? (
        <div className="text-center py-16 md:py-20 bg-white/60 backdrop-blur-sm rounded-3xl max-w-2xl mx-auto shadow-lg">
          <div className="text-7xl md:text-9xl mb-6 animate-bounce">📅</div>
          <p className="text-gray-500 text-xl md:text-2xl mb-6 font-bold">No events scheduled yet</p>
          <button
            onClick={onCreateClick}
            className="text-orange-600 font-bold hover:text-orange-700 text-lg underline decoration-2 underline-offset-4 hover:decoration-4 transition-all"
          >
            Create your first event →
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {events.map((event, index) => (
            <div
              key={event.id}
              className="group bg-white rounded-3xl overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-2 border-2 border-gray-100 hover:border-orange-200"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="h-3 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500" />
              <div className="p-6 md:p-8">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-xl md:text-2xl font-black text-gray-900 flex-1 group-hover:text-orange-600 transition-colors pr-2 leading-tight">
                    {event.name}
                  </h3>
                  <button
                    onClick={() => onDelete(event.id)}
                    className="p-3 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all flex-shrink-0 group/delete"
                  >
                    <Trash2 size={18} className="group-hover/delete:scale-110 transition-transform" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center text-gray-700 bg-orange-50 p-3 rounded-xl">
                    <Calendar className="mr-3 text-orange-600 flex-shrink-0" size={20} />
                    <span className="font-bold text-sm">{formatDate(event.date)}</span>
                  </div>
                  <div className="flex items-center text-gray-700 bg-orange-50 p-3 rounded-xl">
                    <MapPin className="mr-3 text-orange-600 flex-shrink-0" size={20} />
                    <span className="font-semibold text-sm">{event.location}</span>
                  </div>
                  {event.type && (
                    <div className="inline-block px-4 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-full text-xs font-bold shadow-md">
                      {event.type}
                    </div>
                  )}
                  {event.description && (
                    <div className="mt-4 pt-4 border-t-2 border-gray-100">
                      <p className="text-gray-600 italic leading-relaxed text-sm">{event.description}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  </section>
);

export default EventsList;
