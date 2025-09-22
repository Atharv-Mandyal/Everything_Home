'use client';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

export default function HeroSection() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-image');

  return (
    <section id="home" className="text-center">
      <div className="flex flex-col items-center">
        <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tighter text-primary">
          The First Step to a Smarter Home
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          EverythingHome uses AR and AI to simplify your life. Scan items, get smart suggestions, and manage your home effortlessly.
        </p>
        <div className="mt-6">
          <Button size="lg">Get Started</Button>
        </div>
      </div>
      {heroImage && (
        <div className="mt-12 w-full max-w-5xl mx-auto">
            <div className="relative aspect-[3/2] overflow-hidden rounded-xl shadow-2xl">
                <Image
                    src={heroImage.imageUrl}
                    alt={heroImage.description}
                    fill
                    className="object-cover"
                    data-ai-hint={heroImage.imageHint}
                />
                 <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
            </div>
        </div>
      )}
    </section>
  );
}
