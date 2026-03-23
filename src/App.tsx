/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Wind, 
  ChevronRight,
  Sun,
  Trees
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

import { Navbar } from './components/Navbar';
import { ParkCard } from './components/ParkCard';
import { ParkDetail } from './components/ParkDetail';
import { Park } from './types';

export default function App() {
  const [parks, setParks] = useState<Park[]>([]);
  const [selectedPark, setSelectedPark] = useState<Park | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState('All');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch('/api/parks')
      .then(res => res.json())
      .then(data => {
        // Ensure data is an array before setting state
        if (Array.isArray(data)) {
          setParks(data);
        } else {
          console.error("Received non-array data:", data);
          setParks([]);
        }
        setIsLoading(false);
      })
      .catch(err => {
        console.error("Fetch error:", err);
        setParks([]);
        setIsLoading(false);
      });
  }, []);

  const filteredParks = parks.filter(park => {
    const matchesSearch = park.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         park.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filter === 'All' || park.features.includes(filter);
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-stone-900 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      <Navbar />

      <main className="pt-24 pb-20 px-4 max-w-7xl mx-auto">
        {/* Hero Section */}
        <section className="mb-16 text-center md:text-left md:flex md:items-end md:justify-between">
          <div className="max-w-2xl">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-serif font-bold tracking-tight mb-6 leading-[0.9]"
            >
              Find your <span className="text-emerald-600 italic">natural</span> escape.
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg text-stone-500 max-w-lg"
            >
              Discover the best urban parks, hiking trails, and green spaces in your city. 
              Managed by the community, for the community.
            </motion.p>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="hidden lg:flex items-center gap-8 bg-white p-6 rounded-[2rem] border border-stone-100 shadow-sm"
          >
            <div className="flex flex-col items-center">
              <Sun className="text-amber-500 mb-2" size={32} />
              <span className="text-2xl font-bold">24°C</span>
              <span className="text-[10px] uppercase tracking-widest text-stone-400 font-bold">Sunny</span>
            </div>
            <div className="w-px h-12 bg-stone-100" />
            <div className="flex flex-col items-center">
              <Wind className="text-emerald-500 mb-2" size={32} />
              <span className="text-2xl font-bold">12</span>
              <span className="text-[10px] uppercase tracking-widest text-stone-400 font-bold">AQI</span>
            </div>
          </motion.div>
        </section>

        {/* Search & Filters */}
        <section className="mb-12">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={20} />
              <input 
                type="text" 
                placeholder="Search parks, locations, or features..."
                className="w-full pl-12 pr-4 py-4 bg-white border border-stone-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all shadow-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 no-scrollbar">
              {['All', 'Lake', 'Trails', 'Playground', 'History'].map(f => (
                <button 
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-6 py-4 rounded-2xl text-sm font-bold whitespace-nowrap transition-all ${
                    filter === f 
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20' 
                    : 'bg-white text-stone-600 border border-stone-100 hover:bg-stone-50'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Park Grid */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-serif font-bold text-stone-900">Nearby Parks</h2>
            <div className="flex items-center gap-2 text-emerald-600 font-bold text-sm cursor-pointer hover:underline">
              View Map <ChevronRight size={16} />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <AnimatePresence mode="popLayout">
              {isLoading ? (
                Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="h-80 bg-stone-100 rounded-3xl animate-pulse" />
                ))
              ) : (
                filteredParks.map(park => (
                  <ParkCard 
                    key={park.id} 
                    park={park} 
                    onClick={() => setSelectedPark(park)} 
                  />
                ))
              )}
            </AnimatePresence>
          </div>

          {filteredParks.length === 0 && (
            <div className="text-center py-20">
              <div className="w-20 h-20 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-4 text-stone-400">
                <Search size={32} />
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-2">No parks found</h3>
              <p className="text-stone-500">Try adjusting your search or filters to find what you're looking for.</p>
            </div>
          )}
        </section>

        {/* Featured Activity */}
        <section className="mt-24">
          <div className="relative rounded-[3rem] overflow-hidden bg-stone-900 text-white p-8 md:p-16">
            <div className="absolute inset-0 opacity-40">
              <img 
                src="https://images.unsplash.com/photo-1551632432-c735e7a030bc?auto=format&fit=crop&w=1200&q=80" 
                alt="Hiking" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="relative z-10 max-w-xl">
              <span className="inline-block px-4 py-1 bg-emerald-500 rounded-full text-[10px] font-bold uppercase tracking-widest mb-6">
                Featured Activity
              </span>
              <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6 leading-tight">
                Join the Morning Yoga Session
              </h2>
              <p className="text-lg text-stone-300 mb-8">
                Every Saturday at 8:00 AM in Central Green Park. 
                All levels welcome. Bring your own mat and positive energy.
              </p>
              <button className="px-8 py-4 bg-white text-stone-900 font-bold rounded-2xl hover:bg-stone-100 transition-colors">
                Register Now
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-stone-50 border-t border-stone-200 pt-20 pb-10 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white">
                  <Trees size={24} />
                </div>
                <span className="text-xl font-serif font-bold tracking-tight text-stone-900">Parcly</span>
              </div>
              <p className="text-stone-500 max-w-sm leading-relaxed">
                We believe in the power of nature to heal, inspire, and connect. 
                Our mission is to make urban green spaces accessible to everyone.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-stone-900 mb-6">Explore</h4>
              <ul className="space-y-4 text-sm text-stone-500">
                <li><a href="#" className="hover:text-emerald-600">Find a Park</a></li>
                <li><a href="#" className="hover:text-emerald-600">Hiking Trails</a></li>
                <li><a href="#" className="hover:text-emerald-600">Dog Parks</a></li>
                <li><a href="#" className="hover:text-emerald-600">Picnic Spots</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-stone-900 mb-6">Community</h4>
              <ul className="space-y-4 text-sm text-stone-500">
                <li><a href="#" className="hover:text-emerald-600">Events</a></li>
                <li><a href="#" className="hover:text-emerald-600">Volunteer</a></li>
                <li><a href="#" className="hover:text-emerald-600">Report an Issue</a></li>
                <li><a href="#" className="hover:text-emerald-600">Contact Us</a></li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-stone-200 gap-4">
            <span className="text-xs text-stone-400">© 2026 Parcly Inc. All rights reserved.</span>
            <div className="flex gap-8 text-xs text-stone-400">
              <a href="#" className="hover:text-stone-600">Privacy Policy</a>
              <a href="#" className="hover:text-stone-600">Terms of Service</a>
              <a href="#" className="hover:text-stone-600">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Detail Overlay */}
      <AnimatePresence>
        {selectedPark && (
          <ParkDetail 
            park={selectedPark} 
            onClose={() => setSelectedPark(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
