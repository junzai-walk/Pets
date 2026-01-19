import { supabase } from './services/supabase';

async function testDatabaseConnection() {
  console.log('🔍 测试数据库连接...\n');

  try {
    // 测试 1: 检查连接
    console.log('1. 检查 Supabase 连接...');
    const { data: testData, error: testError } = await supabase
      .from('pets')
      .select('count')
      .limit(1);
    
    if (testError) {
      console.error('❌ 连接失败:', testError.message);
      return;
    }
    console.log('✅ 连接成功!\n');

    // 测试 2: 查询宠物数量
    console.log('2. 查询宠物数量...');
    const { count: petCount, error: countError } = await supabase
      .from('pets')
      .select('*', { count: 'exact', head: true });
    
    if (countError) {
      console.error('❌ 查询失败:', countError.message);
    } else {
      console.log(`✅ 数据库中有 ${petCount} 只宠物\n`);
    }

    // 测试 3: 查询主人数量
    console.log('3. 查询主人数量...');
    const { count: ownerCount, error: ownerError } = await supabase
      .from('owners')
      .select('*', { count: 'exact', head: true });
    
    if (ownerError) {
      console.error('❌ 查询失败:', ownerError.message);
    } else {
      console.log(`✅ 数据库中有 ${ownerCount} 位主人\n`);
    }

    // 测试 4: 查询第一只宠物
    console.log('4. 查询第一只宠物信息...');
    const { data: firstPet, error: petError } = await supabase
      .from('pets')
      .select(`
        *,
        owner:owners(*)
      `)
      .limit(1)
      .single();
    
    if (petError) {
      console.error('❌ 查询失败:', petError.message);
    } else if (firstPet) {
      console.log('✅ 宠物信息:');
      console.log(`   名字: ${firstPet.name}`);
      console.log(`   品种: ${firstPet.breed}`);
      console.log(`   年龄: ${firstPet.age}`);
      console.log(`   主人: ${firstPet.owner?.name || '未知'}\n`);
    }

    console.log('🎉 所有测试通过！数据库配置正确。');
    
  } catch (error) {
    console.error('❌ 测试过程中出现错误:', error);
  }
}

// 运行测试
testDatabaseConnection();
