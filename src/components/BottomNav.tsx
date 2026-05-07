import { motion } from 'motion/react';
import { Home, ClipboardList, ShoppingBag, Wallet, User } from 'lucide-react';
import { cn } from '../lib/utils';

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'orders', icon: ClipboardList, label: 'Orders' },
    { id: 'discovery', icon: ShoppingBag, label: 'EZIGBO', special: true },
    { id: 'earnings', icon: Wallet, label: 'Earnings' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-gray-100 flex justify-around items-end pb-4 pt-2 px-2 z-50">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;

        if (tab.special) {
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className="relative -top-7 flex flex-col items-center"
            >
              <div className={cn(
                "w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 shadow-xl border-4 border-white",
                isActive ? "bg-accent scale-110" : "bg-primary"
              )}>
                 <ShoppingBag className="w-6 h-6 text-white" />
              </div>
              <span className={cn(
                "text-[10px] mt-1 font-bold",
                isActive ? "text-accent" : "text-primary"
              )}>
                {tab.label}
              </span>
            </button>
          );
        }

        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className="flex flex-col items-center space-y-1 w-16 transition-all duration-200 active:scale-90"
          >
            <Icon className={cn(
              "w-6 h-6 transition-colors",
              isActive ? "text-primary fill-primary/10" : "text-gray-400"
            )} />
            <span className={cn(
              "text-[10px] font-bold",
              isActive ? "text-primary" : "text-gray-400"
            )}>
              {tab.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
