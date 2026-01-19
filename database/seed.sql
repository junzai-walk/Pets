-- ==================== 插入宠物主人数据 ====================
INSERT INTO owners (id, name, type, verified, avatar, phone, email, address) VALUES
  (gen_random_uuid(), '爱心动物救助站', 'shelter', true, 'https://api.dicebear.com/7.x/initials/svg?seed=AXDWJZZ', '021-12345678', 'shelter@example.com', '上海市浦东新区'),
  (gen_random_uuid(), '张女士', 'individual', true, 'https://api.dicebear.com/7.x/avataaars/svg?seed=Zhang', '138-0000-1111', 'zhang@example.com', '上海市徐汇区'),
  (gen_random_uuid(), '李先生', 'individual', false, 'https://api.dicebear.com/7.x/avataaars/svg?seed=Li', '138-0000-2222', 'li@example.com', '上海市黄浦区'),
  (gen_random_uuid(), '宠物之家', 'shelter', true, 'https://api.dicebear.com/7.x/initials/svg?seed=CWZJ', '021-87654321', 'home@example.com', '上海市静安区')
ON CONFLICT DO NOTHING;

-- ==================== 插入宠物数据 ====================
-- 先获取主人ID（这里使用子查询）
WITH owner_ids AS (
  SELECT id, name FROM owners
)
INSERT INTO pets (name, breed, age, gender, distance, image, category, weight, description, health_status, requirements, traits, owner_id)
SELECT * FROM (VALUES
  -- 狗狗
  (
    'Max',
    '金毛寻回犬',
    '2岁',
    'male',
    '1.2公里',
    'https://images.unsplash.com/photo-1633722715463-d30f4f325e24?w=800',
    '狗狗',
    '30kg',
    'Max 是一只活泼友好的金毛，非常喜欢和人玩耍。他已经完成了基础训练，是家庭的完美伴侣。',
    '健康状况良好，已接种疫苗',
    ARRAY['需要大空间', '每天遛狗', '定期美容'],
    ARRAY['友好', '活泼', '聪明'],
    (SELECT id FROM owner_ids WHERE name = '爱心动物救助站' LIMIT 1)
  ),
  (
    'Bella',
    '拉布拉多',
    '3岁',
    'female',
    '2.5公里',
    'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800',
    '狗狗',
    '28kg',
    'Bella 温柔可爱，特别喜欢小孩子。她是一只训练有素的导盲犬退役犬。',
    '健康，已绝育',
    ARRAY['适合家庭', '需要陪伴'],
    ARRAY['温柔', '忠诚', '安静'],
    (SELECT id FROM owner_ids WHERE name = '张女士' LIMIT 1)
  ),
  (
    'Charlie',
    '柯基',
    '1岁',
    'male',
    '0.8公里',
    'https://images.unsplash.com/photo-1612536616743-c2e8e4a3e88a?w=800',
    '狗狗',
    '12kg',
    'Charlie 是一只可爱的小柯基，短腿大耳朵，走路一扭一扭的超级萌！',
    '健康活泼',
    ARRAY['小型犬', '适合公寓'],
    ARRAY['可爱', '活泼', '粘人'],
    (SELECT id FROM owner_ids WHERE name = '李先生' LIMIT 1)
  ),
  (
    'Rocky',
    '哈士奇',
    '2岁',
    'male',
    '3.1公里',
    'https://images.unsplash.com/photo-1605568427561-40dd23c2acea?w=800',
    '狗狗',
    '25kg',
    'Rocky 精力充沛，喜欢户外活动。需要有经验的主人和足够的运动空间。',
    '健康，已接种疫苗',
    ARRAY['需要大量运动', '需要耐心训练'],
    ARRAY['活泼', '独立', '爱玩'],
    (SELECT id FROM owner_ids WHERE name = '宠物之家' LIMIT 1)
  ),
  
  -- 猫咪
  (
    'Luna',
    '英国短毛猫',
    '1岁',
    'female',
    '1.5公里',
    'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=800',
    '猫咪',
    '4.5kg',
    'Luna 是一只优雅的英短，性格温顺，喜欢安静的环境。',
    '健康，已绝育',
    ARRAY['室内饲养', '定期梳毛'],
    ARRAY['安静', '优雅', '独立'],
    (SELECT id FROM owner_ids WHERE name = '爱心动物救助站' LIMIT 1)
  ),
  (
    'Milo',
    '美国短毛猫',
    '2岁',
    'male',
    '2.0公里',
    'https://images.unsplash.com/photo-1573865526739-10c1de0fa4e5?w=800',
    '猫咪',
    '5kg',
    'Milo 活泼好动，喜欢和人互动。他有着漂亮的虎斑纹路。',
    '健康状况良好',
    ARRAY['需要玩具', '适合家庭'],
    ARRAY['活泼', '亲人', '好奇'],
    (SELECT id FROM owner_ids WHERE name = '张女士' LIMIT 1)
  ),
  (
    'Nala',
    '布偶猫',
    '1岁',
    'female',
    '1.8公里',
    'https://images.unsplash.com/photo-1571566882372-1598d88abd90?w=800',
    '猫咪',
    '4kg',
    'Nala 是一只温柔的布偶猫，蓝色的眼睛非常迷人。她喜欢被抱着。',
    '健康，已接种疫苗',
    ARRAY['需要定期梳毛', '室内饲养'],
    ARRAY['温柔', '粘人', '安静'],
    (SELECT id FROM owner_ids WHERE name = '宠物之家' LIMIT 1)
  ),
  (
    'Simba',
    '橘猫',
    '3岁',
    'male',
    '0.5公里',
    'https://images.unsplash.com/photo-1574144611937-0df059b5ef3e?w=800',
    '猫咪',
    '6kg',
    'Simba 是一只可爱的大橘，性格温和，喜欢晒太阳和吃零食。',
    '健康，已绝育',
    ARRAY['控制饮食', '适合新手'],
    ARRAY['温和', '慵懒', '贪吃'],
    (SELECT id FROM owner_ids WHERE name = '李先生' LIMIT 1)
  ),
  (
    'Coco',
    '暹罗猫',
    '2岁',
    'female',
    '2.8公里',
    'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?w=800',
    '猫咪',
    '3.5kg',
    'Coco 是一只优雅的暹罗猫，非常聪明，会用叫声和主人交流。',
    '健康活泼',
    ARRAY['需要陪伴', '喜欢交流'],
    ARRAY['聪明', '活泼', '话痨'],
    (SELECT id FROM owner_ids WHERE name = '爱心动物救助站' LIMIT 1)
  ),
  (
    'Oliver',
    '苏格兰折耳猫',
    '1岁',
    'male',
    '1.2公里',
    'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=800',
    '猫咪',
    '4.2kg',
    'Oliver 有着可爱的折耳和圆圆的脸，性格温顺，适合陪伴。',
    '健康，需要关注耳朵',
    ARRAY['定期检查', '室内饲养'],
    ARRAY['温顺', '安静', '可爱'],
    (SELECT id FROM owner_ids WHERE name = '张女士' LIMIT 1)
  )
) AS pet_data;

-- 注意：实际使用时，你需要先在 Supabase 控制台运行 schema.sql 创建表结构
-- 然后再运行这个文件插入初始数据
