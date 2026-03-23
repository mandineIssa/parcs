/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MapPin, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { ParkCardProps } from '../types';

export const ParkCard = ({ park, onClick }: ParkCardProps) => (
  <motion.div 
    layoutId={`park-${park.id}`}
    onClick={onClick}
    className="group cursor-pointer bg-white rounded-3xl overflow-hidden border border-stone-100 shadow-sm hover:shadow-xl transition-all duration-300"
    whileHover={{ y: -4 }}
  >
    <div className="relative aspect-[4/3] overflow-hidden">
      <img 
        src={park.image} 
        alt={park.name}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        referrerPolicy="no-referrer"
      />
      <div className="absolute top-4 left-4">
        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
          park.status === 'Open' ? 'bg-emerald-500 text-white' : 
          park.status === 'Maintenance' ? 'bg-amber-500 text-white' : 'bg-rose-500 text-white'
        }`}>
          {park.status}
        </span>
      </div>
      <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 shadow-sm">
        <Star size={12} className="text-amber-500 fill-amber-500" />
        <span className="text-xs font-bold text-stone-800">{park.rating}</span>
      </div>
    </div>
    <div className="p-5">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-lg font-serif font-bold text-stone-900 leading-tight">{park.name}</h3>
        <span className="text-xs font-medium text-stone-400">{park.distance}</span>
      </div>
      <div className="flex items-center gap-1 text-stone-500 mb-3">
        <MapPin size={14} />
        <span className="text-xs">{park.location}</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {park.features.slice(0, 3).map(feature => (
          <span key={feature} className="px-2 py-1 bg-stone-50 text-stone-500 text-[10px] font-medium rounded-md border border-stone-100">
            {feature}
          </span>
        ))}
      </div>
    </div>
  </motion.div>
);
