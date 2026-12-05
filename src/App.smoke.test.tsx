import { describe, expect, it } from 'vitest';
import { renderToString } from 'react-dom/server';
import App from './App';

describe('App smoke', () => {
  it('renders the full training flow without throwing', () => {
    const html = renderToString(<App />);

    expect(html).toContain('描述力图鉴');
    expect(html).toContain('中文复述');
    expect(html).toContain('中英表达阶梯');
    expect(html).toContain('速记卡');
    expect(html).toContain('科普');
    expect(html).toContain('表达知识卡');
    expect(html).toContain('匹配练习');
    expect(html).toContain('表达逻辑');
    expect(html).toContain('成长阶段');
    expect(html).toContain('表达阶梯');
    expect(html).toContain('w-ipa');
  });
});
