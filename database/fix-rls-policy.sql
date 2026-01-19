-- ==================== RLS 策略修复补丁 ====================
-- 此文件用于修复已创建数据库中缺少的 users 表 INSERT 策略

-- 删除可能存在的旧策略（如果存在）
DROP POLICY IF EXISTS "用户可以插入自己的记录" ON users;

-- 添加新的 INSERT 策略，允许用户在注册时插入自己的记录
CREATE POLICY "用户可以插入自己的记录" ON users 
  FOR INSERT 
  WITH CHECK (auth.uid() = id);

-- 验证策略是否创建成功
SELECT 
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd,
  qual,
  with_check
FROM pg_policies 
WHERE tablename = 'users'
ORDER BY policyname;
