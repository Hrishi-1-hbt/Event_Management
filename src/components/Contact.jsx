import React from 'react';

const Contact = () => (
  <section
    id="contact"
    className="py-16 md:py-24 bg-gradient-to-br from-gray-900 via-orange-900 to-red-900 text-white relative overflow-hidden"
  >
    <div className="absolute inset-0 opacity-10">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:30px_30px]" />
    </div>
    <div className="container mx-auto px-4 relative z-10">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-black mb-6">Let's Create Something Amazing</h2>
        <p className="text-gray-300 text-lg md:text-xl mb-10 px-4">
          Ready to plan your next event? Get in touch with us today!
        </p>
        <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-6">
          <div className="bg-white/10 backdrop-blur-lg px-8 py-6 rounded-2xl border border-white/20 hover:bg-white/20 transition-all transform hover:scale-105">
            <p className="text-sm text-gray-300 mb-2 font-semibold">Email</p>
            <p className="font-bold text-lg break-all">support@omnifairglobal.com</p>
          </div>
          <div className="bg-white/10 backdrop-blur-lg px-8 py-6 rounded-2xl border border-white/20 hover:bg-white/20 transition-all transform hover:scale-105">
            <p className="text-sm text-gray-300 mb-2 font-semibold">Phone</p>
            <p className="font-bold text-lg">+91 99720 43210</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Contact;
