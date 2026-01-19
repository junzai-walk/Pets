-- ==================== 禁用邮箱验证配置说明 ====================
-- 
-- 问题：注册时出现 "new row violates row-level security policy" 错误
-- 原因：Supabase Auth 默认需要邮箱验证，在验证前用户记录可能不完整
-- 
-- 解决方案：在 Supabase Dashboard 中禁用邮箱验证
-- 
-- 步骤：
-- 1. 登录 Supabase Dashboard (https://app.supabase.com)
-- 2. 选择您的项目
-- 3. 点击左侧菜单的 "Authentication"
-- 4. 点击 "Providers" 标签
-- 5. 找到 "Email" 提供商
-- 6. 关闭 "Confirm email" 选项
-- 7. 点击 "Save" 保存
-- 
-- 或者，您也可以使用以下 SQL 命令来检查和修复用户表：

-- 检查 auth.users 表中是否有用户记录
SELECT id, email, email_confirmed_at, created_at 
FROM auth.users 
ORDER BY created_at DESC 
LIMIT 10;

-- 如果需要手动确认邮箱（仅用于开发测试）
-- 将 YOUR_USER_ID 替换为实际的用户 ID
-- UPDATE auth.users 
-- SET email_confirmed_at = NOW() 
-- WHERE id = 'YOUR_USER_ID';

-- 检查 public.users 表
SELECT * FROM users ORDER BY created_at DESC LIMIT 10;

-- 清理测试数据（如果需要）
-- DELETE FROM users WHERE email = '779523654@qq.com';
-- DELETE FROM auth.users WHERE email = '779523654@qq.com';
