
'use client';

import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
  useRef,
  useTransition,
} from 'react';
import type { InventoryItem, Reminder, ServiceAlert } from '@/lib/types';
import { sampleItemsToScan } from '@/lib/data';
import { suggestMissingItems } from '@/ai/flows/suggest-missing-items';
import { summarizeAndDisplayData } from '@/ai/flows/summarize-and-display-data';
import { useToast } from '@/hooks/use-toast';

interface AppContextType {
  inventory: InventoryItem[];
  reminders: Reminder[];
  serviceAlerts: ServiceAlert[];
  aiSuggestions: string[];
  arSummary: string;
  isSuggestionsLoading: boolean;
  isArSummaryLoading: boolean;
  addInventoryItem: (name: string, quantity?: number) => void;
  scanNewItem: () => string;
  updateInventoryQuantity: (id: string, newQuantity: number) => void;
  deleteInventoryItem: (id: string) => void;
  addReminder: (reminder: Omit<Reminder, 'id' | 'completed'>) => void;
  toggleReminder: (id: string) => void;
  deleteReminder: (id: string) => void;
  addServiceAlert: (alert: Omit<ServiceAlert, 'id' | 'completed'>) => void;
  toggleServiceAlert: (id: string) => void;
  deleteServiceAlert: (id: string) => void;
  getArSummary: () => Promise<void>;
  clearSuggestions: () => void;
}

const AppContext = createContext<AppContextType | null>(null);

const initialInventory: InventoryItem[] = [
  { id: '1', name: 'Milk', quantity: 1 },
  { id: '2', name: 'Bread', quantity: 2 },
];

const initialReminders: Reminder[] = [
  { id: '1', title: 'Pay electricity bill', date: new Date(new Date().setDate(new Date().getDate() + 5)), completed: false },
];

const initialServiceAlerts: ServiceAlert[] = [
  { id: '1', service: 'Oil Change', category: 'Vehicle', date: new Date(new Date().setDate(new Date().getDate() + 14)), completed: false },
];

export function AppProvider({ children }: { children: ReactNode }) {
  const [inventory, setInventory] = useState<InventoryItem[]>(initialInventory);
  const [reminders, setReminders] = useState<Reminder[]>(initialReminders);
  const [serviceAlerts, setServiceAlerts] = useState<ServiceAlert[]>(initialServiceAlerts);
  const [aiSuggestions, setAiSuggestions] = useState<string[]>([]);
  const [arSummary, setArSummary] = useState<string>('');
  const [isSuggestionsLoading, startSuggestionsTransition] = useTransition();
  const [isArSummaryLoading, startArSummaryTransition] = useTransition();
  const { toast } = useToast();
  const suggestionTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const arSummaryCooldownRef = useRef(false);
  const isFetchingSuggestions = useRef(false);

  const getSuggestions = useCallback((currentInventory: InventoryItem[]) => {
    if (suggestionTimeoutRef.current) {
      clearTimeout(suggestionTimeoutRef.current);
    }
    
    suggestionTimeoutRef.current = setTimeout(() => {
      if (currentInventory.length === 0 || isFetchingSuggestions.current) return;
      
      isFetchingSuggestions.current = true;
      startSuggestionsTransition(async () => {
        try {
          const inventoryString = currentInventory.map(item => item.name).join(', ');
          const result = await suggestMissingItems({ inventory: inventoryString });
          const suggestions = result.suggestions.split(',').map(s => s.trim()).filter(s => s);
          setAiSuggestions(suggestions);
        } catch (error) {
          console.error('AI suggestion error:', error);
        } finally {
            isFetchingSuggestions.current = false;
        }
      });
    }, 1500);
  }, []);

  const addInventoryItem = useCallback((name: string, quantity = 1) => {
    let newInventory: InventoryItem[] = [];
    setInventory(prev => {
        const existingItem = prev.find(item => item.name.toLowerCase() === name.toLowerCase());
        if (existingItem) {
          newInventory = prev.map(item =>
            item.id === existingItem.id ? { ...item, quantity: item.quantity + quantity } : item
          );
        } else {
          newInventory = [...prev, { id: crypto.randomUUID(), name, quantity }];
        }
        getSuggestions(newInventory);
        return newInventory;
    });
    toast({ title: "Item Added", description: `${name} has been added to your inventory.` });
  }, [getSuggestions, toast]);

  const scanNewItem = useCallback(() => {
    const currentItemNames = inventory.map(item => item.name);
    const availableItems = sampleItemsToScan.filter(item => !currentItemNames.includes(item));
    const itemToAdd = availableItems.length > 0 
      ? availableItems[Math.floor(Math.random() * availableItems.length)]
      : sampleItemsToScan[Math.floor(Math.random() * sampleItemsToScan.length)];
    
    addInventoryItem(itemToAdd);
    return itemToAdd;
  }, [inventory, addInventoryItem]);

  const updateInventoryQuantity = (id: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      deleteInventoryItem(id);
    } else {
      let newInventory: InventoryItem[] = [];
      setInventory(prev => {
        newInventory = prev.map(item => (item.id === id ? { ...item, quantity: newQuantity } : item));
        getSuggestions(newInventory);
        return newInventory;
      });
    }
  };

  const deleteInventoryItem = (id: string) => {
    let newInventory: InventoryItem[] = [];
    setInventory(prev => {
      newInventory = prev.filter(item => item.id !== id);
      getSuggestions(newInventory);
      return newInventory;
    });
  };

  const addReminder = (reminder: Omit<Reminder, 'id' | 'completed'>) => {
    setReminders(prev => [...prev, { ...reminder, id: crypto.randomUUID(), completed: false }]);
  };

  const toggleReminder = (id: string) => {
    setReminders(prev => prev.map(r => r.id === id ? { ...r, completed: !r.completed } : r));
  };
  
  const deleteReminder = (id: string) => {
    setReminders(prev => prev.filter(item => item.id !== id));
  };

  const addServiceAlert = (alert: Omit<ServiceAlert, 'id' | 'completed'>) => {
    setServiceAlerts(prev => [...prev, { ...alert, id: crypto.randomUUID(), completed: false }]);
  };

  const toggleServiceAlert = (id: string) => {
    setServiceAlerts(prev => prev.map(a => a.id === id ? { ...a, completed: !a.completed } : a));
  };

  const deleteServiceAlert = (id: string) => {
    setServiceAlerts(prev => prev.filter(item => item.id !== id));
  };
  
  const getArSummary = useCallback(async () => {
    if (arSummaryCooldownRef.current) {
        toast({
            variant: "destructive",
            title: "Curb your enthusiasm!",
            description: "Please wait a moment before generating another summary.",
        });
        return;
    }
    
    arSummaryCooldownRef.current = true;
    startArSummaryTransition(async () => {
      try {
        const inventoryString = inventory.map(item => `${item.name} (x${item.quantity})`).join(', ') || 'empty';
        const alertsString = [...reminders, ...serviceAlerts]
          .filter(a => !a.completed)
          .map(a => ('title' in a ? a.title : a.service) + ` on ${a.date.toLocaleDateString()}`)
          .join('; ') || 'none';

        const result = await summarizeAndDisplayData({ inventory: inventoryString, alerts: alertsString });
        setArSummary(result.summary);
      } catch (error) {
        console.error('AR summary error:', error);
        setArSummary('Could not generate AR summary. You may have hit the API rate limit. Please try again in a moment.');
        toast({
            variant: "destructive",
            title: "AI Error",
            description: "Could not generate AR summary. Please try again in a moment.",
        });
      } finally {
        setTimeout(() => { arSummaryCooldownRef.current = false; }, 5000); // 5 second cooldown
      }
    });
  }, [inventory, reminders, serviceAlerts, toast]);

  const clearSuggestions = () => {
    if (suggestionTimeoutRef.current) {
      clearTimeout(suggestionTimeoutRef.current);
    }
    setAiSuggestions([]);
  };

  const value = {
    inventory,
    reminders,
    serviceAlerts,
    aiSuggestions,
    arSummary,
    isSuggestionsLoading,
    isArSummaryLoading,
    addInventoryItem,
    scanNewItem,
    updateInventoryQuantity,
    deleteInventoryItem,
    addReminder,
    toggleReminder,
    deleteReminder,
    addServiceAlert,
    toggleServiceAlert,
    deleteServiceAlert,
    getArSummary,
    clearSuggestions,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
