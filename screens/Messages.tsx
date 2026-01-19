
import React from 'react';
import { MESSAGES } from '../constants';

interface MessagesProps {
  onSelectChat: (partner: { id?: string; name: string; avatar: string }) => void;
}

const Messages: React.FC<MessagesProps> = ({ onSelectChat }) => {
  return (
    <div className="flex min-h-screen w-full flex-col pb-24">
      <header className="sticky top-0 z-30 flex items-center justify-between bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md px-6 py-4">
        <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white tracking-tight">消息</h1>
        <div className="flex items-center gap-3">
          <button className="flex size-10 items-center justify-center rounded-full bg-white dark:bg-surface-dark shadow-sm border border-gray-100 dark:border-gray-800 active:scale-95 transition-transform">
            <span className="material-symbols-outlined text-[20px]">add_comment</span>
          </button>
        </div>
      </header>

      <section className="px-6 pb-4">
        <div className="flex w-full items-center gap-2 rounded-2xl bg-white dark:bg-surface-dark p-2 shadow-sm border border-gray-100 dark:border-gray-800">
          <span className="material-symbols-outlined ml-2 text-text-muted dark:text-gray-400">search</span>
          <input className="flex-1 border-none bg-transparent p-2 text-base font-medium placeholder:text-gray-400 focus:ring-0 dark:text-white" placeholder="搜索联系人..." type="text"/>
        </div>
      </section>

      <section className="flex-1 px-4">
        <div className="flex flex-col gap-1">
          {MESSAGES.map((msg) => (
            <div 
              key={msg.id} 
              onClick={() => onSelectChat({ id: msg.userId, name: msg.sender, avatar: msg.avatar })}
              className="group flex cursor-pointer items-center gap-4 rounded-2xl p-4 transition-colors hover:bg-white dark:hover:bg-surface-dark"
            >
              <div className="relative shrink-0">
                <img alt={msg.sender} className={`size-14 rounded-full object-cover ${msg.unreadCount ? 'border-2 border-primary p-0.5' : ''}`} src={msg.avatar} />
                {msg.online && <span className="absolute bottom-0.5 right-0.5 size-3.5 rounded-full border-2 border-white bg-green-500 dark:border-surface-dark"></span>}
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-1 border-b border-gray-100 pb-4 dark:border-gray-800 group-last:border-0 group-hover:border-transparent">
                <div className="flex items-center justify-between">
                  <h3 className="truncate text-base font-bold text-gray-900 dark:text-white">{msg.sender}</h3>
                  <span className={`shrink-0 text-xs font-medium ${msg.unreadCount ? 'text-primary' : 'text-gray-400'}`}>{msg.time}</span>
                </div>
                <div className="flex items-center justify-between">
                  <p className={`truncate text-sm ${msg.unreadCount ? 'text-gray-900 font-medium dark:text-gray-200' : 'text-gray-500 dark:text-gray-400'}`}>
                    {msg.text}
                  </p>
                  {msg.unreadCount && (
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-black">
                      {msg.unreadCount}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Messages;
