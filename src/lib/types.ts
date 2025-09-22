import type { LucideIcon } from 'lucide-react';

export type InventoryItem = {
  id: string;
  name: string;
  quantity: number;
};

export type Reminder = {
  id: string;
  title: string;
  date: Date;
  completed: boolean;
};

export type ServiceAlert = {
  id: string;
  service: string;
  category: 'Home' | 'Vehicle';
  date: Date;
  completed: boolean;
};

export type ServiceAlertOption = {
  value: string;
  label: string;
  icon: LucideIcon;
  category: 'Home' | 'Vehicle';
};
