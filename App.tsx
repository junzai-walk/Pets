
import React, { useState, useCallback, useEffect } from 'react';
import { Screen, Pet, Message } from './types';
import { PETS } from './constants';

// --- Screens ---
import Auth from './screens/Auth';
import Onboarding from './screens/Onboarding';
import Home from './screens/Home';
import Favorites from './screens/Favorites';
import Messages from './screens/Messages';
import Profile from './screens/Profile';
import PetDetail from './screens/PetDetail';
import ApplyForm from './screens/ApplyForm';
import Chat from './screens/Chat';

// --- Components ---
import BottomNav from './components/BottomNav';

// --- Services ---
import { getAllPets, getFavoriteIds, addFavorite, removeFavorite } from './services/request';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);
  const [chatPartner, setChatPartner] = useState<{ id?: string; name: string; avatar: string } | null>(null);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [pets, setPets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(true);

  // 检查用户是否已登录
  useEffect(() => {
    const token = localStorage.getItem('auth_token');
    const hasSeenOnboarding = localStorage.getItem('has_seen_onboarding');
    
    if (token) {
      setIsAuthenticated(true);
      loadInitialData();
    }
    
    if (hasSeenOnboarding) {
      setShowOnboarding(false);
    }
    
    setLoading(false);
  }, []);

  // 加载初始数据
  const loadInitialData = async () => {
    try {
      // 加载宠物列表
      const petsData = await getAllPets();
      setPets(petsData);
      
      // 加载收藏列表
      const favIds = await getFavoriteIds();
      setFavoriteIds(favIds);
    } catch (error) {
      console.error('加载数据失败:', error);
      // 如果加载失败，使用本地数据作为后备
      setPets(PETS);
    }
  };

  // 处理登录成功
  const handleAuthSuccess = () => {
    setIsAuthenticated(true);
    loadInitialData();
  };

  // 处理引导页完成
  const handleOnboardingFinish = () => {
    setShowOnboarding(false);
    localStorage.setItem('has_seen_onboarding', 'true');
  };

  const navigateTo = useCallback((screen: Screen, data?: any) => {
    if (screen === 'detail') setSelectedPet(data as Pet);
    if (screen === 'chat') setChatPartner(data);
    setCurrentScreen(screen);
    window.scrollTo(0, 0);
  }, []);

  // 切换收藏状态
  const toggleFavorite = useCallback(async (id: string) => {
    const isFavorite = favoriteIds.includes(id);
    
    try {
      if (isFavorite) {
        // 取消收藏
        await removeFavorite(id);
        setFavoriteIds(prev => prev.filter(fid => fid !== id));
      } else {
        // 添加收藏
        await addFavorite(id);
        setFavoriteIds(prev => [...prev, id]);
      }
    } catch (error) {
      console.error('切换收藏状态失败:', error);
      // 如果 API 调用失败，仍然更新本地状态
      setFavoriteIds(prev => 
        isFavorite ? prev.filter(fid => fid !== id) : [...prev, id]
      );
    }
  }, [favoriteIds]);

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return (
          <Home 
            favoriteIds={favoriteIds} 
            onToggleFavorite={toggleFavorite} 
            onSelectPet={(pet) => navigateTo('detail', pet)}
            pets={pets}
          />
        );
      case 'favorites':
        return (
          <Favorites 
            favoriteIds={favoriteIds}
            onToggleFavorite={toggleFavorite}
            onSelectPet={(pet) => navigateTo('detail', pet)}
            pets={pets}
          />
        );
      case 'messages':
        return <Messages onSelectChat={(partner) => navigateTo('chat', partner)} />;
      case 'profile':
        return <Profile />;
      case 'detail':
        return (
          <PetDetail 
            pet={selectedPet || pets[0] || PETS[0]} 
            onBack={() => navigateTo('home')} 
            onApply={() => navigateTo('apply')}
            onConsult={(partner) => navigateTo('chat', partner)}
            isFavorite={selectedPet ? favoriteIds.includes(selectedPet.id) : false}
            onToggleFavorite={() => selectedPet && toggleFavorite(selectedPet.id)}
          />
        );
      case 'apply':
        return (
          <ApplyForm 
            pet={selectedPet || pets[0] || PETS[0]} 
            onBack={() => navigateTo('detail')}
            onSuccess={() => navigateTo('messages')}
          />
        );
      case 'chat':
        return <Chat partner={chatPartner || { name: '未知用户', avatar: '' }} onBack={() => navigateTo('messages')} />;
      default:
        return (
          <Home 
            favoriteIds={favoriteIds} 
            onToggleFavorite={toggleFavorite} 
            onSelectPet={(pet) => navigateTo('detail', pet)}
            pets={pets}
          />
        );
    }
  };

  // 如果正在加载，显示加载界面
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background-light dark:bg-background-dark">
        <div className="text-center">
          <div className="text-6xl mb-4">🐾</div>
          <p className="text-gray-600 dark:text-gray-400">加载中...</p>
        </div>
      </div>
    );
  }

  // 如果未登录，显示登录页
  if (!isAuthenticated) {
    return <Auth onSuccess={handleAuthSuccess} />;
  }

  // 如果需要显示引导页
  if (showOnboarding) {
    return <Onboarding onFinish={handleOnboardingFinish} />;
  }

  const showNav = ['home', 'favorites', 'messages', 'profile'].includes(currentScreen);

  return (
    <div className="mx-auto max-w-md min-h-screen bg-background-light dark:bg-background-dark flex flex-col relative overflow-x-hidden">
      {renderScreen()}
      {showNav && (
        <BottomNav 
          activeScreen={currentScreen} 
          onNavigate={(s) => navigateTo(s as Screen)} 
        />
      )}
    </div>
  );
};

export default App;
