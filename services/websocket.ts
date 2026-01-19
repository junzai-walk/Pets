import { supabase } from './supabase';
import { RealtimeChannel } from '@supabase/supabase-js';

export interface WebSocketMessage {
  id: string;
  conversation_id: string;
  sender_id: string;
  receiver_id: string;
  content: string;
  created_at: string;
}

export type MessageCallback = (message: WebSocketMessage) => void;

class WebSocketService {
  private channel: RealtimeChannel | null = null;
  private conversationId: string | null = null;

  /**
   * 连接到指定会话的 WebSocket 频道
   */
  connect(conversationId: string, onMessage: MessageCallback) {
    // 如果已经连接到同一个会话，不需要重新连接
    if (this.conversationId === conversationId && this.channel) {
      console.log('✅ 已连接到会话:', conversationId);
      return;
    }

    // 断开之前的连接
    this.disconnect();

    console.log('🔌 连接到会话:', conversationId);
    this.conversationId = conversationId;

    // 创建实时频道
    this.channel = supabase
      .channel(`conversation:${conversationId}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'messages',
          filter: `conversation_id=eq.${conversationId}`,
        },
        (payload) => {
          console.log('📨 收到新消息:', payload);
          if (payload.new) {
            onMessage(payload.new as WebSocketMessage);
          }
        }
      )
      .subscribe((status) => {
        console.log('📡 WebSocket 状态:', status);
      });
  }

  /**
   * 断开 WebSocket 连接
   */
  disconnect() {
    if (this.channel) {
      console.log('🔌 断开连接:', this.conversationId);
      supabase.removeChannel(this.channel);
      this.channel = null;
      this.conversationId = null;
    }
  }

  /**
   * 获取当前连接状态
   */
  isConnected(): boolean {
    return this.channel !== null;
  }

  /**
   * 获取当前会话ID
   */
  getCurrentConversationId(): string | null {
    return this.conversationId;
  }
}

// 导出单例
export const wsService = new WebSocketService();

export default wsService;
