
import React, { useState, useMemo } from 'react';
import { PETS } from '../constants';
import { Pet } from '../types';

interface HomeProps {
  onSelectPet: (pet: Pet) => void;
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
  pets: Pet[];
}

const CATEGORIES = [
  { name: '全部', emoji: '🐾' },
  { name: '狗狗', emoji: '🐶' },
  { name: '猫咪', emoji: '🐱' },
];

const Home: React.FC<HomeProps> = ({ onSelectPet, favoriteIds, onToggleFavorite, pets }) => {
  const [selectedCategory, setSelectedCategory] = useState('全部');

  const filteredPets = useMemo(() => {
    const petsToFilter = pets.length > 0 ? pets : PETS;
    if (selectedCategory === '全部') return petsToFilter;
    return petsToFilter.filter(pet => pet.category === selectedCategory);
  }, [selectedCategory, pets]);

  return (
    <div className="flex flex-col pb-24">
      {/* Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md px-6 py-4">
        <div className="flex items-center gap-2 cursor-pointer group">
          <span className="material-symbols-outlined text-primary group-hover:animate-bounce">location_on</span>
          <div className="flex flex-col">
            <span className="text-xs font-medium text-text-sub dark:text-gray-400">当前位置</span>
            <span className="text-sm font-bold text-gray-900 dark:text-white">上海市</span>
          </div>
        </div>
        <button className="relative flex size-10 items-center justify-center rounded-full bg-white dark:bg-surface-dark shadow-sm border border-gray-100 dark:border-gray-800">
          <span className="material-symbols-outlined text-gray-900 dark:text-white">notifications</span>
          <span className="absolute top-2.5 right-2.5 size-2 rounded-full bg-red-500 border border-white dark:border-surface-dark"></span>
        </button>
      </header>

      {/* Greeting */}
      <section className="px-6 pt-2 pb-4">
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
          你好，两足兽！ <span className="inline-block animate-wave origin-[70%_70%]">👋</span>
        </h1>
        <p className="text-text-muted dark:text-gray-400 font-medium mt-1">今天就开始寻找你的新伙伴吧。</p>
      </section>

      {/* Search */}
      <section className="px-6 pb-6">
        <div className="flex w-full items-center gap-2 rounded-2xl bg-white dark:bg-surface-dark p-2 shadow-sm border border-gray-100 dark:border-gray-800">
          <span className="material-symbols-outlined ml-2 text-text-muted dark:text-gray-400">search</span>
          <input 
            className="flex-1 border-none bg-transparent p-2 text-base font-medium placeholder:text-gray-400 focus:ring-0 dark:text-white" 
            placeholder="搜索品种、年龄..." 
            type="text"
          />
          <button className="flex size-10 items-center justify-center rounded-xl bg-primary text-black transition-transform active:scale-95">
            <span className="material-symbols-outlined">tune</span>
          </button>
        </div>
      </section>

      {/* Categories - Simplified to 3 buttons as requested */}
      <section className="w-full pb-6" style={{ padding: '0 0.3rem' }}>
        <div className="flex w-full gap-3 overflow-x-auto px-6 no-scrollbar pb-2 snap-x scroll-smooth">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.name;
            return (
              <button 
                key={cat.name}
                onClick={() => setSelectedCategory(cat.name)}
                className={`flex h-12 shrink-0 items-center gap-2 rounded-full px-6 transition-all active:scale-95 snap-start border ${
                  isActive 
                  ? 'bg-primary text-black font-bold shadow-glow border-primary' 
                  : 'bg-white dark:bg-surface-dark border-gray-100 dark:border-gray-800 text-gray-600 dark:text-gray-300 font-medium'
                }`}
              >
                <span className="text-lg">{cat.emoji}</span>
                <span className="whitespace-nowrap">{cat.name}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Pet Grid */}
      <section className="flex-1 px-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            {selectedCategory === '全部' ? '附近的伙伴' : `${selectedCategory} 列表`}
          </h2>
          <button 
            onClick={() => setSelectedCategory('全部')}
            className="text-sm font-bold text-primary hover:text-green-400 transition-colors"
          >
            查看全部
          </button>
        </div>
        
        {filteredPets.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 animate-in fade-in duration-300">
            {filteredPets.map((pet) => {
              const isFav = favoriteIds.includes(pet.id);
              return (
                <div 
                  key={pet.id}
                  className="group relative flex flex-col overflow-hidden rounded-2xl bg-white dark:bg-surface-dark shadow-sm border border-gray-100 dark:border-gray-800 transition-all hover:shadow-md"
                >
                  <div 
                    onClick={() => onSelectPet(pet)}
                    className="relative aspect-[4/5] w-full overflow-hidden cursor-pointer"
                  >
                    <img 
                      alt={pet.name} 
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" 
                      src={pet.image} 
                    />
                    <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/60 to-transparent p-3 pt-12">
                      <div className="flex items-center gap-1 text-white/90">
                        <span className="material-symbols-outlined text-[16px]">location_on</span>
                        <span className="text-xs font-medium">{pet.distance}</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Heart Icon Button */}
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFavorite(pet.id);
                    }}
                    className={`absolute right-3 top-3 flex size-8 items-center justify-center rounded-full backdrop-blur-md transition-all active:scale-90 z-10 ${
                      isFav ? 'bg-red-500 text-white shadow-md' : 'bg-white/20 text-white hover:bg-white/40'
                    }`}
                  >
                    <span 
                      className="material-symbols-outlined text-[20px]"
                      style={{ fontVariationSettings: `'FILL' ${isFav ? 1 : 0}` }}
                    >
                      favorite
                    </span>
                  </button>

                  <div className="p-3" onClick={() => onSelectPet(pet)}>
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-gray-900 dark:text-white text-lg truncate flex-1 mr-1">{pet.name}</h3>
                      <span className={`material-symbols-outlined text-[20px] shrink-0 ${pet.gender === 'female' ? 'text-pink-400' : 'text-blue-400'}`}>
                        {pet.gender === 'female' ? 'female' : 'male'}
                      </span>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <span className="rounded-md bg-green-50 dark:bg-green-900/30 px-2 py-1 text-xs font-bold text-green-700 dark:text-green-400">{pet.age}</span>
                      <span className="rounded-md bg-gray-100 dark:bg-gray-800 px-2 py-1 text-xs font-medium text-gray-500 dark:text-gray-400 truncate max-w-[80px]">{pet.breed}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <span className="material-symbols-outlined text-6xl mb-2">search_off</span>
            <p>该分类下暂无小伙伴</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
