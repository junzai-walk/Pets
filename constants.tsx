
import { Pet, Message } from './types';

export const PETS: Pet[] = [
  {
    id: '1',
    name: 'Bella',
    breed: '金毛寻回犬',
    age: '2岁',
    gender: 'female',
    distance: '1.2 km',
    category: '狗狗',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAI9tADFAhK6Zji4TBx_VeKHBZNW7XYPnbl8gez08Uw3h_4GaJN1_y7cbhQFEbR4LA2rWF4rImLU6pnw0-0W-g-GflbLwSiPF2qfpMNBPTGMfBPgPVNATQAIBamfOaMk_Dv5ICWA0Wf2ZyJFmm3ilftKMAs3iR5OfSx5Z1Xgm-W0oLzO6DHw-_eOpgxP4aHHnXK5amytN9TlHQi88OgzrqZ4DfN3CSSsEjXp5FBBfvB7ivKiB41IcE9Rxs-yYNdYhfO1Of7nFzaC3s',
    weight: '28kg',
    description: 'Bella 是一个非常活泼开朗的大女孩，特别亲人。它很喜欢玩飞盘和捡球，精力比较旺盛，适合有时间陪伴它运动的家庭。',
    healthStatus: '每年按时接种疫苗，定期体内外驱虫。前段时间刚做过全身体检，除了稍微有点胖（医生建议控制饮食），其他指标一切正常。',
    requirements: ['上海本地常住居民，有稳定住房', '接受定期视频回访', '科学喂养，不离不弃'],
    owner: {
      name: '张小姐',
      type: '个人送养',
      verified: true,
      avatar: 'https://picsum.photos/100/100?random=1'
    },
    traits: ['疫苗齐全', '已绝育', '已驱虫']
  },
  {
    id: '2',
    name: 'Mochi',
    breed: '暹罗猫',
    age: '6个月',
    gender: 'male',
    distance: '3.5 km',
    category: '猫咪',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDouTIN49_BxwgLN660G_ZOIokfH99Fi4bqbp6TiWi4Sa5csqGxuaEWnx8Xl2VlaUGD3tNPQcKg8Qfmzi2cHlKYIsOoJuzj6eC3LOkLEnyZHpA9nm_FrMx6sGXB5jCsZYz8aif3Bsn4DNmP94NOfo1vBbqbUk9_Djc_EqYU1q-AMUoYe0yBKAsLe232DX4D3QFZlXPAuGE-eHs5Q7aKFrcqZ-iTIN-jVxX7XT0wyD3czgpH7BXKUbyoacj_5hcN4dJGav0csttwxBc',
    weight: '3.5kg',
    description: 'Mochi 是只性格温顺的蓝眼睛暹罗。它平时很安静，喜欢在阳光下打盹。',
    traits: ['疫苗齐全', '待绝育']
  },
  {
    id: '3',
    name: 'Bunbun',
    breed: '荷兰垂耳兔',
    age: '1岁',
    gender: 'female',
    distance: '5.0 km',
    category: '小动物',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCoHwil8myavIBEsjKSroFb9EiwQIZkjSXG3Gs623Sfh4L7K6UyAMJH5ukwymaPlJjuMZgID8sXfkbBuK6xHwgyF8wIE-ShzOdtH19ccV3X5eau-6nKC6W1x3RAViZVKNB9VjUilHBeUnHEypdpfJ0UuOhYG1bjfT1gCstfSLG8T8G1ygx7YBKmD1_YuUi6QZvxBMiUl5RVJdKAA5oYhUU7l-Z9JKJE-NPSpB-0rWnbQxeRo6e5lxImHMih_o96usBkpo_moZh4QAw',
    weight: '1.2kg'
  },
  {
    id: '4',
    name: 'Rocky',
    breed: '法国斗牛犬',
    age: '3岁',
    gender: 'male',
    distance: '0.8 km',
    category: '狗狗',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCTLIeHDIh1osmVPzpL2MRzCTKUnUfjnkveLx4h3xeapBozP1LMfv8EpY5ItIP4pLC09OsGknVj_ECxzd0M6rINM8xqPiKqGIALp3-eGtjpUWIOdcx2HkGQxdzeWqgiB4SF7Z3x_4QVkXjmOn7uXqXgcoyGjI8W8-jFPDOdq7eCsa3gDp7mUTin0OU7V2KGqpKpvScv-1IYnF6GEgBmbNt8bF2WWtqs3iNlw8NVvDuGq2Wz25cZ3TFqr50VqI6RtI94hnZTlIcJe5A',
    weight: '11kg'
  }
];

export const MESSAGES: Message[] = [
  {
    id: 'm1',
    sender: 'Happy Tails Shelter',
    text: '你好！Bella 的领养申请已通过...',
    time: '10:42',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAI9tADFAhK6Zji4TBx_VeKHBZNW7XYPnbl8gez08Uw3h_4GaJN1_y7cbhQFEbR4LA2rWF4rImLU6pnw0-0W-g-GflbLwSiPF2qfpMNBPTGMfBPgPVNATQAIBamfOaMk_Dv5ICWA0Wf2ZyJFmm3ilftKMAs3iR5OfSx5Z1Xgm-W0oLzO6DHw-_eOpgxP4aHHnXK5amytN9TlHQi88OgzrqZ4DfN3CSSsEjXp5FBBfvB7ivKiB41IcE9Rxs-yYNdYhfO1Of7nFzaC3s',
    unreadCount: 2,
    online: true
  },
  {
    id: 'm2',
    sender: '张医生 (兽医)',
    text: '下周三的疫苗预约已确认。',
    time: '09:15',
    avatar: 'https://picsum.photos/100/100?random=10'
  },
  {
    id: 'm3',
    sender: 'Rocky 的主人',
    text: '没问题，周六公园见。',
    time: '星期一',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCTLIeHDIh1osmVPzpL2MRzCTKUnUfjnkveLx4h3xeapBozP1LMfv8EpY5ItIP4pLC09OsGknVj_ECxzd0M6rINM8xqPiKqGIALp3-eGtjpUWIOdcx2HkGQxdzeWqgiB4SF7Z3x_4QVkXjmOn7uXqXgcoyGjI8W8-jFPDOdq7eCsa3gDp7mUTin0OU7V2KGqpKpvScv-1IYnF6GEgBmbNt8bF2WWtqs3iNlw8NVvDuGq2Wz25cZ3TFqr50VqI6RtI94hnZTlIcJe5A',
    online: false
  }
];
