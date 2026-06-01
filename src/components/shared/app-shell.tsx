'use client';

import React, { useState } from 'react';
import { Home, Heart, Settings, ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';
import { AdminView } from '@/components/admin/admin-view';
import { MatchesView } from '@/components/matches/matches-view';
import { SettingsView } from '@/components/shared/settings-view';
import { HomeView } from '@/components/home/home-view';

type View = 'home' | 'matches' | 'settings' | 'admin';

export function AppShell({ children }: { children?: React.ReactNode }) {
  const [activeView, setActiveView] = useState<View>('home');

  const renderView = () => {
    switch (activeView) {
      case 'home': return <HomeView />;
      case 'matches': return <MatchesView />;
      case 'settings': return <SettingsView />;
      case 'admin': return <AdminView />;
      default: return <HomeView />;
    }
  };

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-background border-x shadow-xl relative overflow-hidden">
      {/* Header */}
      <header className="p-4 border-b flex justify-between items-center bg-background/80 backdrop-blur-md sticky top-0 z-10">
        <h1 className="text-xl font-bold italic tracking-tighter text-primary">MuchApp</h1>
        {activeView === 'home' && (
          <button 
            onClick={() => setActiveView('admin')}
            className="p-2 hover:bg-muted rounded-full transition-colors"
          >
            <ShieldCheck className="w-5 h-5 text-muted-foreground" />
          </button>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-20">
        {renderView()}
      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto border-t bg-background/80 backdrop-blur-md p-2 flex justify-around items-center z-10">
        <NavButton 
          active={activeView === 'home'} 
          onClick={() => setActiveView('home')} 
          icon={Home} 
          label="ホーム" 
        />
        <NavButton 
          active={activeView === 'matches'} 
          onClick={() => setActiveView('matches')} 
          icon={Heart} 
          label="マッチ" 
        />
        <NavButton 
          active={activeView === 'settings'} 
          onClick={() => setActiveView('settings')} 
          icon={Settings} 
          label="設定" 
        />
      </nav>
    </div>
  );
}

function NavButton({ 
  active, 
  onClick, 
  icon: Icon, 
  label 
}: { 
  active: boolean; 
  onClick: () => void; 
  icon: React.ElementType;
  label: string;
}) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex flex-col items-center p-2 rounded-lg transition-colors w-16",
        active ? "text-primary" : "text-muted-foreground hover:bg-muted"
      )}
    >
      <Icon className="w-6 h-6" />
      <span className="text-[10px] mt-1 font-medium">{label}</span>
    </button>
  );
}
