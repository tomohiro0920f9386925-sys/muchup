'use client';

import { motion, useMotionValue, useTransform } from 'framer-motion';
import { User } from '@/types';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import Image from 'next/image';

interface SwipeCardProps {
  user: User;
  onSwipe: (direction: 'left' | 'right') => void;
}

export function SwipeCard({ user, onSwipe }: SwipeCardProps) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-25, 25]);
  const opacity = useTransform(x, [-200, -150, 0, 150, 200], [0, 1, 1, 1, 0]);
  
  const likeOpacity = useTransform(x, [50, 150], [0, 1]);
  const nopeOpacity = useTransform(x, [-50, -150], [0, 1]);

  const handleDragEnd = (event: any, info: any) => {
    if (info.offset.x > 100) {
      onSwipe('right');
    } else if (info.offset.x < -100) {
      onSwipe('left');
    }
  };

  return (
    <motion.div
      style={{ x, rotate, opacity, position: 'absolute', inset: '0' }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      whileTap={{ scale: 1.05 }}
      className="cursor-grab active:cursor-grabbing"
    >
      <Card className="w-full h-full overflow-hidden border-none shadow-2xl relative group">
        {/* Indicators */}
        <motion.div 
          style={{ opacity: likeOpacity }}
          className="absolute top-8 left-8 z-20 border-4 border-green-500 text-green-500 font-black text-4xl px-4 py-2 rounded-xl rotate-[-20deg]"
        >
          LIKE
        </motion.div>
        <motion.div 
          style={{ opacity: nopeOpacity }}
          className="absolute top-8 right-8 z-20 border-4 border-red-500 text-red-500 font-black text-4xl px-4 py-2 rounded-xl rotate-[20deg]"
        >
          NOPE
        </motion.div>

        {/* Image */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
        <img
          src={user.avatar}
          alt={user.username}
          className="w-full h-full object-cover pointer-events-none"
        />

        {/* Info */}
        <div className="absolute bottom-0 left-0 right-0 p-6 z-20 text-white">
          <div className="flex items-baseline gap-2 mb-2">
            <h2 className="text-3xl font-bold">{user.username}</h2>
            <span className="text-2xl opacity-90">{user.age}</span>
          </div>
          <p className="text-sm line-clamp-2 opacity-80 mb-4">{user.bio}</p>
          <div className="flex flex-wrap gap-2">
            {user.hobbies.map(hobby => (
              <Badge key={hobby} variant="secondary" className="bg-white/20 text-white hover:bg-white/30 border-none backdrop-blur-sm">
                {hobby}
              </Badge>
            ))}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
