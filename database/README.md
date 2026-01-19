# 数据库设置指南

## 1. 在 Supabase 控制台执行 SQL

### 步骤 1: 创建表结构

1. 登录到 [Supabase Dashboard](https://app.supabase.com)
2. 选择您的项目
3. 点击左侧菜单的 **SQL Editor**
4. 创建一个新查询
5. 复制 `database/schema.sql` 的全部内容
6. 粘贴到 SQL 编辑器中
7. 点击 **Run** 执行

### 步骤 2: 插入初始数据

1. 在 SQL Editor 中创建另一个新查询
2. 复制 `database/seed.sql` 的全部内容
3. 粘贴到 SQL 编辑器中
4. 点击 **Run** 执行

## 2. 启用 Realtime

为了支持实时聊天功能，需要启用 Realtime：

1. 在 Supabase Dashboard 中，点击左侧菜单的 **Database**
2. 点击 **Replication** 标签
3. 找到 `messages` 表
4. 启用 **Realtime** 选项

## 3. 验证设置

### 检查表是否创建成功

在 SQL Editor 中运行：

\`\`\`sql
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public';
\`\`\`

您应该看到以下表：
- users
- owners
- pets
- favorites
- applications
- conversations
- messages

### 检查数据是否插入成功

\`\`\`sql
SELECT COUNT(*) FROM pets;
SELECT COUNT(*) FROM owners;
\`\`\`

应该看到有宠物和主人的数据。

## 4. 环境变量配置

确保 `.env.local` 文件包含正确的 Supabase 配置：

\`\`\`
VITE_SUPABASE_URL=https://gntnfukimvxrtmpzqeeo.supabase.co
VITE_SUPABASE_ANON_KEY=sb_publishable_B1xQ7sDcCZY1-ZOe6YgTTA_2BcClRKn
\`\`\`

## 5. 常见问题

### Q: 执行 SQL 时出现权限错误
A: 确保您使用的是项目的 service_role key，或者在 Supabase Dashboard 中以管理员身份执行。

### Q: RLS 策略导致无法访问数据
A: 检查您是否已登录，并且 localStorage 中有有效的 auth_token。

### Q: Realtime 不工作
A: 确保已在 Database > Replication 中为 messages 表启用了 Realtime。

## 6. 测试数据

初始数据包括：
- 4 个宠物主人（救助站和个人）
- 10 只宠物（5 只狗，5 只猫）

您可以使用这些数据来测试应用的各项功能。
