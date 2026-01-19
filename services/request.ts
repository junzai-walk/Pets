import http from './http';
import { supabase } from './supabase';
import { Pet } from '../types';

// ==================== 用户认证接口 ====================

export interface RegisterData {
  email: string;
  password: string;
  username: string;
  phone?: string;
  avatar?: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface UserProfile {
  id: string;
  email: string;
  username: string;
  phone?: string;
  avatar?: string;
  created_at: string;
}

// 注册接口
export const register = async (data: RegisterData) => {
  try {
    console.log('🔐 开始注册流程...', { email: data.email, username: data.username });

    // 步骤 1: 使用 Supabase Auth 注册
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
      options: {
        data: {
          username: data.username,
          phone: data.phone,
        },
      },
    });

    if (authError) {
      console.error('❌ Auth 注册失败:', authError);
      throw authError;
    }

    if (!authData.user) {
      throw new Error('注册失败：未能创建用户');
    }

    console.log('✅ Auth 用户创建成功:', authData.user.id);

    // 步骤 2: 等待一小段时间确保 auth.users 记录已完全创建
    await new Promise(resolve => setTimeout(resolve, 500));

    // 步骤 3: 创建用户资料
    console.log('📝 创建用户资料...');
    const profilePayload = {
      id: authData.user.id,
      email: data.email,
      username: data.username,
      phone: data.phone || null,
      avatar: data.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(data.username)}`,
    };

    console.log('📤 插入数据:', profilePayload);

    const { data: profileData, error: profileError } = await supabase
      .from('users')
      .insert([profilePayload])
      .select()
      .single();

    if (profileError) {
      console.error('❌ 创建用户资料失败:', profileError);
      console.error('错误详情:', {
        code: profileError.code,
        message: profileError.message,
        details: profileError.details,
        hint: profileError.hint,
      });
      
      // 如果是外键约束错误，提供更详细的信息
      if (profileError.code === '23503') {
        throw new Error(
          '用户创建失败：请确保已在 Supabase Dashboard 的 Authentication > Providers > Email 中关闭 "Confirm email" 选项。' +
          '或者等待几秒后重试。'
        );
      }
      
      throw profileError;
    }

    console.log('✅ 用户资料创建成功:', profileData);

    return {
      success: true,
      data: {
        user: authData.user,
        profile: profileData,
      },
    };
  } catch (error: any) {
    console.error('❌ 注册失败:', error);
    throw error;
  }
};

// 登录接口
export const login = async (data: LoginData) => {
  try {
    const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
      email: data.email,
      password: data.password,
    });

    if (authError) throw authError;

    // 获取用户资料
    const { data: profileData, error: profileError } = await supabase
      .from('users')
      .select('*')
      .eq('id', authData.user?.id)
      .single();

    if (profileError) throw profileError;

    // 保存 token 和用户信息
    localStorage.setItem('auth_token', authData.session?.access_token || '');
    localStorage.setItem('user_id', authData.user?.id || '');

    return {
      success: true,
      data: {
        user: authData.user,
        profile: profileData,
        session: authData.session,
      },
    };
  } catch (error: any) {
    console.error('登录失败:', error);
    throw error;
  }
};

// 登出接口
export const logout = async () => {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;

    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_id');

    return { success: true };
  } catch (error: any) {
    console.error('登出失败:', error);
    throw error;
  }
};

// 获取当前用户信息
export const getCurrentUser = async (): Promise<UserProfile> => {
  try {
    const userId = localStorage.getItem('user_id');
    if (!userId) throw new Error('未登录');

    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single();

    if (error) throw error;
    return data;
  } catch (error: any) {
    console.error('获取用户信息失败:', error);
    throw error;
  }
};

// ==================== 宠物相关接口 ====================

// 获取所有宠物列表
export const getAllPets = async (): Promise<Pet[]> => {
  try {
    const { data, error } = await supabase
      .from('pets')
      .select(`
        *,
        owner:owners(*)
      `)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  } catch (error: any) {
    console.error('获取宠物列表失败:', error);
    throw error;
  }
};

// 获取宠物详情
export const getPetDetail = async (petId: string): Promise<Pet> => {
  try {
    const { data, error } = await supabase
      .from('pets')
      .select(`
        *,
        owner:owners(*)
      `)
      .eq('id', petId)
      .single();

    if (error) throw error;
    return data;
  } catch (error: any) {
    console.error('获取宠物详情失败:', error);
    throw error;
  }
};

// ==================== 喜欢/收藏接口 ====================

// 添加喜欢
export const addFavorite = async (petId: string) => {
  try {
    const userId = localStorage.getItem('user_id');
    if (!userId) throw new Error('未登录');

    const { data, error } = await supabase
      .from('favorites')
      .insert([
        {
          user_id: userId,
          pet_id: petId,
        },
      ])
      .select()
      .single();

    if (error) throw error;
    return { success: true, data };
  } catch (error: any) {
    console.error('添加喜欢失败:', error);
    throw error;
  }
};

// 取消喜欢
export const removeFavorite = async (petId: string) => {
  try {
    const userId = localStorage.getItem('user_id');
    if (!userId) throw new Error('未登录');

    const { error } = await supabase
      .from('favorites')
      .delete()
      .eq('user_id', userId)
      .eq('pet_id', petId);

    if (error) throw error;
    return { success: true };
  } catch (error: any) {
    console.error('取消喜欢失败:', error);
    throw error;
  }
};

// 获取用户喜欢的宠物列表
export const getFavoritePets = async (): Promise<Pet[]> => {
  try {
    const userId = localStorage.getItem('user_id');
    if (!userId) throw new Error('未登录');

    const { data, error } = await supabase
      .from('favorites')
      .select(`
        pet:pets(
          *,
          owner:owners(*)
        )
      `)
      .eq('user_id', userId);

    if (error) throw error;
    return data?.map((item: any) => item.pet) || [];
  } catch (error: any) {
    console.error('获取喜欢列表失败:', error);
    throw error;
  }
};

// 检查是否已喜欢
export const checkFavorite = async (petId: string): Promise<boolean> => {
  try {
    const userId = localStorage.getItem('user_id');
    if (!userId) return false;

    const { data, error } = await supabase
      .from('favorites')
      .select('id')
      .eq('user_id', userId)
      .eq('pet_id', petId)
      .single();

    if (error && error.code !== 'PGRST116') throw error;
    return !!data;
  } catch (error: any) {
    console.error('检查喜欢状态失败:', error);
    return false;
  }
};

// 获取用户所有喜欢的宠物ID列表
export const getFavoriteIds = async (): Promise<string[]> => {
  try {
    const userId = localStorage.getItem('user_id');
    if (!userId) return [];

    const { data, error } = await supabase
      .from('favorites')
      .select('pet_id')
      .eq('user_id', userId);

    if (error) throw error;
    return data?.map((item: any) => item.pet_id) || [];
  } catch (error: any) {
    console.error('获取喜欢ID列表失败:', error);
    return [];
  }
};

// ==================== 申请领养接口 ====================

export interface ApplicationData {
  pet_id: string;
  applicant_name: string;
  applicant_phone: string;
  applicant_email: string;
  address: string;
  housing_type: string;
  has_experience: boolean;
  reason: string;
}

// 提交领养申请
export const submitApplication = async (data: ApplicationData) => {
  try {
    const userId = localStorage.getItem('user_id');
    if (!userId) throw new Error('未登录');

    const { data: applicationData, error } = await supabase
      .from('applications')
      .insert([
        {
          user_id: userId,
          pet_id: data.pet_id,
          applicant_name: data.applicant_name,
          applicant_phone: data.applicant_phone,
          applicant_email: data.applicant_email,
          address: data.address,
          housing_type: data.housing_type,
          has_experience: data.has_experience,
          reason: data.reason,
          status: 'pending',
        },
      ])
      .select()
      .single();

    if (error) throw error;
    return { success: true, data: applicationData };
  } catch (error: any) {
    console.error('提交申请失败:', error);
    throw error;
  }
};

// 获取用户的申请列表
export const getUserApplications = async () => {
  try {
    const userId = localStorage.getItem('user_id');
    if (!userId) throw new Error('未登录');

    const { data, error } = await supabase
      .from('applications')
      .select(`
        *,
        pet:pets(
          *,
          owner:owners(*)
        )
      `)
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  } catch (error: any) {
    console.error('获取申请列表失败:', error);
    throw error;
  }
};

// ==================== 消息/聊天接口 ====================

export interface ChatMessage {
  id?: string;
  conversation_id: string;
  sender_id: string;
  receiver_id: string;
  content: string;
  created_at?: string;
}

// 获取会话列表
export const getConversations = async () => {
  try {
    const userId = localStorage.getItem('user_id');
    if (!userId) throw new Error('未登录');

    const { data, error } = await supabase
      .from('conversations')
      .select(`
        *,
        participant1:users!conversations_participant1_id_fkey(*),
        participant2:users!conversations_participant2_id_fkey(*),
        last_message:messages(content, created_at)
      `)
      .or(`participant1_id.eq.${userId},participant2_id.eq.${userId}`)
      .order('updated_at', { ascending: false });

    if (error) throw error;
    return data || [];
  } catch (error: any) {
    console.error('获取会话列表失败:', error);
    throw error;
  }
};

// 获取会话消息
export const getMessages = async (conversationId: string) => {
  try {
    const { data, error } = await supabase
      .from('messages')
      .select('*')
      .eq('conversation_id', conversationId)
      .order('created_at', { ascending: true });

    if (error) throw error;
    return data || [];
  } catch (error: any) {
    console.error('获取消息列表失败:', error);
    throw error;
  }
};

// 发送消息
export const sendMessage = async (message: ChatMessage) => {
  try {
    const { data, error } = await supabase
      .from('messages')
      .insert([message])
      .select()
      .single();

    if (error) throw error;

    // 更新会话的最后更新时间
    await supabase
      .from('conversations')
      .update({ updated_at: new Date().toISOString() })
      .eq('id', message.conversation_id);

    return { success: true, data };
  } catch (error: any) {
    console.error('发送消息失败:', error);
    throw error;
  }
};

// 创建或获取会话
export const getOrCreateConversation = async (otherUserId: string) => {
  try {
    const userId = localStorage.getItem('user_id');
    if (!userId) throw new Error('未登录');

    console.log('🔍 查找会话...', { userId, otherUserId });

    // 先查找是否已存在会话 - 使用 maybeSingle() 避免 PGRST116 错误
    const { data: existingConv, error: searchError } = await supabase
      .from('conversations')
      .select('*')
      .or(`and(participant1_id.eq.${userId},participant2_id.eq.${otherUserId}),and(participant1_id.eq.${otherUserId},participant2_id.eq.${userId})`)
      .maybeSingle();

    // 如果查询出错(不是"未找到"错误),抛出异常
    if (searchError) {
      console.error('❌ 查询会话失败:', searchError);
      throw searchError;
    }

    // 如果找到了现有会话,直接返回
    if (existingConv) {
      console.log('✅ 找到现有会话:', existingConv.id);
      return existingConv;
    }

    // 不存在则创建新会话
    console.log('📝 创建新会话...');
    const { data: newConv, error: createError } = await supabase
      .from('conversations')
      .insert([
        {
          participant1_id: userId,
          participant2_id: otherUserId,
        },
      ])
      .select()
      .single();

    if (createError) {
      console.error('❌ 创建会话失败:', createError);
      throw createError;
    }
    
    console.log('✅ 新会话已创建:', newConv.id);
    return newConv;
  } catch (error: any) {
    console.error('❌ 获取或创建会话失败:', error);
    throw error;
  }
};
