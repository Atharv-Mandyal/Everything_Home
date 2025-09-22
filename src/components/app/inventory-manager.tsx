'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  ScanLine,
  Trash2,
  Plus,
  Minus,
  Lightbulb,
  Loader2,
  X,
} from 'lucide-react';
import { useAppContext } from '@/context/app-context';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { AnimatePresence, motion } from 'framer-motion';

function AiSuggestions() {
  const { aiSuggestions, isSuggestionsLoading, addInventoryItem, clearSuggestions } = useAppContext();

  if (isSuggestionsLoading) {
    return (
      <div className="flex items-center justify-center p-4">
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        <span>Generating ideas...</span>
      </div>
    );
  }

  if (aiSuggestions.length === 0) {
    return null;
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        className="relative border-t p-4"
      >
        <div className="flex items-start">
          <Lightbulb className="mr-3 h-5 w-5 flex-shrink-0 text-yellow-400" />
          <div>
            <h4 className="font-semibold">Smart Suggestions</h4>
            <p className="text-sm text-muted-foreground mb-2">Based on your inventory, you might also need:</p>
            <div className="flex flex-wrap gap-2">
              {aiSuggestions.map((suggestion, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  onClick={() => addInventoryItem(suggestion)}
                  className="bg-background"
                >
                  <Plus className="mr-1 h-3 w-3" />
                  {suggestion}
                </Button>
              ))}
            </div>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-6 w-6" onClick={clearSuggestions}>
          <X className="h-4 w-4" />
        </Button>
      </motion.div>
    </AnimatePresence>
  );
}

export default function InventoryManager() {
  const {
    inventory,
    scanNewItem,
    updateInventoryQuantity,
    deleteInventoryItem,
  } = useAppContext();

  return (
    <section id="inventory" className="grid md:grid-cols-3 gap-8 items-start">
      <div className="md:col-span-1 flex flex-col gap-8">
        <Card className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
          <CardHeader>
            <CardTitle>AR Inventory Scanner</CardTitle>
            <CardDescription>
              Use your device to scan and add items.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="w-full aspect-square rounded-lg bg-secondary/50 flex items-center justify-center mb-4">
              <ScanLine className="w-24 h-24 text-primary/70" />
            </div>
            <Button size="lg" className="w-full" onClick={scanNewItem}>
              <ScanLine className="mr-2 h-4 w-4" />
              Scan New Item
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="md:col-span-2">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>My Inventory</CardTitle>
            <CardDescription>
              Items you have added to your household inventory.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Item</TableHead>
                    <TableHead className="text-center w-[120px]">Quantity</TableHead>
                    <TableHead className="text-right w-[80px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {inventory.length > 0 ? (
                    inventory.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell className="font-medium">{item.name}</TableCell>
                        <TableCell>
                          <div className="flex items-center justify-center gap-2">
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-7 w-7"
                              onClick={() => updateInventoryQuantity(item.id, item.quantity - 1)}
                            >
                              <Minus className="h-4 w-4" />
                            </Button>
                            <span className="font-bold w-4 text-center">{item.quantity}</span>
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-7 w-7"
                              onClick={() => updateInventoryQuantity(item.id, item.quantity + 1)}
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => deleteInventoryItem(item.id)}
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={3} className="text-center h-24 text-muted-foreground">
                        Your inventory is empty. Try scanning an item!
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
            <AiSuggestions />
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
