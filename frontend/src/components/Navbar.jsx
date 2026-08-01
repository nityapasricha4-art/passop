import React from 'react';

const Navbar = () => {
  return (
    <nav className="bg-slate-800 text-white px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-2 text-xl font-bold">
        <span className="text-green-400">&lt;</span>
        Pass<span className="text-green-400">OP</span>
        <span className="text-green-400">/&gt;</span>
      </div>
      <a
        href="https://github.com"
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm bg-green-500 hover:bg-green-600 px-3 py-1.5 rounded transition"
      >
        GitHub
      </a>
    </nav>
  );
};

export default Navbar;
