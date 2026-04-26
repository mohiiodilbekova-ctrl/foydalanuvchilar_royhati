/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Map, Heart, Loader2, Filter } from 'lucide-react';
import UserCard from './UserCard';
import UserModal from './UserModal';
import { User } from '../types';

export default function UserListApp() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [favorites, setFavorites] = useState<number[]>(() => {
    const saved = localStorage.getItem('user_nx_favorites');
    return saved ? JSON.parse(saved) : [];
  });
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const data = await response.json();
        setUsers(data);
      } catch (error) {
        console.error('Error fetching users:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  useEffect(() => {
    localStorage.setItem('user_nx_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const cities = useMemo(() => {
    return Array.from(new Set(users.map(u => u.address.city))).sort();
  }, [users]);

  const filteredUsers = useMemo(() => {
    return users.filter(user => {
      const matchesSearch = user.name.toLowerCase().includes(search.toLowerCase()) || 
                          user.username.toLowerCase().includes(search.toLowerCase());
      const matchesCity = selectedCity === '' || user.address.city === selectedCity;
      return matchesSearch && matchesCity;
    });
  }, [users, search, selectedCity]);

  const toggleFavorite = (id: number) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fId => fId !== id) : [...prev, id]
    );
  };

  if (loading) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        >
          <Loader2 size={40} className="text-blue-600" />
        </motion.div>
      </div>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-4 py-8 md:py-12">
      {/* Header Section */}
      <section className="mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-black text-zinc-900 dark:text-zinc-50 mb-3 tracking-tighter">
              USER<span className="text-blue-600">NEXUS</span>
            </h1>
            <p className="text-zinc-500 dark:text-zinc-400 font-medium">
              Xalqaro foydalanuvchilar katalogi va boshqaruv tizimi
            </p>
          </div>
          <div className="bg-white dark:bg-zinc-800 px-6 py-4 rounded-2xl shadow-sm border border-zinc-100 dark:border-zinc-700 flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Heart size={20} className="text-red-500" fill="currentColor" />
              <span className="text-2xl font-black text-zinc-900 dark:text-zinc-100">{favorites.length}</span>
            </div>
            <div className="h-8 w-px bg-zinc-100 dark:bg-zinc-700" />
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">Saralanganlar</span>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={20} />
            <input
              type="text"
              placeholder="Ism yoki foydalanuvchi nomi bo'yicha qidirish..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white dark:bg-zinc-800 border-2 border-zinc-100 dark:border-zinc-700 rounded-2xl py-4 pl-12 pr-6 focus:border-blue-500 outline-none transition-all text-zinc-800 dark:text-zinc-200 font-medium shadow-sm"
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none" size={18} />
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="w-full bg-white dark:bg-zinc-800 border-2 border-zinc-100 dark:border-zinc-700 rounded-2xl py-4 pl-12 pr-10 focus:border-blue-500 outline-none transition-all text-zinc-800 dark:text-zinc-200 font-medium shadow-sm appearance-none cursor-pointer"
            >
              <option value="">Barcha shaharlar</option>
              {cities.map(city => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-400">
              <Map size={18} />
            </div>
          </div>
        </div>
      </section>

      {/* Grid Section */}
      <motion.section 
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredUsers.length > 0 ? (
            filteredUsers.map((user) => (
              <UserCard
                key={user.id}
                user={user}
                isFavorite={favorites.includes(user.id)}
                onToggleFavorite={toggleFavorite}
                onViewDetails={setSelectedUser}
              />
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="col-span-full py-20 text-center"
            >
              <div className="inline-block p-6 bg-zinc-50 dark:bg-zinc-800 rounded-full mb-4">
                <Search size={48} className="text-zinc-300 mx-auto" />
              </div>
              <h3 className="text-xl font-bold text-zinc-800 dark:text-zinc-200 mb-2">Ma'lumot topilmadi</h3>
              <p className="text-zinc-500">Qidiruv parametrlarini o'zgartirib ko'ring</p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.section>

      {/* Persistence Info (Mobile) */}
      <footer className="mt-20 pt-8 border-t border-zinc-100 dark:border-zinc-800 flex flex-col items-center justify-center gap-4 text-center">
        <div className="flex items-center gap-x-2 text-xs font-bold text-zinc-400 uppercase tracking-widest">
          <span>Local Storage Active</span>
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
        </div>
        <p className="text-zinc-500 text-sm max-w-md italic">
          Barcha saralangan foydalanuvchilar qurilmangiz xotirasida saqlanmoqda
        </p>
      </footer>

      {/* Modal */}
      <UserModal
        user={selectedUser}
        onClose={() => setSelectedUser(null)}
      />
    </main>
  );
}
