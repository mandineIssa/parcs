/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Park {
  id: string;
  name: string;
  location: string;
  description: string;
  rating: number;
  image: string;
  features: string[];
  status: 'Open' | 'Closed' | 'Maintenance';
  distance: string;
}

export interface ParkCardProps {
  park: Park;
  onClick: () => void;
  key?: string | number;
}

export interface ParkDetailProps {
  park: Park;
  onClose: () => void;
}
