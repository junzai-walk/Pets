
import React from 'react';
import { Pet } from '../types';

interface PetDetailProps {
  pet: Pet;
  onBack: () => void;
  onApply: () => void;
  onConsult: (partner: { id?: string; name: string; avatar: string }) => void;
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
}

const PetDetail: React.FC<PetDetailProps> = ({ pet, onBack, onApply, onConsult, isFavorite = false, onToggleFavorite }) => {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark pb-32">
      {/* Hero Header */}
      <div className="relative h-[45vh] w-full shrink-0">
        <img alt={pet.name} className="h-full w-full object-cover" src={pet.image} />
        <div className="absolute top-0 left-0 w-full p-4 flex items-center justify-between z-10">
          <button 
            onClick={onBack}
            className="flex size-10 items-center justify-center rounded-full bg-black/20 backdrop-blur-md text-white transition-transform active:scale-90"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <button 
            onClick={onToggleFavorite}
            className={`flex size-10 items-center justify-center rounded-full backdrop-blur-md transition-all active:scale-90 ${
              isFavorite ? 'bg-red-500 text-white' : 'bg-black/20 text-white'
            }`}
          >
            <span 
              className="material-symbols-outlined" 
              style={{ fontVariationSettings: `'FILL' ${isFavorite ? 1 : 0}` }}
            >
              favorite
            </span>
          </button>
        </div>
      </div>

      {/* Info Card Overlay */}
      <div className="relative -mt-8 flex flex-1 flex-col rounded-t-[32px] bg-white dark:bg-surface-dark px-6 pt-6 shadow-soft">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-3xl font-black text-gray-900 dark:text-white">{pet.name}</h1>
          <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>pets</span>
          </div>
        </div>
        
        <div className="flex items-center gap-1 text-text-muted dark:text-gray-400 mb-6">
          <span className="material-symbols-outlined text-primary text-[18px]">location_on</span>
          <span className="text-sm font-medium">上海市, 徐汇区 ({pet.distance})</span>
        </div>

        {/* Badges */}
        <div className="flex flex-wrap gap-2 mb-8">
          {pet.traits?.map((trait) => (
            <span key={trait} className="rounded-full bg-green-50 dark:bg-green-900/20 px-4 py-1.5 text-xs font-bold text-green-600 border border-green-100 dark:border-green-800/30">
              {trait}
            </span>
          ))}
        </div>

        {/* Specs Grid */}
        <div className="grid grid-cols-4 gap-3 mb-8">
          {[
            { label: '年龄', value: pet.age, icon: 'cake', color: 'green' },
            { label: '性别', value: pet.gender === 'male' ? '公' : '母', icon: pet.gender, color: 'blue' },
            { label: '品种', value: pet.breed.substring(0, 2), icon: 'category', color: 'purple' },
            { label: '体重', value: pet.weight || '未知', icon: 'monitor_weight', color: 'orange' },
          ].map((spec) => (
            <div key={spec.label} className="flex flex-col items-center justify-center p-3 rounded-2xl bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700">
              <span className={`material-symbols-outlined text-${spec.color}-500 text-[20px] mb-1`}>{spec.icon}</span>
              <span className="text-[10px] text-text-muted dark:text-gray-500 mb-0.5">{spec.label}</span>
              <span className="text-xs font-bold text-gray-900 dark:text-white">{spec.value}</span>
            </div>
          ))}
        </div>

        {/* Owner Info */}
        <div className="flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 mb-8">
          <div className="flex items-center gap-3">
            <img src={pet.owner?.avatar || 'https://picsum.photos/100/100'} className="size-12 rounded-full object-cover" />
            <div>
              <p className="font-bold text-gray-900 dark:text-white">{pet.owner?.name || '爱心人士'}</p>
              <p className="text-xs text-text-muted dark:text-gray-500">{pet.owner?.type || '个人发布'} · 已实名</p>
            </div>
          </div>
          <button 
            onClick={() => onConsult({ id: pet.owner?.id, name: pet.owner?.name || '送养人', avatar: pet.owner?.avatar || '' })}
            className="flex size-10 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white"
          >
            <span className="material-symbols-outlined text-[20px]">chat_bubble</span>
          </button>
        </div>

        {/* Description */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-3">关于 {pet.name}</h2>
          <p className="text-sm leading-relaxed text-text-muted dark:text-gray-400">
            {pet.description || 'TA正在寻找一个温暖的家。目前性格温顺，身体健康，希望能遇到善良的你。'}
          </p>
        </div>

        {/* Health */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-3">健康状况</h2>
          <p className="text-sm leading-relaxed text-text-muted dark:text-gray-400">
            {pet.healthStatus || '已完成基础免疫，已绝育，身体健康状况良好。'}
          </p>
        </div>

        {/* Requirements */}
        <div className="mb-10 p-5 rounded-2xl bg-green-50/50 dark:bg-green-900/10 border border-green-100 dark:border-green-800/30">
          <div className="flex items-center gap-2 mb-3">
            <span className="material-symbols-outlined text-green-500 text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>info</span>
            <h2 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">领养要求</h2>
          </div>
          <ul className="space-y-2">
            {(pet.requirements || ['科学喂养', '有稳定收入和住所', '全家人同意']).map((req, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-text-muted dark:text-gray-400">
                <span className="size-1 rounded-full bg-green-400 mt-1.5 shrink-0"></span>
                {req}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Floating Action Bar */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-t border-gray-100 dark:border-gray-800 p-4 pb-8 flex gap-4 z-40">
        <button 
          onClick={() => onConsult({ id: pet.owner?.id, name: pet.owner?.name || '送养人', avatar: pet.owner?.avatar || '' })}
          className="flex-1 flex h-14 items-center justify-center gap-2 rounded-xl bg-gray-100 dark:bg-gray-800 font-bold text-gray-900 dark:text-white transition-all active:scale-95"
        >
          <span className="material-symbols-outlined">chat</span> 咨询
        </button>
        <button 
          onClick={onApply}
          className="flex-[2] flex h-14 items-center justify-center gap-2 rounded-xl bg-primary shadow-lg shadow-primary/25 font-bold text-[#102213] transition-all active:scale-95"
        >
          立即申请 <span className="material-symbols-outlined">arrow_forward</span>
        </button>
      </div>
    </div>
  );
};

export default PetDetail;
