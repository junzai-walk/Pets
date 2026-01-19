
import React, { useEffect, useState } from 'react';
import { getCurrentUser, logout, UserProfile } from '../services/request';

const Profile: React.FC = () => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUserData = async () => {
      try {
        const userData = await getCurrentUser();
        setUser(userData);
      } catch (error) {
        console.error('加载用户信息失败:', error);
      } finally {
        setLoading(false);
      }
    };

    loadUserData();
  }, []);

  const handleLogout = async () => {
    if (confirm('确定要退出登录吗？')) {
      try {
        await logout();
        window.location.reload();
      } catch (error) {
        console.error('登出失败:', error);
      }
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-600 dark:text-gray-400">加载中...</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full flex-col pb-24">
      <header className="sticky top-0 z-30 flex items-center justify-center bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md px-6 py-4">
        <h1 className="text-lg font-bold text-gray-900 dark:text-white">个人中心</h1>
        <button 
          onClick={handleLogout}
          className="absolute right-6 top-1/2 -translate-y-1/2 rounded-full p-2 text-text-muted hover:bg-gray-100 dark:hover:bg-surface-dark transition-colors"
        >
          <span className="material-symbols-outlined text-[24px]">logout</span>
        </button>
      </header>

      <section className="flex flex-col items-center px-6 pt-6 pb-8">
        <div className="relative mb-4">
          <div className="h-28 w-28 overflow-hidden rounded-full border-4 border-white dark:border-surface-dark shadow-lg">
            <img alt="User Avatar" className="h-full w-full object-cover" src={user?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=default'} />
          </div>
          <button className="absolute bottom-0 right-1 flex size-8 items-center justify-center rounded-full bg-primary text-black shadow-md border-2 border-white dark:border-surface-dark">
            <span className="material-symbols-outlined text-[16px]">edit</span>
          </button>
        </div>
        <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-1">{user?.username || '爱宠达人'}</h2>
        <div className="flex items-center gap-1 rounded-full bg-white dark:bg-surface-dark px-3 py-1 shadow-sm border border-gray-100 dark:border-gray-800">
          <span className="material-symbols-outlined text-primary text-[16px]">email</span>
          <span className="text-sm font-medium text-text-muted dark:text-gray-400">{user?.email || ''}</span>
        </div>

        <div className="mt-6 flex w-full max-w-xs justify-between rounded-2xl bg-white dark:bg-surface-dark p-4 shadow-sm border border-gray-100 dark:border-gray-800">
          {[
            { label: '关注', value: '12' },
            { label: '粉丝', value: '5' },
            { label: '领养', value: '3' },
          ].map((stat, idx) => (
            <React.Fragment key={stat.label}>
              <div className="flex flex-col items-center flex-1">
                <span className="text-lg font-bold text-gray-900 dark:text-white">{stat.value}</span>
                <span className="text-xs text-text-muted dark:text-gray-400">{stat.label}</span>
              </div>
              {idx < 2 && <div className="w-px bg-gray-100 dark:bg-gray-800"></div>}
            </React.Fragment>
          ))}
        </div>
      </section>

      <section className="flex-1 px-6 flex flex-col gap-4">
        {[
          { label: '我的领养记录', icon: 'pets', color: 'blue' },
          { label: '实名认证', icon: 'verified_user', color: 'green' },
          { label: '领养偏好', icon: 'tune', color: 'purple' },
          { label: '设置', icon: 'settings', color: 'gray' },
        ].map((item) => (
          <button 
            key={item.label}
            className="group flex w-full items-center justify-between rounded-2xl bg-white dark:bg-surface-dark p-4 shadow-sm border border-gray-100 dark:border-gray-800 transition-transform active:scale-[0.98]"
          >
            <div className="flex items-center gap-4">
              <div className={`flex size-10 items-center justify-center rounded-full bg-${item.color}-50 dark:bg-${item.color}-900/20 text-${item.color}-500`}>
                <span className="material-symbols-outlined">{item.icon}</span>
              </div>
              <span className="text-base font-bold text-gray-900 dark:text-white">{item.label}</span>
            </div>
            <span className="material-symbols-outlined text-gray-400 group-hover:text-primary transition-colors">chevron_right</span>
          </button>
        ))}
      </section>
    </div>
  );
};

export default Profile;
