import type { Item } from '../../types';

export const corn: Item = {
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
      id: 'corn-t1-1',
      tier: 1,
      zh: '这是玉米。',
      en: 'This is corn.',
      pronEn: {
        ipa: '/ðɪs ɪz kɔːrn/',
        mouth: 'this：双唇放松，舌尖轻触上齿背；corn：口腔打开，双唇略收圆。',
        tongue: '/ð/ 舌尖轻触上齿背；/ɪ/ 舌前部抬高；/ɔː/ 舌后部低平。',
        commonError: '把 /ð/ 读成 /d/，或 /ɔː/ 读成 /oʊ/。'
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
      id: 'corn-t1-2',
      tier: 1,
      zh: '它是黄色的。',
      en: 'It is yellow.',
      pronEn: {
        ipa: '/ɪt ɪz ˈjɛloʊ/',
        mouth: 'yellow：双唇先展后收圆，尾音 /oʊ/ 双唇渐圆。',
        tongue: '/j/ 舌前部抬向硬腭；/ɛ/ 舌位中前；/l/ 舌尖抵上齿龈。',
        commonError: '把 /ɛ/ 读成 /eɪ/，听起来像“yeilow”。'
      },
      pronZh: {
        pinyin: 'huáng sè',
        ipa: '/xwaŋ/ 与 /sɤ/',
        mouth: '“黄”双唇由圆到展；“色”口腔中等张开。',
        tongue: '“黄”舌根接近软腭（后鼻音）；“色”是平舌擦音，舌尖接近上齿背。',
        commonError: '把“色”读成 shè，误用翘舌。'
      }
    },
    {
      id: 'corn-t1-3',
      tier: 1,
      zh: '它有绿色的叶子。',
      en: 'It has green leaves.',
      pronEn: {
        ipa: '/ɪt hæz ɡriːn liːvz/',
        mouth: 'green：嘴角展开；leaves：/iː/ 嘴角向两侧展，尾音 /vz/ 唇齿接触。',
        tongue: '/ɡ/ 舌后部抬起；/iː/ 舌前部高抬；/v/ 上齿轻触下唇。',
        commonError: '把 leaves 读成 leaf，漏掉词尾 /vz/。'
      },
      pronZh: {
        pinyin: 'lǜ sè',
        ipa: '/ly/ 与 /sɤ/',
        mouth: '“绿”双唇撮圆；“色”口型中等。',
        tongue: '“绿”舌面前部抬向硬腭，撮口；“色”平舌擦音。',
        commonError: '把“绿”读成 lù，撮口不到位。'
      }
    },
    {
      id: 'corn-t1-4',
      tier: 1,
      zh: '里面有很多玉米粒。',
      en: 'It has many kernels inside.',
      pronEn: {
        ipa: '/ɪt hæz ˈmɛni ˈkɜːrnəlz ɪnˈsaɪd/',
        mouth: 'kernels：双唇放松；inside：重音在后，/aɪ/ 双唇由展到大开。',
        tongue: '/k/ 舌后部抬起；/ɜːr/ 舌中部略抬并卷舌；/aɪ/ 由低到高滑动。',
        commonError: '把 kernel 读成两个重音，或漏掉 /z/。'
      },
      pronZh: {
        pinyin: 'lì',
        ipa: '/li/',
        mouth: '双唇自然张开，气流从舌两侧出来。',
        tongue: '舌尖抵住上齿龈，舌面不放平。',
        commonError: '把“粒”读成 nì，鼻音过重。'
      }
    },
    {
      id: 'corn-t1-5',
      tier: 1,
      zh: '它摸起来一粒一粒的。',
      en: 'It feels bumpy.',
      pronEn: {
        ipa: '/ɪt fiːlz ˈbʌmpi/',
        mouth: 'bumpy：双唇放松，发 /ʌ/ 时口型中等张开。',
        tongue: '/b/ 双唇爆破；/ʌ/ 舌位中低；/mp/ 双唇闭合再爆破。',
        commonError: '把 /ʌ/ 读成 /ɑː/，听起来像“barmpy”。'
      },
      pronZh: {
        pinyin: 'mō',
        ipa: '/mwo/',
        mouth: '双唇先闭后开，口腔中等张开。',
        tongue: '“摸”声母是双唇鼻音，舌位自然放平。',
        commonError: '把“摸”读成 māo，韵母滑动过多。'
      }
    },
    {
      id: 'corn-t1-6',
      tier: 1,
      zh: '中间有一根硬芯。',
      en: "There's a hard cob in the middle.",
      pronEn: {
        ipa: '/ðɛrz ə hɑːrd kɑːb ɪn ðə ˈmɪdl/',
        mouth: 'hard：口腔打开；cob：双唇张大；middle：/ɪ/ 嘴角略展。',
        tongue: '/h/ 气流从声门擦出；/ɑː/ 舌后部低平；/d/ 舌尖抵上齿龈。',
        commonError: '把 /ɑː/ 读得太短，或漏掉 hard 的 /d/。'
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
      id: 'corn-t2-1',
      tier: 2,
      zh: '它是一根玉米。',
      en: "It's an ear of corn.",
      pronEn: {
        ipa: '/ɪts ən ɪr əv kɔːrn/',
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
      id: 'corn-t2-2',
      tier: 2,
      zh: '外面裹着几层绿色的苞叶。',
      en: "It's wrapped in layers of green husks.",
      pronEn: {
        ipa: '/ɪts ræpt ɪn ˈleɪərz əv ɡriːn hʌsks/',
        mouth: 'wrapped：双唇先张大再收小；husks：/ʌ/ 口型中等，尾音 /sks/ 齿间窄缝。',
        tongue: '/r/ 舌尖后缩、舌两侧上抬；/æ/ 舌位低而前；/pt/ 舌尖抵上齿龈再爆破。',
        commonError: '漏掉词尾 /pt/，把 wrapped 读成“rap”。'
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
      id: 'corn-t2-3',
      tier: 2,
      zh: '顶上有一缕细丝。',
      en: "There's a tuft of silk on top.",
      pronEn: {
        ipa: '/ðɛrz ə tʌft əv sɪlk ɑːn tɑːp/',
        mouth: 'tuft：双唇放松；silk：嘴角略展，气流从齿间窄缝擦出。',
        tongue: '/t/ 舌尖抵上齿龈；/ʌ/ 舌位中低；/l/ 舌尖抵上齿龈；/k/ 舌后部抬起。',
        commonError: '漏掉 /l/，把 silk 读成 /sɪk/。'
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
      id: 'corn-t2-4',
      tier: 2,
      zh: '剥开叶子，里面是一排排黄色的玉米粒。',
      en: 'Peel the husks and you see rows of yellow kernels.',
      pronEn: {
        ipa: '/piːl ðə hʌsks ænd juː siː roʊz əv ˈjɛloʊ ˈkɜːrnəlz/',
        mouth: 'peel：嘴角向两侧展；rows：双唇由圆到展。',
        tongue: '/p/ 双唇爆破；/iː/ 舌前部高抬；/roʊ/ 舌尖后缩后圆唇滑动。',
        commonError: '把 rows 读成 /raʊz/，双元音滑动过头。'
      },
      pronZh: {
        pinyin: 'pái',
        ipa: '/pʰai/',
        mouth: '双唇先闭后开，送气明显。',
        tongue: '“排”声母是送气双唇音，韵母由 /a/ 滑向 /i/。',
        commonError: '把“排”读成 bái，不送气。'
      }
    },
    {
      id: 'corn-t2-5',
      tier: 2,
      zh: '它摸起来一粒一粒的，有点粗糙。',
      en: 'It feels bumpy and a little rough.',
      pronEn: {
        ipa: '/ɪt fiːlz ˈbʌmpi ænd ə ˈlɪtl rʌf/',
        mouth: 'rough：双唇放松，/ʌ/ 口型中等，尾音 /f/ 上齿轻触下唇。',
        tongue: '/f/ 唇齿擦音；/ʌ/ 舌位中低；/l/ 舌尖抵上齿龈。',
        commonError: '把 rough 读成 /rʌf/ 之外的 /ruːf/，元音拖长。'
      },
      pronZh: {
        pinyin: 'cū cāo',
        ipa: '/tsʰu/ 与 /tsʰau/',
        mouth: '“粗”双唇撮圆；“糙”口型由开到合。',
        tongue: '两字都是平舌送气音，舌尖接近上齿背。',
        commonError: '把“粗”读成 chū，误用翘舌。'
      }
    },
    {
      id: 'corn-t2-6',
      tier: 2,
      zh: '它是从种子长出来的。',
      en: 'It grows from a seed.',
      pronEn: {
        ipa: '/ɪt ɡroʊz frəm ə siːd/',
        mouth: 'grows：双唇由圆到展；seed：嘴角向两侧展。',
        tongue: '/ɡ/ 舌后部抬起；/iː/ 舌前部高抬贴近硬腭。',
        commonError: '/iː/ 读得不够长，或词尾 /d/ 丢失。'
      },
      pronZh: {
        pinyin: 'zhǒng zi',
        ipa: '/ʈʂʊŋ/ 与 /tsɨ/',
        mouth: '“种”翘舌、双唇略圆；“子”平舌、口型扁平。',
        tongue: '“种”舌尖上翘抵硬腭前部（后鼻音）；“子”舌尖接近上齿背。',
        commonError: '把“种子”读成 zǒng zi，前后鼻音与平翘舌都错。'
      }
    },
    {
      id: 'corn-t3-1',
      tier: 3,
      zh: '玉米粒一排排排在玉米芯上，玉米芯把它们固定住。',
      en: 'The kernels are arranged in neat rows around the cob, which holds them all in place.',
      pronEn: {
        ipa: '/ðə ˈkɜːrnəlz ɑːr əˈreɪndʒd ɪn niːt roʊz əˈraʊnd ðə kɑːb wɪtʃ hoʊldz ðɛm ɔːl ɪn pleɪs/',
        mouth: 'arranged：发 /dʒ/ 时嘴角略展；neat：/iː/ 嘴角向两侧展；place：双唇先闭后开。',
        tongue: '/dʒ/ 舌尖抵上齿龈后放开；/r/ 舌尖后缩、舌两侧上抬；/pl/ 双唇爆破后舌尖抵上齿龈。',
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
      id: 'corn-t3-2',
      tier: 3,
      zh: '苞叶保护玉米粒不受虫害，所以里面的粒是干净的。',
      en: 'The husk protects the kernels from pests, so the grains inside stay clean.',
      pronEn: {
        ipa: '/ðə hʌsk prəˈtɛkts ðə ˈkɜːrnəlz frəm pɛsts soʊ ðə ɡreɪnz ɪnˈsaɪd steɪ kliːn/',
        mouth: 'protects：双唇轻闭再送气；grains：/eɪ/ 嘴角由开到合；clean：/iː/ 嘴角向两侧展。',
        tongue: '/tɛ/ 舌尖抵上齿龈后弹开；/ps/ 舌尖靠近上齿龈；/kl/ 舌后部抬起后舌尖抵上齿龈。',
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
      id: 'corn-t3-3',
      tier: 3,
      zh: '玉米是禾本科植物，在炎热天气里长得很快，所以世界各地都种它。',
      en: 'Corn is a grass that grows fast in hot weather, so it is grown all over the world.',
      pronEn: {
        ipa: '/kɔːrn ɪz ə ɡræs ðæt ɡroʊz fæst ɪn hɑːt ˈwɛðər soʊ ɪt ɪz ɡroʊn ɔːl ˈoʊvər ðə wɜːrld/',
        mouth: 'grass：双唇张大；weather：/ð/ 时双唇放松；world：/ɜːr/ 双唇略圆后展。',
        tongue: '/ð/ 舌尖轻触上齿背；/æ/ 舌位低而前；/wɜːr/ 舌后部抬起后舌中部略抬并卷舌。',
        commonError: '把 weather 读成 wether，漏掉 /ð/。'
      },
      pronZh: {
        pinyin: 'hé běn kē',
        ipa: '/xɤ/ /pən/ /kʰɤ/',
        mouth: '三个字口型都中等张开。',
        tongue: '“禾”舌根擦音；“科”是送气舌根音。',
        commonError: '把“科”读成 gē，不送气。'
      }
    },
    {
      id: 'corn-t3-4',
      tier: 3,
      zh: '每一根玉米须都是一朵雌花的柱头，一朵花对应一粒玉米。',
      en: 'Each strand of silk is the style of one flower, and each flower becomes one kernel.',
      pronEn: {
        ipa: '/iːtʃ strænd əv sɪlk ɪz ðə staɪl əv wʌn ˈflaʊər ænd iːtʃ ˈflaʊər bɪˈkʌmz wʌn ˈkɜːrnəl/',
        mouth: 'strand：/æ/ 双唇张大；style：/aɪ/ 双唇由展到大开；becomes：双唇放松。',
        tongue: '/tʃ/ 舌尖抵上齿龈后放开；/str/ 舌尖靠近上齿龈后卷；/kʌ/ 舌位中低。',
        commonError: '把 strand 读成 /stænd/，漏掉 /r/。'
      },
      pronZh: {
        pinyin: 'zhù tóu',
        ipa: '/ʈʂu/ 与 /tʰoʊ/',
        mouth: '“柱”翘舌、双唇略圆；“头”送气、口型由圆到展。',
        tongue: '“柱”舌尖上翘抵硬腭前部；“头”舌尖抵上齿龈后弹开。',
        commonError: '把“柱”读成 zù，误用平舌。'
      }
    },
    {
      id: 'corn-t3-5',
      tier: 3,
      zh: '它像一把收起来的伞，因为苞叶就是伞面，把玉米粒藏在里面。',
      en: 'It looks like a folded umbrella, because the husks are the canopy that hides the kernels.',
      pronEn: {
        ipa: '/ɪt lʊks laɪk ə ˈfoʊldɪd ʌmˈbrɛlə bɪˈkɔːz ðə hʌsks ɑːr ðə ˈkænəpi ðæt haɪdz ðə ˈkɜːrnəlz/',
        mouth: 'looks：双唇放松；umbrella：重音在第二音节；canopy：/æ/ 双唇张大；hides：/aɪ/ 双唇由展到大开。',
        tongue: '/ʊ/ 舌后部抬高、双唇略圆；/br/ 双唇爆破后舌尖卷起；/kæ/ 舌位低而前。',
        commonError: '把 umbrella 重音放在第一音节，读成“UMbrella”。'
      },
      pronZh: {
        pinyin: 'sǎn',
        ipa: '/san/',
        mouth: '口型中等张开，收尾时舌尖抵上齿龈。',
        tongue: '“伞”是平舌擦音起头，前鼻音收尾。',
        commonError: '把“伞”读成 shǎn，误用翘舌。'
      }
    },
    {
      id: 'corn-t3-6',
      tier: 3,
      zh: '先发芽，再抽穗，最后灌浆成熟，整个过程大约需要三个月。',
      en: 'It sprouts first, then tassels, and finally ripens, which takes about three months.',
      pronEn: {
        ipa: '/ɪt spraʊts fɜːrst ðɛn ˈtæsəlz ænd ˈfaɪnəli ˈraɪpənz wɪtʃ teɪks əˈbaʊt θriː mʌnθs/',
        mouth: 'sprouts：双唇由圆到展；ripens：/aɪ/ 双唇由展到大开；months：/ʌ/ 口型中等，/nθ/ 舌尖抵上齿龈后轻触上齿背。',
        tongue: '/spr/ 舌尖靠近上齿龈后卷；/tæ/ 舌尖抵上齿龈；/θ/ 舌尖轻触上齿背；/nθ/ 先鼻音后齿擦音。',
        commonError: '把 tassels 读成 /ˈtɑːsəlz/，元音后移。'
      },
      pronZh: {
        pinyin: 'chōu suì',
        ipa: '/ʈʂʰoʊ/ 与 /swei/',
        mouth: '“抽”翘舌送气；“穗”平舌、双唇由圆到展。',
        tongue: '“抽”舌尖上翘抵硬腭前部；“穗”舌尖接近上齿背。',
        commonError: '把“穗”读成 shuì，误用翘舌。'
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
  references: {
    1: {
      zh: '这是玉米。它是黄色的。它有绿色的叶子，里面有很多玉米粒。中间有一根硬芯。它摸起来一粒一粒的。它是从种子长出来的，先发芽，再长高，最后结出玉米棒。',
      en: "This is corn. It is yellow. It has green leaves, and it has many kernels inside. There's a hard cob in the middle. It feels bumpy. It grows from a seed: it sprouts, then it grows tall, and finally it makes an ear."
    },
    2: {
      zh: '这是一根玉米。外面裹着几层绿色的苞叶，顶上有一缕细丝。剥开叶子，里面是一排排黄色的玉米粒，中间有一根硬硬的玉米芯。它摸起来一粒一粒的，有点粗糙。它是从种子长出来的：先发芽，再抽穗，最后灌浆成熟。',
      en: "This is an ear of corn. It's wrapped in layers of green husks, with a tuft of silk on top. Peel the husks and you see rows of yellow kernels around a hard cob. It feels bumpy and a little rough. Corn grows from a seed: it sprouts, then tassels, and finally fills out and ripens."
    },
    3: {
      zh: '这是一根玉米。剥开苞叶，玉米粒一排排排在玉米芯上，玉米芯把它们固定住。每一根玉米须都是一朵雌花的柱头，一朵花对应一粒玉米。苞叶保护玉米粒不受虫害，所以里面的粒是干净的。玉米是禾本科植物，在炎热天气里长得很快。它像一把收起来的伞，因为苞叶就是伞面，把玉米粒藏在里面。',
      en: "This is an ear of corn. Peel back the husks: the kernels are arranged in neat rows around the cob, which holds them all in place. Each strand of silk is the style of one flower, and each flower becomes one kernel. The husk protects the kernels from pests, so the grains inside stay clean. Corn is a grass that grows fast in hot weather. It looks like a folded umbrella, because the husks are the canopy that hides the kernels."
    }
  }
};
