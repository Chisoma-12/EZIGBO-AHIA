import { useState } from 'react';
import BottomNav from './components/BottomNav';
import BuyerHome from './components/BuyerHome';
import DiscoveryFeed from './components/DiscoveryFeed';
import { AnimatePresence, motion } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <BuyerHome key="home" />;
      case 'discovery':
        return <DiscoveryFeed key="discovery" />;
      case 'orders':
        return <MockPlaceholder title="My Orders" icon="📋" description="Your local and inter-city orders will appear here." />;
      case 'earnings':
        return <MockPlaceholder title="My Earnings" icon="💰" description="Track your sales and withdrawal history." />;
      case 'profile':
        return <MockPlaceholder title="My Profile" icon="👤" description="Manage your verified marketplace profile." />;
      default:
        return <BuyerHome />;
    }
  };

  return (
    <div className="min-h-screen bg-white max-w-md mx-auto relative shadow-[0_0_100px_rgba(0,135,81,0.1)] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          transition={{ duration: 0.2 }}
        >
          {renderContent()}
        </motion.div>
      </AnimatePresence>

      {(activeTab !== 'discovery') && (
        <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
      )}
      
      {/* Small Close button for Feed mode since it's full screen */}
      {activeTab === 'discovery' && (
        <button 
          onClick={() => setActiveTab('home')}
          className="fixed top-8 left-6 z-[60] text-white bg-white/10 p-2 rounded-full backdrop-blur-lg"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      )}
    </div>
  );
}

function MockPlaceholder({ title, icon, description }: { title: string; icon: string; description: string }) {
  return (
    <div className="h-[100vh] flex flex-col items-center justify-center p-8 text-center">
      <div className="text-6xl mb-6 grayscale opacity-20">{icon}</div>
      <h2 className="text-2xl font-bold mb-2">{title}</h2>
      <p className="text-gray-500 text-sm">{description}</p>
      <button className="mt-8 border border-primary/20 bg-primary/5 text-primary px-8 py-3 rounded-2xl font-bold text-sm">
        Start Exploring
      </button>
    </div>
  );
}

