'use client';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useAppContext } from '@/context/app-context';
import { View, Loader2 } from 'lucide-react';
import { useState } from 'react';

export default function ArDisplay() {
  const { arSummary, isArSummaryLoading, getArSummary } = useAppContext();
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = async () => {
    setIsOpen(true);
    await getArSummary();
  };

  return (
    <section id="ar-mode" className="text-center">
        <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight">Enter Your Smart Space</h2>
        <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-foreground">
            Display important information directly in your environment with our simulated Augmented Reality view.
        </p>
      <div className="mt-6">
        <Button size="lg" onClick={handleOpen}>
          <View className="mr-2 h-4 w-4" />
          Show AR Summary
        </Button>
      </div>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="bg-primary/80 text-primary-foreground border-accent/50 backdrop-blur-md max-w-md w-[90vw] p-8 rounded-2xl shadow-2xl shadow-accent/20">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-center">AR Summary</DialogTitle>
            <DialogDescription className="text-center text-primary-foreground/80">
              A quick overview of your home status.
            </DialogDescription>
          </DialogHeader>
          <div className="min-h-[120px] flex items-center justify-center">
            {isArSummaryLoading ? (
              <div className="flex items-center space-x-2">
                <Loader2 className="h-5 w-5 animate-spin" />
                <span>Generating summary...</span>
              </div>
            ) : (
              <p className="text-lg text-center leading-relaxed">
                {arSummary}
              </p>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
