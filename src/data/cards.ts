import type { Card } from '../types';

export const CARDS: Card[] = [
  {
    id: 'c-metaphor',
    kind: 'expression',
    titleZh: '比喻：把 A 比作 B',
    bodyZh: '让听的人立刻有画面。公式：它像…… / 它看上去像……',
    exampleZh: '它像一把收起来的伞。',
    exampleEn: 'It looks like a folded umbrella.'
  },
  {
    id: 'c-sensory',
    kind: 'expression',
    titleZh: '感官动词：看起来／摸起来／闻起来',
    bodyZh: '描述不止视觉。摸起来、闻起来、听起来能把物体说活。',
    exampleZh: '它摸起来一粒一粒的，有点粗糙。',
    exampleEn: 'It feels bumpy and a little rough.'
  },
  {
    id: 'c-sequence',
    kind: 'expression',
    titleZh: '顺序词：先／然后／最后',
    bodyZh: '顺序词是听众的路标，缺了就显得乱。',
    exampleZh: '先剥开叶子，然后看里面，最后摸一摸。',
    exampleEn: 'First peel the leaves, then look inside, and finally feel it.'
  },
  {
    id: 'c-example',
    kind: 'expression',
    titleZh: '举例：比如／例如',
    bodyZh: '举一个具体例子，抽象说法立刻落地。',
    exampleZh: '它有很多用途，比如煮汤、烤着吃。',
    exampleEn: 'It has many uses, for example in soup or roasted.'
  },
  {
    id: 'c-quantity',
    kind: 'expression',
    titleZh: '数量与形状：一排排／一层层',
    bodyZh: '用数量和形状词替代“很多”“一堆”。',
    exampleZh: '里面是一排排黄色的玉米粒。',
    exampleEn: 'Inside are rows of yellow kernels.'
  },
  {
    id: 'c-summary',
    kind: 'expression',
    titleZh: '总结句：总的来说',
    bodyZh: '结尾给一句收束，听众才知道你说完了。',
    exampleZh: '总的来说，它是一种又普通又实用的作物。',
    exampleEn: 'Overall, it is an ordinary but useful crop.'
  },
  {
    id: 'c-cause',
    kind: 'logic',
    titleZh: '因果：因为／所以',
    bodyZh: '说清“为什么”，描述才有解释力。',
    exampleZh: '因为外面有叶子，所以里面的粒是干净的。',
    exampleEn: 'Because of the leaves, the kernels inside stay clean.'
  },
  {
    id: 'c-contrast',
    kind: 'logic',
    titleZh: '对比：相比之下／而',
    bodyZh: '把两个东西放在一起，差别才显出来。',
    exampleZh: '外面是软的，而中间是硬的。',
    exampleEn: 'The outside is soft, whereas the middle is hard.'
  },
  {
    id: 'c-partwhole',
    kind: 'logic',
    titleZh: '部分—整体：由……组成',
    bodyZh: '先说整体，再说组成，结构最清楚。',
    exampleZh: '它由叶子、玉米粒和玉米芯组成。',
    exampleEn: 'It consists of husks, kernels and a cob.'
  },
  {
    id: 'c-space',
    kind: 'logic',
    titleZh: '空间顺序：从外到内',
    bodyZh: '给眼睛一条路线：从外到内、从上到下、从左到右。',
    exampleZh: '从外到内：叶子、玉米粒、玉米芯。',
    exampleEn: 'From outside to inside: husks, kernels, cob.'
  },
  {
    id: 'c-time',
    kind: 'logic',
    titleZh: '时间顺序：先……再……最后',
    bodyZh: '讲过程时用时间顺序，读者不会跟丢。',
    exampleZh: '它先发芽，再抽穗，最后灌浆成熟。',
    exampleEn: 'It sprouts first, then tassels, and finally ripens.'
  },
  {
    id: 'c-clarity',
    kind: 'logic',
    titleZh: '清晰检查：主语／顺序／连接词／跳步',
    bodyZh: '说完自查四件事：有没有主语？顺序是否只有一条？连接词是否说出口？有没有跳步？',
    exampleZh: '检查后把“那里面”改成“玉米芯里面”。',
    exampleEn: 'Replace "in there" with "inside the cob".'
  },
  {
    id: 'c-concession',
    kind: 'debate',
    titleZh: '让步转折：诚然……但是',
    bodyZh: '先承认对方合理处，再转回自己立场，说服力更强。',
    exampleZh: '诚然读书能建立框架，但是没有实地经验，框架是空的。',
    exampleEn: 'Admittedly reading builds a framework, but without field experience it stays empty.'
  },
  {
    id: 'c-rebuttal',
    kind: 'debate',
    titleZh: '反驳：有人会说……但……',
    bodyZh: '把反方观点先说出口，再指出它的前提问题。',
    exampleZh: '有人会说工具更省时间，但省下的时间未必被用来思考。',
    exampleEn: 'Some may argue tools save time, but the time saved is not always used to think.'
  }
];
