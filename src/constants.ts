/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Park } from './types';

export const PARKS: Park[] = [
  {
    id: '1',
    name: 'Central Green Park',
    location: 'Downtown District',
    description: 'A vast urban oasis featuring botanical gardens, a large lake, and numerous walking trails.',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=800&q=80',
    features: ['Lake', 'Trails', 'Playground', 'Cafe'],
    status: 'Open',
    distance: '1.2 km'
  },
  {
    id: '2',
    name: 'Riverside Commons',
    location: 'East Side',
    description: 'Beautiful waterfront park perfect for sunset views and evening jogs along the river bank.',
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80',
    features: ['Waterfront', 'Cycling Path', 'Fishing', 'Picnic Area'],
    status: 'Open',
    distance: '2.5 km'
  },
  {
    id: '3',
    name: 'Summit Hill Reserve',
    location: 'North Heights',
    description: 'Elevated park offering panoramic city views and challenging hiking trails for enthusiasts.',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80',
    features: ['Viewpoint', 'Hiking', 'Wildlife', 'Parking'],
    status: 'Maintenance',
    distance: '4.8 km'
  },
  {
    id: '4',
    name: 'Heritage Gardens',
    location: 'Old Town',
    description: 'Historical park with preserved architecture, rose gardens, and a quiet atmosphere for reading.',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?auto=format&fit=crop&w=800&q=80',
    features: ['History', 'Garden', 'Library', 'Benches'],
    status: 'Open',
    distance: '0.8 km'
  }
];
