
import React from 'react';

interface OnboardingProps {
  onFinish: () => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onFinish }) => {
  return (
    <div className="flex h-screen w-full flex-col group/design-root shadow-2xl overflow-hidden">
      {/* Hero Image Section */}
      <div className="relative h-[65%] w-full shrink-0 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105" 
          style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAd44VAEVI4umlcYG-eTwrw7U8Fd-fzJqfcrx7KUAzk_j3Nzh3k3hmz5HcajE3nPhnjbi5PpRf3ZIW1PQuV-zsmUnxxO10Yft4JOCD8wZkJYK_O9-bBzMxbjxB5oc7k_2ys9-yu57Gy-nI7eiSSLckK4OqLLXy5DG0ECa6DG1wIpa1cTtKzjypi6kHcw67xgUU7QLm5hAGSsIEdW60Iyux6FNjzVZbmTkZcYpOBBsWq_33bM890KGKCGSU2if58Gukk10EdubPCFSw')` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20 dark:to-black/60"></div>
        </div>
      </div>

      {/* Content Card */}
      <div className="relative -mt-12 flex flex-1 flex-col rounded-t-[32px] bg-surface-light dark:bg-surface-dark px-8 pt-2 pb-6 shadow-[0_-8px_30px_rgba(0,0,0,0.04)] backdrop-blur-sm">
        <div className="flex justify-center pt-4 pb-2">
          <div className="h-1.5 w-12 rounded-full bg-gray-200 dark:bg-gray-700"></div>
        </div>

        <div className="flex flex-col flex-1 items-center pt-4">
          <h1 className="text-text-main dark:text-white text-[32px] font-bold leading-tight text-center tracking-tight mb-4">
            寻找您的新家人
          </h1>
          <p className="text-text-muted dark:text-gray-400 text-base font-normal leading-relaxed text-center max-w-[300px] mb-6">
            在这里发现完美的伴侣，给流浪的小生命一个温暖的家。连接每一个孤独的灵魂。
          </p>

          <div className="flex w-full flex-row items-center justify-center gap-2 mb-auto">
            <div className="h-2 w-8 rounded-full bg-primary shadow-glow"></div>
            <div className="h-2 w-2 rounded-full bg-gray-200 dark:bg-gray-700"></div>
            <div className="h-2 w-2 rounded-full bg-gray-200 dark:bg-gray-700"></div>
          </div>

          <div className="w-full pt-4 pb-6 safe-area-bottom">
            <button 
              onClick={onFinish}
              className="group relative flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-full h-[56px] bg-primary hover:bg-primary-dark transition-all duration-300 shadow-lg shadow-primary/25 active:scale-[0.98]"
            >
              <span className="relative z-10 text-[#111812] text-lg font-bold tracking-wide">开始探索</span>
              <span className="material-symbols-outlined relative z-10 ml-2 text-[#111812] transition-transform group-hover:translate-x-1 font-bold">
                arrow_forward
              </span>
              <div className="absolute inset-0 -translate-x-full group-hover:animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent z-0"></div>
            </button>
          </div>
        </div>

        {/* Decorative Blobs */}
        <div className="pointer-events-none absolute -right-10 top-10 h-64 w-64 rounded-full bg-yellow-100/40 blur-3xl dark:bg-yellow-900/10 mix-blend-multiply dark:mix-blend-screen"></div>
        <div className="pointer-events-none absolute -left-10 bottom-10 h-64 w-64 rounded-full bg-green-100/40 blur-3xl dark:bg-green-900/10 mix-blend-multiply dark:mix-blend-screen"></div>
      </div>
    </div>
  );
};

export default Onboarding;
