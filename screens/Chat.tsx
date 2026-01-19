
import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { getOrCreateConversation, getMessages, sendMessage } from '../services/request';
import wsService from '../services/websocket';

interface ChatProps {
  partner: { 
    id?: string;
    name: string; 
    avatar: string;
  };
  onBack: () => void;
}

const EMOJIS = ['😊', '😂', '😍', '🐶', '🐱', '🐾', '❤️', '🙌', '✨', '🔥', '👋', '🙏', '🥺', '😎', '👍', '🐱‍👤'];

const Chat: React.FC<ChatProps> = ({ partner, onBack }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const userId = localStorage.getItem('user_id');

  // 初始化会话和加载历史消息
  useEffect(() => {
    const initChat = async () => {
      try {
        // 检查是否有 partner ID
        if (!partner.id) {
          console.warn('⚠️ 未提供对方用户ID，使用演示模式');
          setError('当前为演示模式，无法发送真实消息');
          setLoading(false);
          // 设置一些模拟消息
          setMessages([
            { id: '1', text: `你好！我是 ${partner.name}`, time: '10:00', isMe: false },
            { id: '2', text: '您好！很高兴认识您', time: '10:01', isMe: true },
          ]);
          return;
        }

        console.log('💬 初始化聊天...', { partnerId: partner.id, partnerName: partner.name });
        
        // 获取或创建会话
        const conversation = await getOrCreateConversation(partner.id);
        setConversationId(conversation.id);
        console.log('✅ 会话已创建/获取:', conversation.id);

        // 加载历史消息
        const historyMessages = await getMessages(conversation.id);
        const formattedMessages: ChatMessage[] = historyMessages.map((msg: any) => ({
          id: msg.id,
          text: msg.content,
          time: new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          isMe: msg.sender_id === userId,
        }));
        setMessages(formattedMessages);
        console.log(`📨 加载了 ${formattedMessages.length} 条历史消息`);

        // 连接 WebSocket 监听新消息
        wsService.connect(conversation.id, (newMessage) => {
          // 只添加不是自己发送的消息（自己发送的消息已经在 handleSend 中添加了）
          if (newMessage.sender_id !== userId) {
            const formattedMessage: ChatMessage = {
              id: newMessage.id,
              text: newMessage.content,
              time: new Date(newMessage.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              isMe: false,
            };
            setMessages(prev => [...prev, formattedMessage]);
          }
        });
      } catch (error) {
        console.error('初始化聊天失败:', error);
      } finally {
        setLoading(false);
      }
    };

    initChat();

    // 组件卸载时断开 WebSocket
    return () => {
      wsService.disconnect();
    };
  }, [partner, userId]);

  // 自动滚动到底部
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  // 发送消息
  const handleSend = async () => {
    if (!inputValue.trim() || !conversationId || !userId) return;
    
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      text: inputValue,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true,
    };
    
    // 立即显示消息
    setMessages(prev => [...prev, newMessage]);
    const messageText = inputValue;
    setInputValue('');
    setShowEmojiPicker(false);

    // 发送到服务器
    try {
      if (!partner.id) {
        console.warn('演示模式，消息未发送到服务器');
        return;
      }

      await sendMessage({
        conversation_id: conversationId,
        sender_id: userId,
        receiver_id: partner.id,
        content: messageText,
      });
      console.log('✅ 消息已发送');
    } catch (error) {
      console.error('❌ 发送消息失败:', error);
      // 可以在这里添加错误提示
    }
  };

  const addEmoji = (emoji: string) => {
    setInputValue(prev => prev + emoji);
  };

  // 如果正在加载，显示加载状态
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-background-light dark:bg-background-dark">
        <div className="text-center">
          <div className="text-4xl mb-2">💬</div>
          <p className="text-gray-600 dark:text-gray-400">加载中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen w-full flex-col bg-background-light dark:bg-background-dark overflow-hidden">
      {/* Chat Header */}
      <header className="sticky top-0 z-50 flex items-center gap-4 bg-white/95 dark:bg-surface-dark/95 backdrop-blur-md px-4 py-3 border-b border-gray-100 dark:border-gray-800">
        <button onClick={onBack} className="flex size-10 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
          <span className="material-symbols-outlined text-gray-900 dark:text-white">arrow_back</span>
        </button>
        <div className="flex flex-1 items-center gap-3">
          <div className="relative">
            <img src={partner.avatar || 'https://picsum.photos/100/100'} className="size-10 rounded-full object-cover" />
            <span className="absolute bottom-0 right-0 size-2.5 rounded-full border-2 border-white bg-green-500 dark:border-surface-dark"></span>
          </div>
          <div>
            <h2 className="text-base font-bold text-gray-900 dark:text-white leading-tight">{partner.name}</h2>
            <p className="text-[10px] text-green-500 font-medium">在线</p>
          </div>
        </div>
        <button className="flex size-10 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
          <span className="material-symbols-outlined text-gray-600 dark:text-gray-400">call</span>
        </button>
      </header>

      {/* Messages Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 no-scrollbar"
      >
        <div className="flex flex-col items-center py-4">
          <span className="text-[10px] font-bold text-gray-400 dark:text-gray-600 uppercase tracking-widest bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full">
            今天 10:42
          </span>
        </div>

        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'} group animate-in fade-in slide-in-from-bottom-2 duration-300`}>
            {!msg.isMe && (
              <img src={partner.avatar || 'https://picsum.photos/100/100'} className="size-8 rounded-full mt-auto mr-2 shrink-0 object-cover" />
            )}
            <div className={`relative max-w-[75%] rounded-2xl px-4 py-2.5 text-sm shadow-sm ${
              msg.isMe 
                ? 'bg-primary text-[#102213] rounded-br-none font-medium' 
                : 'bg-white dark:bg-surface-dark text-gray-900 dark:text-gray-100 rounded-bl-none border border-gray-100 dark:border-gray-800'
            }`}>
              {msg.text}
              <div className={`mt-1 text-[9px] font-bold opacity-40 text-right ${msg.isMe ? 'text-black' : 'text-gray-500'}`}>
                {msg.time}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="relative bg-white dark:bg-surface-dark border-t border-gray-100 dark:border-gray-800 p-4 pb-8">
        {showEmojiPicker && (
          <div className="absolute bottom-full left-0 w-full bg-white dark:bg-surface-dark p-4 border-t border-gray-100 dark:border-gray-800 animate-in slide-in-from-bottom duration-200">
            <div className="grid grid-cols-8 gap-2">
              {EMOJIS.map(emoji => (
                <button 
                  key={emoji} 
                  onClick={() => addEmoji(emoji)}
                  className="text-2xl hover:scale-125 transition-transform"
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>
        )}
        
        <div className="flex items-end gap-3 max-w-md mx-auto">
          <button 
            onClick={() => setShowEmojiPicker(!showEmojiPicker)}
            className={`flex size-10 items-center justify-center rounded-full transition-colors ${showEmojiPicker ? 'bg-primary text-black' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}
          >
            <span className="material-symbols-outlined text-[24px]">mood</span>
          </button>
          
          <div className="flex-1 relative">
            <textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              rows={1}
              placeholder="发消息..."
              className="w-full bg-gray-100 dark:bg-gray-800 border-none rounded-2xl py-2.5 px-4 text-sm focus:ring-1 focus:ring-primary/50 dark:text-white resize-none max-h-32"
            />
          </div>

          <button 
            onClick={handleSend}
            disabled={!inputValue.trim()}
            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-[#102213] shadow-glow active:scale-90 transition-all disabled:opacity-50 disabled:grayscale"
          >
            <span className="material-symbols-outlined text-[20px] font-bold">send</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chat;
