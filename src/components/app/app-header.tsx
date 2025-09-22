'use client';

import AppLogo from '@/components/app-logo';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useAppContext } from '@/context/app-context';
import { Mic, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';

function VoiceInputDialog() {
  const { addInventoryItem } = useAppContext();
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<'listening' | 'processing' | 'done'>('listening');

  useEffect(() => {
    if (open) {
      setStatus('listening');
      const processingTimeout = setTimeout(() => {
        setStatus('processing');
        const doneTimeout = setTimeout(() => {
          addInventoryItem('Milk');
          setStatus('done');
          const closeTimeout = setTimeout(() => setOpen(false), 1000);
          return () => clearTimeout(closeTimeout);
        }, 1500);
        return () => clearTimeout(doneTimeout);
      }, 2000);
      return () => clearTimeout(processingTimeout);
    }
  }, [open, addInventoryItem]);

  return (
    <>
      <Button variant="ghost" size="icon" onClick={() => setOpen(true)}>
        <Mic className="size-5" />
        <span className="sr-only">Use Voice</span>
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="text-center">Voice Input</DialogTitle>
            <DialogDescription className="text-center">
              {status === 'listening' && "I'm listening..."}
              {status === 'processing' && 'Processing command...'}
              {status === 'done' && 'Added "Milk" to your inventory.'}
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-center items-center h-24">
            <Mic className="size-12 text-primary animate-pulse" />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default function AppHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 flex items-center">
          <AppLogo className="size-6 text-primary" />
          <span className="ml-2 font-bold">EverythingHome</span>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <VoiceInputDialog />
          <Button>
            <Zap className="mr-2 size-4" />
            Upgrade
          </Button>
        </div>
      </div>
    </header>
  );
}
