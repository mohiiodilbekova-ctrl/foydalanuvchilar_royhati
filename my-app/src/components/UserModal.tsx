/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { X, MapPin, Globe, Phone, Mail, Building2 } from 'lucide-react';
import { User } from '../types';

interface UserModalProps {
  user: User | null;
  onClose: () => void;
}

export default function UserModal({ user, onClose }: UserModalProps) {
  if (!user) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 md:p-8"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white dark:bg-zinc-900 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl border border-zinc-200 dark:border-zinc-800"
        >
          <div className="relative h-32 bg-gradient-to-r from-blue-600 to-indigo-600">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors text-white"
            >
              <X size={20} />
            </button>
          </div>

          <div className="px-8 pb-8 -mt-12">
            <div className="flex flex-col md:flex-row md:items-end gap-6 mb-8">
              <div className="w-24 h-24 rounded-2xl bg-white dark:bg-zinc-800 border-4 border-white dark:border-zinc-900 shadow-lg flex items-center justify-center text-3xl font-bold text-blue-600">
                {user.name.charAt(0)}
              </div>
              <div className="flex-1">
                <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 mb-1">{user.name}</h2>
                <p className="text-zinc-500 dark:text-zinc-400 font-medium">@{user.username}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
              <section className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 dark:text-zinc-500">Contact Details</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-zinc-600 dark:text-zinc-300">
                    <Mail size={16} className="text-blue-500" />
                    <span>{user.email}</span>
                  </div>
                  <div className="flex items-center gap-3 text-zinc-600 dark:text-zinc-300">
                    <Phone size={16} className="text-blue-500" />
                    <span>{user.phone}</span>
                  </div>
                  <div className="flex items-center gap-3 text-zinc-600 dark:text-zinc-300">
                    <Globe size={16} className="text-blue-500" />
                    <a 
                      href={`https://${user.website}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="hover:text-blue-600 underline transition-colors"
                    >
                      {user.website}
                    </a>
                  </div>
                </div>
              </section>

              <section className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 dark:text-zinc-500">Location & Work</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3 text-zinc-600 dark:text-zinc-300">
                    <MapPin size={16} className="text-blue-500 mt-0.5" />
                    <span>
                      {user.address.street}, {user.address.suite}<br />
                      {user.address.city}, {user.address.zipcode}
                    </span>
                  </div>
                  <div className="flex items-start gap-3 text-zinc-600 dark:text-zinc-300">
                    <Building2 size={16} className="text-blue-500 mt-0.5" />
                    <div>
                      <span className="font-semibold">{user.company.name}</span>
                      <p className="text-xs opacity-70 italic">{user.company.catchPhrase}</p>
                    </div>
                  </div>
                </div>
              </section>
            </div>
            
            <div className="mt-8 pt-8 border-t border-zinc-100 dark:border-zinc-800">
              <button
                onClick={() => window.open(`https://${user.website}`, '_blank')}
                className="w-full py-4 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 rounded-xl font-bold hover:opacity-90 transition-all flex items-center justify-center gap-2 group"
              >
                Vebsaytga o'tish
                <Globe size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
