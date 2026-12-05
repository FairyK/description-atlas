import type { Item } from '../types';

export const ITEMS: Item[] = [
  {
    id: 'corn',
    themeId: 'plant',
    level: 1,
    titleZh: '玉米',
    titleEn: 'Corn',
    imageNote: '占位图：一根带苞叶与玉米须的玉米棒',
    parts: [
      {
        labelZh: '苞叶',
        labelEn: 'husk',
        noteZh: '一层层包着玉米棒的绿色叶子。',
        noteEn: 'The green leaves that wrap the ear.'
      },
      {
        labelZh: '玉米须',
        labelEn: 'silk',
        noteZh: '顶上一缕缕细丝，其实是花柱。',
        noteEn: 'The fine threads on top; they are the styles of the flowers.'
      },
      {
        labelZh: '玉米粒',
        labelEn: 'kernel',
        noteZh: '一排排黄色颗粒，是它的种子。',
        noteEn: 'Rows of yellow grains; each one is a seed.'
      },
      {
        labelZh: '玉米芯',
        labelEn: 'cob',
        noteZh: '中间那根硬芯，颗粒长在它上面。',
        noteEn: 'The hard core in the middle that the kernels grow on.'
      },
      {
        labelZh: '秸秆',
        labelEn: 'stalk',
        noteZh: '撑着整株玉米的茎，又高又硬。',
        noteEn: 'The tall, stiff stem that holds the whole plant.'
      }
    ],
    process: [
      '播种：把种子埋进土里',
      '发芽：先长出根和两片小叶',
      '抽穗：顶端长出雄穗，开始授粉',
      '灌浆：玉米粒慢慢充满淀粉',
      '成熟：苞叶变干，粒变硬'
    ],
    chunks: [
      {
        zh: '它是一根玉米。',
        en: "It's an ear of corn.",
        pronEn: {
          ipa: '/ɪr ɪz ən ɪr əv kɔːrn/',
          mouth: 'ear：嘴角略向两边展，双唇不圆。',
          tongue: '舌前部抬向硬腭，随后舌身略后缩（美式带轻微卷舌色彩）。',
          commonError: '把 /ɪr/ 读成重重的“衣儿”，卷舌过度。'
        },
        pronZh: {
          pinyin: 'yù mǐ',
          ipa: '/y/ 与 /i/',
          mouth: '“玉”双唇撮圆；“米”双唇放平不圆。',
          tongue: '“玉”舌前部抬高、舌尖抵下齿背；“米”舌位高而前。',
          commonError: '把“玉米”读成“yì mǐ”，撮口不够。'
        }
      },
      {
        zh: '外面裹着几层绿色的叶子。',
        en: "It's wrapped in layers of green leaves.",
        pronEn: {
          ipa: '/ræpt ɪn ˈleɪərz əv ɡriːn liːvz/',
          mouth: 'wrapped：双唇先张大再收小；leaves：嘴角展。',
          tongue: '/r/ 舌尖后缩、舌两侧上抬；/æ/ 舌位低而前。',
          commonError: '漏掉词尾 /pt/，读成“rap”。'
        },
        pronZh: {
          pinyin: 'bāo yè',
          ipa: '/p/ 与 /j/',
          mouth: '“苞”双唇先闭后开；“叶”嘴角展开。',
          tongue: '“叶”是零声母，舌面抬向硬腭。',
          commonError: '把“叶”读成 yèi，尾音多出一个 i。'
        }
      },
      {
        zh: '摸起来一粒一粒的。',
        en: 'It feels bumpy.',
        pronEn: {
          ipa: '/ɪt fiːlz ˈbʌmpi/',
          mouth: 'bumpy：双唇放松，发 /ʌ/ 时口型中等张开。',
          tongue: '/b/ 双唇爆破；/ʌ/ 舌位中低；/mp/ 双唇闭合再爆破。',
          commonError: '把 /ʌ/ 读成 /ɑː/，听起来像“barmpy”。'
        },
        pronZh: {
          pinyin: 'lì',
          ipa: '/l/',
          mouth: '双唇自然张开，气流从舌两侧出来。',
          tongue: '舌尖抵住上齿龈，舌面不放平。',
          commonError: '把“粒”读成 nì，鼻音过重。'
        }
      },
      {
        zh: '中间有一根硬芯。',
        en: "There's a hard cob in the middle.",
        pronEn: {
          ipa: '/kɑːb/',
          mouth: 'cob：双唇张大，口腔打开。',
          tongue: '舌后部低平，舌尖不碰上齿龈。',
          commonError: '英式 /ɒ/ 与美式 /ɑː/ 混用，读得忽长忽短。'
        },
        pronZh: {
          pinyin: 'xīn',
          ipa: '/ɕin/',
          mouth: '嘴角略展，齿间留窄缝。',
          tongue: '舌面前部抬向硬腭，收尾时舌尖抵上齿龈（前鼻音）。',
          commonError: '把“芯”读成 xīng，误用后鼻音。'
        }
      },
      {
        zh: '顶上有一缕细丝。',
        en: "There's silk on top.",
        pronEn: {
          ipa: '/sɪlk/',
          mouth: 'silk：嘴角略展，气流从齿间窄缝擦出。',
          tongue: '/s/ 舌尖靠近上齿龈；/l/ 舌尖抵上齿龈；/k/ 舌后部抬起。',
          commonError: '漏掉 /l/，读成 /sɪk/。'
        },
        pronZh: {
          pinyin: 'xū',
          ipa: '/ɕy/',
          mouth: '双唇撮圆，齿间留窄缝。',
          tongue: '舌面前部抬向硬腭，舌尖下垂不抵齿背（翘舌面音）。',
          commonError: '把“须”读成 sū，变成平舌。'
        }
      },
      {
        zh: '它是从种子长出来的。',
        en: 'It grows from a seed.',
        pronEn: {
          ipa: '/ɪt ɡroʊz frəm ə siːd/',
          mouth: 'grows：双唇由圆到展；seed：嘴角向两侧展。',
          tongue: '/ɡ/ 舌后部抬起；/iː/ 舌前部高抬贴近硬腭。',
          commonError: '/iː/ 读得不够长，或词尾 /d/ 丢失。'
        },
        pronZh: {
          pinyin: 'jiē gǎn',
          ipa: '/tɕjɛ/ 与 /kan/',
          mouth: '“秸秆”两字口型都中等张开。',
          tongue: '“秆”是舌根音，舌后部抬起抵软腭。',
          commonError: '把“秆”读成 gāng，误用后鼻音。'
        }
      }
    ],
    advancedChunks: [
      {
        zh: '玉米粒一排排排在玉米芯上。',
        en: 'The kernels are arranged in rows around the cob.',
        pronEn: {
          ipa: '/ðə ˈkɜːrnəlz ɑːr əˈreɪndʒd ɪn roʊz əˈraʊnd ðə kɑːb/',
          mouth: 'arranged：双唇放松，发 /dʒ/ 时嘴角略展。',
          tongue: '/dʒ/ 舌尖抵上齿龈后放开；/r/ 舌尖后缩、舌两侧上抬。',
          commonError: '把 arranged 读成两个音节，漏掉 /dʒ/。'
        },
        pronZh: {
          pinyin: 'pái liè',
          ipa: '/pʰai/ 与 /liɛ/',
          mouth: '“排”双唇送气爆破；“列”嘴角展开。',
          tongue: '“列”舌面前部抬向硬腭。',
          commonError: '把“列”读成 niè，混淆 l 与 n。'
        }
      },
      {
        zh: '苞叶保护玉米粒不受虫害。',
        en: 'The husk protects the kernels from pests.',
        pronEn: {
          ipa: '/ðə hʌsk prəˈtɛkts ðə ˈkɜːrnəlz frəm pɛsts/',
          mouth: 'protects：双唇轻闭再送气；pests：/s/ 时嘴角略展。',
          tongue: '/tɛ/ 舌尖抵上齿龈后弹开；/ps/ 舌尖靠近上齿龈。',
          commonError: '把重音放在 pro- 而不是 -tects。'
        },
        pronZh: {
          pinyin: 'chóng hài',
          ipa: '/ʈʂʰʊŋ/ 与 /xai/',
          mouth: '“虫”翘舌送气；“害”口腔打开。',
          tongue: '“虫”舌尖上翘抵硬腭前部；“害”舌根接近软腭。',
          commonError: '把“虫”读成平舌 cóng。'
        }
      },
      {
        zh: '玉米是禾本科植物，在炎热天气里长得很快。',
        en: 'Corn is a grass that grows fast in hot weather.',
        pronEn: {
          ipa: '/kɔːrn ɪz ə ɡræs ðæt ɡroʊz fæst ɪn hɑːt ˈwɛðər/',
          mouth: 'grass：双唇张大；weather：/ð/ 时双唇放松。',
          tongue: '/ð/ 舌尖轻触上齿背；/æ/ 舌位低而前。',
          commonError: '把 weather 读成 wether，漏掉 /ð/。'
        },
        pronZh: {
          pinyin: 'hé běn kē',
          ipa: '/xɤ/ /pən/ /kʰɤ/',
          mouth: '三个字口型都中等张开。',
          tongue: '“禾”舌根擦音；“科”是送气舌根音。',
          commonError: '把“科”读成 gē，不送气。'
        }
      }
    ],
    science: [
      {
        zh: '玉米是禾本科一年生草本植物，原产美洲，约七千年前被人类驯化。',
        en: 'Corn is a grass that was domesticated in the Americas about 7000 years ago.'
      },
      {
        zh: '一根玉米棒通常有 16 到 18 行玉米粒，总数约八百粒。',
        en: 'An ear of corn usually has 16 to 18 rows and about 800 kernels.'
      },
      {
        zh: '每一根玉米须都是一朵雌花的柱头，一朵花对应一粒玉米。',
        en: 'Each strand of silk is the style of one flower, and each flower becomes one kernel.'
      },
      {
        zh: '玉米是 C4 植物，在高温强光下光合效率很高。',
        en: 'Corn is a C4 plant, so it uses water and sunlight efficiently.'
      },
      {
        zh: '玉米淀粉可用于造纸、纺织和可降解塑料。',
        en: 'Corn starch is used in paper, textiles and biodegradable plastics.'
      }
    ],
    variants: [
      '换一个同类物：描述一根香蕉，它同样是果实，但结构完全不同。',
      '换一种顺序：先说生长过程，再从外到内说结构。',
      '给一个比喻：把玉米比作什么？为什么像？'
    ],
    cardIds: [
      'c-metaphor',
      'c-sensory',
      'c-sequence',
      'c-quantity',
      'c-partwhole',
      'c-space',
      'c-time',
      'c-clarity'
    ],
    referenceZh:
      '这是一根玉米。外面裹着几层绿色的苞叶，顶上有一缕细丝。剥开叶子，里面是一排排黄色的玉米粒，中间有一根硬硬的玉米芯。它摸起来一粒一粒的，有点粗糙。玉米是从种子长出来的：先发芽，再抽穗，最后灌浆成熟。',
    referenceEn:
      "This is an ear of corn. It's wrapped in layers of green husks, with a tuft of silk on top. Peel the husks and you see rows of yellow kernels around a hard cob. It feels bumpy and a little rough. Corn grows from a seed: it sprouts, then tassels, and finally fills out and ripens."
  }
];
