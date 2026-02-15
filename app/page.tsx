'use client';

import { useState, useEffect, useSyncExternalStore } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dumbbell, TrendingUp, Library, MessageCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import TodayModule from '@/components/modules/TodayModule';
import ProgressModule from '@/components/modules/ProgressModule';
import LibraryModule from '@/components/modules/LibraryModule';
import AICoach from '@/components/modules/AICoach';

type TabType = 'today' | 'progress' | 'library' | 'ai';

// Custom hook for client-side only rendering
function useIsClient() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}

export default function LauchaApp() {
  const [activeTab, setActiveTab] = useState<TabType>('today');
  const [userName, setUserName] = useState('Laucha');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const isClient = useIsClient();

  useEffect(() => {
    // Load user data from localStorage
    const savedName = localStorage.getItem('laucha_user_name');
    if (savedName) setUserName(savedName);
    
    // iOS Safari viewport height fix
    const setVH = () => {
      const vh = window.innerHeight * 0.01;
      document.documentElement.style.setProperty('--vh', `${vh}px`);
    };
    setVH();
    window.addEventListener('resize', setVH);
    window.addEventListener('orientationchange', () => setTimeout(setVH, 100));
    
    return () => {
      window.removeEventListener('resize', setVH);
    };
  }, []);

  if (!isClient) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#D4FF00] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div 
      className={cn(
        "bg-black text-white flex flex-col touch-manipulation",
        !isModalOpen ? "pb-20" : ""
      )}
      style={{ 
        minHeight: 'calc(var(--vh, 1vh) * 100)',
        minHeight: '100dvh',
      }}
    >
      {/* Main Content */}
      <AnimatePresence mode="wait">
        <motion.main
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="flex-1 overflow-y-auto overflow-x-hidden"
          style={{ 
            WebkitOverflowScrolling: 'touch',
            overscrollBehavior: 'none',
          }}
        >
          {activeTab === 'today' && (
            <TodayModule 
              userName={userName} 
              onModalStateChange={setIsModalOpen}
            />
          )}
          {activeTab === 'progress' && <ProgressModule />}
          {activeTab === 'library' && <LibraryModule />}
          {activeTab === 'ai' && <AICoach />}
        </motion.main>
      </AnimatePresence>

      {/* Bottom Navigation - Hidden when modal is open */}
      {!isModalOpen && (
        <nav 
          className="fixed bottom-0 left-0 right-0 bg-[#111111]/95 backdrop-blur-lg border-t border-[#222222] z-50 safe-area-bottom"
          style={{ 
            paddingBottom: 'max(0.5rem, env(safe-area-inset-bottom))',
            WebkitBackdropFilter: 'blur(10px)',
          }}
        >
          <div className="flex justify-around items-center h-16 max-w-lg mx-auto px-2">
            <TabButton
              icon={<Dumbbell className="w-5 h-5" />}
              label="Today"
              isActive={activeTab === 'today'}
              onClick={() => setActiveTab('today')}
            />
            <TabButton
              icon={<TrendingUp className="w-5 h-5" />}
              label="Progress"
              isActive={activeTab === 'progress'}
              onClick={() => setActiveTab('progress')}
            />
            <TabButton
              icon={<Library className="w-5 h-5" />}
              label="Library"
              isActive={activeTab === 'library'}
              onClick={() => setActiveTab('library')}
            />
            <TabButton
              icon={<MessageCircle className="w-5 h-5" />}
              label="AI Coach"
              isActive={activeTab === 'ai'}
              onClick={() => setActiveTab('ai')}
            />
          </div>
        </nav>
      )}
    </div>
  );
}

function TabButton({
  icon,
  label,
  isActive,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex flex-col items-center justify-center gap-1 py-2 px-3 rounded-xl transition-all duration-200 active:scale-95',
        isActive
          ? 'text-[#D4FF00] bg-[#D4FF00]/10'
          : 'text-gray-500 active:text-gray-300'
      )}
      style={{ minHeight: '44px', minWidth: '44px' }}
    >
      {icon}
      <span className="text-xs font-medium">{label}</span>
    </button>
  );
}
