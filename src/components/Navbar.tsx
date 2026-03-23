/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Trees, Search, Menu } from 'lucide-react';

export const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-200">
    <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white">
          <Trees size={24} />
        </div>
        <span className="text-xl font-serif font-bold tracking-tight text-stone-900">Parcly</span>
      </div>
      
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-stone-600">
        <a href="#" className="text-emerald-600">Discover</a>
        <a href="#" className="hover:text-emerald-600 transition-colors">Activities</a>
        <a href="#" className="hover:text-emerald-600 transition-colors">Community</a>
        <a href="#" className="hover:text-emerald-600 transition-colors">About</a>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 text-stone-500 hover:bg-stone-100 rounded-full transition-colors">
          <Search size={20} />
        </button>
        <button className="hidden sm:block px-4 py-2 bg-stone-900 text-white text-sm font-medium rounded-full hover:bg-stone-800 transition-colors">
          Sign In
        </button>
        <button className="md:hidden p-2 text-stone-500">
          <Menu size={24} />
        </button>
      </div>
    </div>
  </nav>
);
