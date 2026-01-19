
import React, { useMemo } from 'react';
import { PETS } from '../constants';
import { Pet } from '../types';

interface FavoritesProps {
  onSelectPet: (pet: Pet) => void;
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
  pets: Pet[];
}

const Favorites: React.FC<FavoritesProps> = ({ onSelectPet, favoriteIds, onToggleFavorite, pets }) => {
  const favoritePets = useMemo(() => {
    const petsToFilter = pets.length > 0 ? pets : PETS;
    return petsToFilter.filter(pet => favoriteIds.includes(pet.id));
  }, [favoriteIds, pets]);

  return (
    <div className="flex min-h-screen w-full flex-col pb-24">
      <header className="sticky top-0 z-30 flex items-center justify-between bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md px-6 py-4 border-b border-gray-100 dark:border-gray-800/50">
        <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white tracking-tight">我的喜欢</h1>
        <div className="flex size-10 items-center justify-center rounded-full bg-white dark:bg-surface-dark shadow-sm border border-gray-100 dark:border-gray-800">
          <span className="text-sm font-bold text-primary">{favoritePets.length}</span>
        </div>
      </header>

      <main className="px-6 py-6 flex flex-col gap-4">
        {favoritePets.length > 0 ? (
          favoritePets.map((pet) => (
            <div 
              key={pet.id} 
              className="group relative flex w-full overflow-hidden rounded-2xl bg-white dark:bg-surface-dark shadow-sm border border-gray-100 dark:border-gray-800 transition-all hover:shadow-md"
            >
              <div 
                onClick={() => onSelectPet(pet)}
                className="relative w-32 shrink-0 overflow-hidden cursor-pointer"
              >
                <img alt={pet.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" src={pet.image} />
              </div>
              <div className="flex flex-1 flex-col justify-between p-3.5">
                <div className="flex items-start justify-between">
                  <div onClick={() => onSelectPet(pet)} className="cursor-pointer">
                    <h3 className="font-bold text-gray-900 dark:text-white text-lg">{pet.name}</h3>
                    <p className="text-sm font-medium text-text-muted dark:text-gray-400">{pet.breed}</p>
                  </div>
                  <button 
                    onClick={() => onToggleFavorite(pet.id)}
                    className="flex size-8 shrink-0 items-center justify-center rounded-full bg-red-50 dark:bg-red-900/20 active:scale-90 transition-transform"
                  >
                    <span className="material-symbols-outlined text-red-500 text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                  </button>
                </div>
                <div className="flex items-center justify-between mt-2" onClick={() => onSelectPet(pet)}>
                  <div className="flex gap-2">
                    <span className="rounded-md bg-green-50 dark:bg-green-900/30 px-2 py-1 text-xs font-bold text-green-700 dark:text-green-400">{pet.age}</span>
                    <span className={`rounded-md px-2 py-1 text-xs font-medium flex items-center gap-1 ${pet.gender === 'female' ? 'bg-pink-50 text-pink-600 dark:bg-pink-900/20 dark:text-pink-400' : 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400'}`}>
                      <span className="material-symbols-outlined text-[12px]">{pet.gender}</span> {pet.gender === 'female' ? '女孩' : '男孩'}
                    </span>
                  </div>
                  <div className="flex items-center text-gray-400 text-xs font-medium">
                    <span className="material-symbols-outlined text-[14px] mr-0.5">location_on</span>
                    {pet.distance}
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-32 text-gray-400">
            <span className="material-symbols-outlined text-7xl mb-4 opacity-20">favorite_border</span>
            <p className="text-lg font-medium">还没有收藏的小伙伴</p>
            <p className="text-sm">快去首页看看吧</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Favorites;
