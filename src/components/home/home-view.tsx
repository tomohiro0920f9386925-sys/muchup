'use client';

import { useState, useEffect } from 'react';
import { User } from '@/types';
import { profileService } from '@/services/profile.service';
import { SwipeCard } from './swipe-card';
import { AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { X, Heart, RefreshCw } from 'lucide-react';
import { matchService } from '@/services/match.service';
import { toast } from 'sonner';
import { MatchModal } from '../matches/match-modal';
import { useAuth } from '@/hooks/use-auth';

export function HomeView() {
  const { user } = useAuth();
  const [profiles, setProfiles] = useState<User[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lastMatch, setLastMatch] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProfiles = async () => {
      try {
        const data = await profileService.getProfiles(user?.id);
        setProfiles(data);
      } catch (error) {
        toast.error('プロフィールの取得に失敗しました');
      } finally {
        setLoading(false);
      }
    };
    loadProfiles();
  }, [user]);

  const handleSwipe = async (direction: 'left' | 'right') => {
    if (currentIndex >= profiles.length || !user) return;

    const targetUser = profiles[currentIndex];
    
    if (direction === 'right') {
      try {
        const isMatch = await matchService.like(user.id, targetUser.id);
        if (isMatch) {
          setLastMatch(targetUser);
        }
      } catch (error) {
        toast.error('アクションに失敗しました');
      }
    }

    setCurrentIndex(prev => prev + 1);
  };

  const currentProfile = profiles[currentIndex];

  if (loading) return (
    <div className="flex items-center justify-center h-full">
      <RefreshCw className="w-8 h-8 animate-spin text-primary opacity-50" />
    </div>
  );

  return (
    <div className="flex flex-col items-center justify-center h-full p-4 overflow-hidden relative">
      <div className="w-full max-w-sm aspect-[3/4] relative">
        <AnimatePresence>
          {currentIndex < profiles.length ? (
            <SwipeCard
              key={currentProfile.id}
              user={currentProfile}
              onSwipe={handleSwipe}
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 bg-muted/30 rounded-3xl border-2 border-dashed">
              <RefreshCw className="w-12 h-12 text-muted-foreground mb-4 opacity-50" />
              <h3 className="text-xl font-semibold mb-2">もう誰もいません</h3>
              <p className="text-muted-foreground text-sm">
                新しい友達が登録されるまで待ちましょう！
              </p>
              <Button 
                variant="outline" 
                className="mt-6"
                onClick={() => setCurrentIndex(0)}
              >
                最初から見る
              </Button>
            </div>
          )}
        </AnimatePresence>
      </div>

      {currentIndex < profiles.length && (
        <div className="flex gap-6 mt-8">
          <Button
            size="lg"
            variant="outline"
            className="rounded-full w-16 h-16 p-0 border-red-200 hover:bg-red-50 dark:hover:bg-red-950 text-red-500 shadow-lg"
            onClick={() => handleSwipe('left')}
          >
            <X className="w-8 h-8" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="rounded-full w-16 h-16 p-0 border-green-200 hover:bg-green-50 dark:hover:bg-green-950 text-green-500 shadow-lg"
            onClick={() => handleSwipe('right')}
          >
            <Heart className="w-8 h-8 fill-current" />
          </Button>
        </div>
      )}

      {lastMatch && user && (
        <MatchModal 
          user={lastMatch} 
          currentUser={user}
          onClose={() => setLastMatch(null)} 
        />
      )}
    </div>
  );
}
