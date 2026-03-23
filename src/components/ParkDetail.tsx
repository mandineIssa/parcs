/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MapPin, Star, Navigation, Calendar, X } from 'lucide-react';
import { motion } from 'motion/react';
import { ParkDetailProps } from '../types';

export const ParkDetail = ({ park, onClose }: ParkDetailProps) => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6"
  >
    <div className="absolute inset-0 bg-stone-900/40 backdrop-blur-sm" onClick={onClose} />
    <motion.div 
      layoutId={`park-${park.id}`}
      className="relative w-full max-w-4xl bg-white rounded-[2rem] overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
    >
      <button 
        onClick={onClose}
        className="absolute top-4 right-4 z-10 p-2 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full text-white transition-colors"
      >
        <X size={20} />
      </button>

      <div className="md:w-1/2 h-64 md:h-auto relative">
        <img 
          src={park.image} 
          alt={park.name}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/60 to-transparent text-white">
          <h2 className="text-3xl font-serif font-bold mb-2">{park.name}</h2>
          <div className="flex items-center gap-2 text-white/80">
            <MapPin size={16} />
            <span>{park.location}</span>
          </div>
        </div>
      </div>

      <div className="md:w-1/2 p-8 overflow-y-auto">
        <div className="flex items-center gap-4 mb-8">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-widest text-stone-400 font-bold mb-1">Rating</span>
            <div className="flex items-center gap-1">
              <Star size={16} className="text-amber-500 fill-amber-500" />
              <span className="text-xl font-bold text-stone-900">{park.rating}</span>
            </div>
          </div>
          <div className="w-px h-10 bg-stone-100" />
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-widest text-stone-400 font-bold mb-1">Distance</span>
            <span className="text-xl font-bold text-stone-900">{park.distance}</span>
          </div>
          <div className="w-px h-10 bg-stone-100" />
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-widest text-stone-400 font-bold mb-1">Status</span>
            <span className={`text-sm font-bold ${park.status === 'Open' ? 'text-emerald-600' : 'text-amber-600'}`}>
              {park.status}
            </span>
          </div>
        </div>

        <div className="mb-8">
          <h4 className="text-sm font-bold text-stone-900 uppercase tracking-wider mb-3">About</h4>
          <p className="text-stone-600 leading-relaxed">
            {park.description}
          </p>
        </div>

        <div className="mb-8">
          <h4 className="text-sm font-bold text-stone-900 uppercase tracking-wider mb-3">Features & Amenities</h4>
          <div className="grid grid-cols-2 gap-3">
            {park.features.map(feature => (
              <div key={feature} className="flex items-center gap-2 text-stone-600 text-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                {feature}
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-4 mt-auto">
          <button className="flex-1 py-4 bg-emerald-600 text-white font-bold rounded-2xl hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2">
            <Navigation size={18} />
            Get Directions
          </button>
          <button className="p-4 border border-stone-200 rounded-2xl hover:bg-stone-50 transition-colors">
            <Calendar size={20} className="text-stone-600" />
          </button>
        </div>
      </div>
    </motion.div>
  </motion.div>
);
