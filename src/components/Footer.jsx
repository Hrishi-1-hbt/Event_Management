import React from 'react';

const Footer = () => (
  <footer className="bg-gray-900 text-gray-400 py-8 border-t border-gray-800">
    <div className="container mx-auto px-4 text-center">
      <p className="text-sm font-semibold">
        © {new Date().getFullYear()} EventPro Management System. All rights reserved.
      </p>
      <p className="text-xs mt-2 text-gray-500">Crafted with ❤️ for amazing events</p>
    </div>
  </footer>
);

export default Footer;
