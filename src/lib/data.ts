import type { ServiceAlertOption } from './types';
import { Wrench, Car, Droplets, Wind, Home } from 'lucide-react';

export const sampleItemsToScan: string[] = [
  'Bread',
  'Milk',
  'Eggs',
  'Cheese',
  'Butter',
  'Yogurt',
  'Apples',
  'Bananas',
  'Chicken Breast',
  'Ground Beef',
  'Rice',
  'Pasta',
  'Tomatoes',
  'Onions',
  'Coffee',
  'Tea',
];

export const serviceAlertOptions: ServiceAlertOption[] = [
  { value: 'oil-change', label: 'Oil Change', icon: Car, category: 'Vehicle' },
  { value: 'tire-rotation', label: 'Tire Rotation', icon: Car, category: 'Vehicle' },
  { value: 'air-filter', label: 'Replace Air Filter', icon: Home, category: 'Home' },
  { value: 'hvac-check', label: 'HVAC Checkup', icon: Wind, category: 'Home' },
  { value: 'water-heater-flush', label: 'Water Heater Flush', icon: Droplets, category: 'Home' },
  { value: 'general-maintenance', label: 'General Maintenance', icon: Wrench, category: 'Vehicle' },
];
