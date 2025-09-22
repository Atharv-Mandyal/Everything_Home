import AppHeader from '@/components/app/app-header';
import AppFooter from '@/components/app/app-footer';
import HeroSection from '@/components/app/hero-section';
import InventoryManager from '@/components/app/inventory-manager';
import TaskManager from '@/components/app/task-manager';
import ArDisplay from '@/components/app/ar-display';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <AppHeader />
      <main className="flex-1 container mx-auto px-4 py-8 md:py-16 space-y-24 md:space-y-32">
        <HeroSection />
        <InventoryManager />
        <TaskManager />
        <ArDisplay />
      </main>
      <AppFooter />
    </div>
  );
}
