/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Heart, ExternalLink, MapPin, Eye } from 'lucide-react';
import { User } from '../types';

interface UserCardProps {
  key?: number | string;
  user: User;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
  onViewDetails: (user: User) => void;
}

export default function UserCard({ user, isFavorite, onToggleFavorite, onViewDetails }: UserCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className="group relative bg-white dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700/50 rounded-2xl p-5 shadow-sm hover:shadow-xl hover:border-blue-500/30 transition-all duration-300 overflow-hidden"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 flex items-center justify-center text-xl font-bold border border-blue-100 dark:border-blue-800">
          {user.name.charAt(0)}
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(user.id);
          }}
          className={`p-2.5 rounded-full transition-all duration-300 ${
            isFavorite 
              ? 'bg-red-50 text-red-500 dark:bg-red-900/20' 
              : 'bg-zinc-50 text-zinc-400 hover:text-red-500 dark:bg-zinc-800'
          }`}
        >
          <Heart size={18} fill={isFavorite ? 'currentColor' : 'none'} className={isFavorite ? 'scale-110' : ''} />
        </button>
      </div>

      <div className="mb-4">
        <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 truncate group-hover:text-blue-600 transition-colors">
          {user.name}
        </h3>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 font-medium truncate mb-2">
          @{user.username}
        </p>
        <div className="flex items-center gap-1.5 text-xs text-zinc-400 dark:text-zinc-500 uppercase tracking-tighter">
          <MapPin size={12} className="text-blue-500" />
          <span>{user.address.city}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 mt-auto">
        <button
          onClick={() => onViewDetails(user)}
          className="flex items-center justify-center gap-2 py-2.5 px-3 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 rounded-lg text-xs font-bold transition-colors"
        >
          <Eye size={14} />
          Batafsil
        </button>
        <button
          onClick={() => window.open(`https://${user.website}`, '_blank')}
          className="flex items-center justify-center gap-2 py-2.5 px-3 bg-blue-50 dark:bg-blue-900/10 hover:bg-blue-100 dark:hover:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg text-xs font-bold transition-colors"
        >
          <ExternalLink size={14} />
          Saytga
        </button>
      </div>
    </motion.div>
  );
}
