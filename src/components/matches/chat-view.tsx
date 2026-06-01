'use client';

import { useState, useEffect, useRef } from 'react';
import { User, Message } from '@/types';
import { chatService } from '@/services/chat.service';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowLeft, Send } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface ChatViewProps {
  matchId: string;
  otherUser: User;
  currentUser: User;
  onBack: () => void;
}

export function ChatView({ matchId, otherUser, currentUser, onBack }: ChatViewProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadMessages = async () => {
      try {
        const data = await chatService.getMessages(matchId);
        setMessages(data);
      } catch (error) {
        console.error('Failed to load messages:', error);
      } finally {
        setLoading(false);
      }
    };

    loadMessages();

    // Subscribe to new messages
    const subscription = chatService.subscribeToMessages(matchId, (newMessage) => {
      setMessages(prev => {
        if (prev.find(m => m.id === newMessage.id)) return prev;
        return [...prev, newMessage];
      });
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [matchId]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!inputText.trim()) return;

    const text = inputText;
    setInputText('');

    try {
      await chatService.sendMessage(matchId, currentUser.id, text);
    } catch (error) {
      console.error('Failed to send message:', error);
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 dark:bg-slate-950">
      {/* Chat Header */}
      <div className="p-4 border-b bg-background flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={onBack} className="rounded-full">
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <Avatar className="w-8 h-8">
          <AvatarImage src={otherUser.avatar} />
          <AvatarFallback>{otherUser.username[0]}</AvatarFallback>
        </Avatar>
        <span className="font-bold">{otherUser.username}</span>
      </div>

      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-4"
      >
        {messages.map((m) => (
          <div 
            key={m.id}
            className={cn(
              "flex flex-col max-w-[80%]",
              m.senderId === currentUser.id ? "ml-auto items-end" : "mr-auto items-start"
            )}
          >
            <div 
              className={cn(
                "px-4 py-2 rounded-2xl text-sm",
                m.senderId === currentUser.id 
                  ? "bg-primary text-white rounded-tr-none" 
                  : "bg-white dark:bg-slate-800 border rounded-tl-none"
              )}
            >
              {m.content}
            </div>
            <span className="text-[10px] text-muted-foreground mt-1 px-1">
              {new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="p-4 bg-background border-t">
        <div className="flex gap-2">
          <Input 
            placeholder="メッセージを入力..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            className="rounded-full"
          />
          <Button size="icon" className="rounded-full shrink-0" onClick={handleSend}>
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
