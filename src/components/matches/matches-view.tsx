'use client';

import { useState, useEffect } from 'react';
import { Match, User } from '@/types';
import { matchService } from '@/services/match.service';
import { profileService } from '@/services/profile.service';
import { Card } from '@/components/ui/card';
import { Heart, MessageCircle } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { ChatView } from './chat-view';

export function MatchesView() {
  const { user: currentUser } = useAuth();
  const [matches, setMatches] = useState<{ match: Match; user: User }[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeChat, setActiveChat] = useState<{ matchId: string; otherUser: User } | null>(null);

  useEffect(() => {
    const loadMatches = async () => {
      if (!currentUser) return;
      try {
        const data = await matchService.getMatches(currentUser.id);
        const profiles = await profileService.getProfiles();
        
        const enrichedMatches = data.map(match => {
          const otherUserId = match.userIds.find(id => id !== currentUser.id);
          const otherUser = profiles.find(u => u.id === otherUserId);
          return { match, user: otherUser! };
        }).filter(m => m.user);

        setMatches(enrichedMatches);
      } catch (error) {
        console.error('Failed to load matches:', error);
      } finally {
        setLoading(false);
      }
    };
    loadMatches();
  }, [currentUser]);

  if (activeChat && currentUser) {
    return (
      <ChatView 
        matchId={activeChat.matchId}
        otherUser={activeChat.otherUser}
        currentUser={currentUser}
        onBack={() => setActiveChat(null)}
      />
    );
  }

  if (loading) return null;

  return (
    <div className="p-6">
      <div className="flex items-center gap-2 mb-6">
        <Heart className="w-6 h-6 text-primary fill-current" />
        <h2 className="text-2xl font-bold tracking-tight">マッチ一覧</h2>
        <span className="bg-primary/10 text-primary px-2 py-0.5 rounded-full text-xs font-bold">
          {matches.length}
        </span>
      </div>

      {matches.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center opacity-50">
          <div className="p-4 bg-muted rounded-full mb-4">
            <Heart className="w-12 h-12" />
          </div>
          <p className="font-medium">まだマッチした友達がいません</p>
          <p className="text-xs">どんどんスワイプして見つけましょう！</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {matches.map(({ match, user }) => (
            <Card 
              key={match.id} 
              className="overflow-hidden border-none shadow-sm group cursor-pointer"
              onClick={() => setActiveChat({ matchId: match.id, otherUser: user })}
            >
              <div className="relative aspect-[3/4]">
                <img 
                  src={user.avatar} 
                  alt={user.username} 
                  className="w-full h-full object-cover transition-transform group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-2 left-2 right-2 flex justify-between items-center text-white">
                  <div>
                    <p className="font-bold text-sm leading-tight">{user.username}</p>
                    <p className="text-[10px] opacity-80">{user.age}歳</p>
                  </div>
                  <div className="p-1.5 bg-primary rounded-full shadow-lg">
                    <MessageCircle className="w-3.5 h-3.5 fill-current" />
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
