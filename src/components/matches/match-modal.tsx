'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { User } from '@/types';
import { Button } from '@/components/ui/button';
import { Heart, X } from 'lucide-react';

interface MatchModalProps {
  user: User;
  currentUser: User;
  onClose: () => void;
}

export function MatchModal({ user, currentUser, onClose }: MatchModalProps) {
  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/90 backdrop-blur-sm"
          onClick={onClose}
        />
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.5, opacity: 0 }}
          className="relative w-full max-w-sm bg-gradient-to-b from-primary/20 to-background rounded-3xl p-8 text-center border shadow-2xl overflow-hidden"
        >
          <div className="absolute top-4 right-4">
            <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full text-white/50">
              <X className="w-6 h-6" />
            </Button>
          </div>

          <div className="mb-8 flex justify-center items-center gap-4 relative">
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="w-24 h-24 rounded-full border-4 border-primary overflow-hidden shadow-xl"
            >
              <img src={currentUser.avatar} alt="Me" className="w-full h-full" />
            </motion.div>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.5 }}
              className="z-10 bg-primary p-3 rounded-full text-white"
            >
              <Heart className="w-8 h-8 fill-current" />
            </motion.div>
            <motion.div
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="w-24 h-24 rounded-full border-4 border-primary overflow-hidden shadow-xl"
            >
              <img src={user.avatar} alt={user.username} className="w-full h-full" />
            </motion.div>
          </div>

          <h2 className="text-4xl font-black italic text-primary mb-2 tracking-tighter italic">IT&apos;S A MATCH!</h2>
          <p className="text-muted-foreground mb-8">
            <span className="font-bold text-foreground">{user.username}</span> さんとマッチしました！
          </p>

          <div className="space-y-4">
            <Button className="w-full h-12 text-lg rounded-full font-bold">
              メッセージを送る
            </Button>
            <Button variant="outline" className="w-full h-12 text-lg rounded-full font-bold" onClick={onClose}>
              スワイプを続ける
            </Button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
