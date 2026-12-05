import type { Theme } from '../types';

export const THEMES: Theme[] = [
  { id: 'animal', domain: '自然', nameZh: '动物' },
  { id: 'plant', domain: '自然', nameZh: '植物' },
  { id: 'sky', domain: '自然', nameZh: '天体与天气' },
  { id: 'land', domain: '自然', nameZh: '地质地貌' },

  { id: 'city', domain: '地理与人文', nameZh: '国家与城市' },
  { id: 'landmark', domain: '地理与人文', nameZh: '地标建筑' },
  { id: 'scenery', domain: '地理与人文', nameZh: '自然风光' },

  { id: 'event', domain: '历史与人物', nameZh: '历史事件' },
  { id: 'person', domain: '历史与人物', nameZh: '历史名人' },

  { id: 'food', domain: '生活', nameZh: '食物' },
  { id: 'tool', domain: '生活', nameZh: '工具与家居' },
  { id: 'transport', domain: '生活', nameZh: '交通' },
  { id: 'fashion', domain: '生活', nameZh: '时尚穿搭' },

  { id: 'phenomenon', domain: '现象与科学', nameZh: '生活现象' },
  { id: 'science', domain: '现象与科学', nameZh: '物理与化学常识' },

  { id: 'literature', domain: '人文艺术', nameZh: '文学作品' },
  { id: 'art', domain: '人文艺术', nameZh: '绘画与雕塑' },
  { id: 'music', domain: '人文艺术', nameZh: '音乐与戏剧' }
];
