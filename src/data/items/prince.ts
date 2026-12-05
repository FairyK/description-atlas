import type { Item } from '../../types';

export const prince: Item = {
  id: 'prince',
  themeId: 'literature',
  level: 3,
  titleZh: '小王子',
  titleEn: 'The Little Prince',
  imageNote: '占位图：沙漠里的飞行员与小王子，脚边是一只狐狸，天上悬着小行星 B-612 和一朵玫瑰',
  parts: [
    {
      labelZh: '飞行员',
      labelEn: 'pilot',
      noteZh: '书的第一人称叙述者，飞机坏在沙漠里，他一边修飞机一边听小王子讲故事。',
      noteEn: 'The narrator, whose plane has crashed in the desert, tells the story and listens to the prince.'
    },
    {
      labelZh: '小王子',
      labelEn: 'prince',
      noteZh: '来自小行星 B-612 的金发男孩，全书的主人公，一路寻找答案。',
      noteEn: 'A small golden-haired boy from asteroid B-612, the hero of the book.'
    },
    {
      labelZh: '玫瑰',
      labelEn: 'rose',
      noteZh: '小王子星球上那朵骄傲又娇弱的玫瑰，他离开以后才明白她有多重要。',
      noteEn: 'The proud, fragile flower on his planet; he misses her after he leaves.'
    },
    {
      labelZh: '狐狸',
      labelEn: 'fox',
      noteZh: '沙漠里的狐狸，教会小王子什么叫「驯养」，也就是建立联系、彼此负责。',
      noteEn: 'A desert fox who teaches the prince what it means to tame.'
    },
    {
      labelZh: '小行星',
      labelEn: 'asteroid',
      noteZh: '编号 B-612 的小行星，小王子的家，比一座房子大不了多少。',
      noteEn: 'The tiny planet B-612 where the prince lives; it is barely bigger than a house.'
    },
    {
      labelZh: '沙漠',
      labelEn: 'desert',
      noteZh: '飞行员迫降的沙漠，也是狐狸出现的地方，全书的主要舞台。',
      noteEn: 'The desert where the pilot is stranded; it is the main setting of the book.'
    }
  ],
  process: [
    '迫降：飞行员的飞机坏在沙漠里，他只能独自修飞机',
    '相遇：沙漠里走出一个金发小男孩，请他画一只羊',
    '游历：小王子讲起自己一路拜访过的星球和那些奇怪的大人',
    '驯养：狐狸教会他「驯养」的道理，他这才明白玫瑰的独一无二',
    '归去：为了回到玫瑰身边，他让蛇咬了自己，回到自己的星球'
  ],
  chunks: [
    {
      id: 'prince-t1-1',
      tier: 1,
      zh: '这是一个故事。',
      en: 'This is a story.',
      pronEn: {
        ipa: '/ðɪs ɪz ə ˈstɔːri/',
        mouth: 'this：双唇放松，舌尖轻触上齿背；story：/ɔː/ 双唇略收圆，尾音 /i/ 嘴角展开。',
        tongue: '/ð/ 舌尖轻触上齿背；/z/ 舌尖接近上齿龈；/st/ 舌尖抵上齿龈后擦出。',
        commonError: '把 story 读成“斯托里”，/ɔː/ 收得太圆像 /oʊ/。'
      },
      pronZh: {
        pinyin: 'gù shi',
        ipa: '/ku/ 与 /ʂɻ̩/',
        mouth: '“故”双唇撮圆；“事”翘舌，口型略开。',
        tongue: '“故”舌后部抬起；“事”舌尖上翘抵硬腭前部。',
        commonError: '把“故事”读成 gù sì，翘舌不到位。'
      }
    },
    {
      id: 'prince-t1-2',
      tier: 1,
      zh: '里面有一个小王子。',
      en: 'It has a little prince.',
      pronEn: {
        ipa: '/ɪt hæz ə ˈlɪtl prɪns/',
        mouth: 'little：/ɪ/ 嘴角略展；prince：双唇先闭后开，/ɪ/ 短促不拖长。',
        tongue: '/l/ 舌尖抵上齿龈；/tl/ 舌尖抵上齿龈后弹开；/pr/ 双唇爆破后舌尖卷起。',
        commonError: '把 prince 读成 /prɪŋs/，多加一个后鼻音。'
      },
      pronZh: {
        pinyin: 'xiǎo wáng zǐ',
        ipa: '/ɕiau/ /waŋ/ /tsɨ/',
        mouth: '“小”嘴角略展；“王”双唇由圆到展；“子”口型扁平。',
        tongue: '“小”舌面前部抬向硬腭；“王”舌根接近软腭（后鼻音）；“子”平舌，舌尖接近上齿背。',
        commonError: '把“王子”的“子”读成翘舌 zhǐ。'
      }
    },
    {
      id: 'prince-t1-3',
      tier: 1,
      zh: '里面还有一个飞行员。',
      en: 'It has a pilot, too.',
      pronEn: {
        ipa: '/ɪt hæz ə ˈpaɪlət tuː/',
        mouth: 'pilot：/aɪ/ 双唇由展到大开，尾音 /ət/ 双唇放松；too：双唇收圆前伸。',
        tongue: '/p/ 双唇爆破；/aɪ/ 由低到高滑动；/l/ 舌尖抵上齿龈；/t/ 舌尖抵上齿龈。',
        commonError: '把 pilot 重音放在第二音节，读成 pi-LOT。'
      },
      pronZh: {
        pinyin: 'fēi xíng yuán',
        ipa: '/fei/ /ɕiŋ/ /ɥɛn/',
        mouth: '“飞”嘴角展开；“行”口型中等；“员”双唇撮圆。',
        tongue: '“飞”唇齿擦音起头，舌前部抬向硬腭；“行”舌根接近软腭；“员”舌面前部抬向硬腭并撮口。',
        commonError: '把“飞行员”的“行”读成 háng，声母和韵母都错。'
      }
    },
    {
      id: 'prince-t1-4',
      tier: 1,
      zh: '里面有一朵玫瑰。',
      en: 'It has a rose.',
      pronEn: {
        ipa: '/ɪt hæz ə roʊz/',
        mouth: 'rose：双唇先收圆发 /oʊ/，尾音 /z/ 双唇放松。',
        tongue: '/r/ 舌尖后缩、舌两侧上抬；/oʊ/ 舌后部抬起并圆唇滑动；/z/ 舌尖接近上齿龈。',
        commonError: '把 rose 的词尾读成清音 /s/，变成 /roʊs/。'
      },
      pronZh: {
        pinyin: 'méi gui',
        ipa: '/mei/ 与 /kwei/',
        mouth: '“玫”嘴角展开；“瑰”双唇由圆到展。',
        tongue: '“玫”双唇鼻音起头，舌前部抬向硬腭；“瑰”舌根抬起后向前滑动。',
        commonError: '把“玫瑰”的“瑰”读成重音 guī，没有读轻声。'
      }
    },
    {
      id: 'prince-t1-5',
      tier: 1,
      zh: '里面有一只狐狸。',
      en: 'It has a fox.',
      pronEn: {
        ipa: '/ɪt hæz ə fɑːks/',
        mouth: 'fox：/ɑː/ 口腔打开，尾音 /ks/ 嘴角略展、齿间留窄缝。',
        tongue: '/f/ 上齿轻触下唇；/ɑː/ 舌后部低平；/k/ 舌后部抬起；/s/ 舌尖接近上齿龈。',
        commonError: '把 fox 读成 /fɔːks/，元音过于圆唇。'
      },
      pronZh: {
        pinyin: 'hú li',
        ipa: '/xu/ 与 /li/',
        mouth: '“狐”双唇撮圆；“狸”嘴角略展，读轻声。',
        tongue: '“狐”舌根接近软腭；“狸”舌尖抵上齿龈。',
        commonError: '把“狐狸”的“狸”读成 lǐ，没有读轻声。'
      }
    },
    {
      id: 'prince-t1-6',
      tier: 1,
      zh: '那里有一片大沙漠。',
      en: 'There is a big desert.',
      pronEn: {
        ipa: '/ðɛr ɪz ə bɪɡ ˈdɛzərt/',
        mouth: 'big：双唇放松；desert：/ɛ/ 嘴角略展，尾音 /t/ 双唇放松。',
        tongue: '/ð/ 舌尖轻触上齿背；/ɡ/ 舌后部抬起；/z/ 舌尖接近上齿龈；/r/ 舌尖后缩。',
        commonError: '把 desert 重音放在第二音节，读成 /dɪˈzɜːrt/。'
      },
      pronZh: {
        pinyin: 'shā mò',
        ipa: '/ʂa/ 与 /mwo/',
        mouth: '“沙”口型中等张开；“漠”双唇先闭后开，口腔中等。',
        tongue: '“沙”翘舌擦音，舌尖上翘；“漠”双唇鼻音起头，舌后部抬起。',
        commonError: '把“沙漠”读成 sā mò，误用平舌。'
      }
    },
    {
      id: 'prince-t2-1',
      tier: 2,
      zh: '这是一个关于小王子的故事，他来自一颗很小的星球。',
      en: 'This is a story about a little prince from a tiny planet.',
      pronEn: {
        ipa: '/ðɪs ɪz ə ˈstɔːri əˈbaʊt ə ˈlɪtl prɪns frəm ə ˈtaɪni ˈplænɪt/',
        mouth: 'about：/aʊ/ 双唇由大开收圆；tiny：/aɪ/ 双唇由展到大开；planet：/æ/ 双唇张大。',
        tongue: '/b/ 双唇爆破；/t/ 舌尖抵上齿龈；/pl/ 双唇爆破后舌尖抵上齿龈；/n/ 舌尖抵上齿龈。',
        commonError: '把 planet 读成 /ˈpleɪnɪt/，元音读成双元音。'
      },
      pronZh: {
        pinyin: 'xīng qiú',
        ipa: '/ɕiŋ/ 与 /tɕʰiou/',
        mouth: '“星”嘴角略展；“球”双唇由展到圆。',
        tongue: '“星”舌面前部抬向硬腭，舌根抵软腭收尾（后鼻音）；“球”舌面前部抬起并撮口。',
        commonError: '把“星球”读成 xīn qiú，误用前鼻音。'
      }
    },
    {
      id: 'prince-t2-2',
      tier: 2,
      zh: '一个飞行员飞机坏了，迫降在沙漠里，在那里遇见了他。',
      en: 'A pilot meets him in the desert after his plane breaks down.',
      pronEn: {
        ipa: '/ə ˈpaɪlət miːts hɪm ɪn ðə ˈdɛzərt ˈæftər hɪz pleɪn breɪks daʊn/',
        mouth: 'meets：嘴角向两侧展；plane：/eɪ/ 由展到略合；down：/aʊ/ 由大开收圆。',
        tongue: '/m/ 双唇闭合；/ts/ 舌尖抵上齿龈后擦出；/br/ 双唇爆破后舌尖卷起；/d/ 舌尖抵上齿龈。',
        commonError: '把 breaks 读成 /breɪk/，漏掉词尾 /s/。'
      },
      pronZh: {
        pinyin: 'pò jiàng',
        ipa: '/pʰwo/ 与 /tɕjaŋ/',
        mouth: '“迫”双唇送气爆破；“降”口型由展到开。',
        tongue: '“迫”双唇爆破后舌后部抬起；“降”舌面前部抬向硬腭，舌根抵软腭收尾。',
        commonError: '把“迫降”读成 pǎi jiàng，把“迫”读成 pǎi。'
      }
    },
    {
      id: 'prince-t2-3',
      tier: 2,
      zh: '小王子给飞行员讲起自己一路拜访过的星球。',
      en: 'He tells the pilot about the planets he has visited.',
      pronEn: {
        ipa: '/hiː tɛlz ðə ˈpaɪlət əˈbaʊt ðə ˈplænɪts hiː hæz ˈvɪzɪtɪd/',
        mouth: 'tells：/ɛ/ 嘴角略展；visited：/ɪ/ 嘴角略展，尾音 /ɪd/ 双唇放松。',
        tongue: '/t/ 舌尖抵上齿龈；/l/ 舌尖抵上齿龈；/z/ 舌尖接近上齿龈；/v/ 上齿轻触下唇。',
        commonError: '把 visited 读成 /ˈvɪzɪt/，漏掉词尾 /ɪd/。'
      },
      pronZh: {
        pinyin: 'bài fǎng',
        ipa: '/pai/ 与 /faŋ/',
        mouth: '“拜”双唇送气爆破；“访”唇齿擦音，口型中等。',
        tongue: '“拜”舌尖抵上齿龈后弹开，韵母由 /a/ 滑向 /i/；“访”舌根接近软腭（后鼻音）。',
        commonError: '把“拜访”的“访”读成 fǎn，误用前鼻音。'
      }
    },
    {
      id: 'prince-t2-4',
      tier: 2,
      zh: '他自己的星球上，有一朵骄傲的玫瑰在等他。',
      en: 'A proud rose is waiting for him on his own planet.',
      pronEn: {
        ipa: '/ə praʊd roʊz ɪz ˈweɪtɪŋ fɔːr hɪm ɑːn hɪz oʊn ˈplænɪt/',
        mouth: 'proud：/aʊ/ 由大开收圆；waiting：/eɪ/ 由展到略合；own：双唇由圆到展。',
        tongue: '/pr/ 双唇爆破后舌尖卷起；/w/ 双唇收圆后舌后部抬起；/ŋ/ 舌根抵软腭。',
        commonError: '把 proud 读成 /prɔːd/，双元音没有滑动。'
      },
      pronZh: {
        pinyin: 'jiāo ào',
        ipa: '/tɕjau/ 与 /au/',
        mouth: '“骄”嘴角展开；“傲”口型由大开收圆。',
        tongue: '“骄”舌面前部抬向硬腭；“傲”零声母，舌后部低平后抬起。',
        commonError: '把“骄傲”的“傲”读成 áo，声调错误。'
      }
    },
    {
      id: 'prince-t2-5',
      tier: 2,
      zh: '沙漠里的狐狸教会他什么叫驯养。',
      en: 'A fox in the desert teaches him what it means to tame.',
      pronEn: {
        ipa: '/ə fɑːks ɪn ðə ˈdɛzərt ˈtiːtʃɪz hɪm wʌt ɪt miːnz tə teɪm/',
        mouth: 'teaches：/iː/ 嘴角向两侧展；means：嘴角展开；tame：/eɪ/ 由展到略合。',
        tongue: '/tʃ/ 舌尖抵上齿龈后放开；/z/ 舌尖接近上齿龈；/m/ 双唇闭合；/t/ 舌尖抵上齿龈。',
        commonError: '把 teaches 读成 /ˈtiːtʃ/，漏掉词尾 /ɪz/。'
      },
      pronZh: {
        pinyin: 'xùn yǎng',
        ipa: '/ɕyn/ 与 /jaŋ/',
        mouth: '“驯”双唇撮圆；“养”口型中等张开。',
        tongue: '“驯”舌面前部抬向硬腭并撮口；“养”舌面后部抬向软腭（后鼻音）。',
        commonError: '把“驯养”的“驯”读成 shùn，误用翘舌。'
      }
    },
    {
      id: 'prince-t2-6',
      tier: 2,
      zh: '最后，他回到自己的星球，回到玫瑰身边。',
      en: 'In the end, he goes back home to his rose.',
      pronEn: {
        ipa: '/ɪn ði ɛnd hiː ɡoʊz bæk hoʊm tə hɪz roʊz/',
        mouth: 'end：/ɛ/ 嘴角略展；goes：双唇由圆到展；home：双唇先圆后展。',
        tongue: '/ɡ/ 舌后部抬起；/oʊ/ 舌后部抬向软腭并圆唇；/m/ 双唇闭合；/z/ 舌尖接近上齿龈。',
        commonError: '把 goes 读成 /ɡoʊ/，漏掉词尾 /z/。'
      },
      pronZh: {
        pinyin: 'huí qù',
        ipa: '/xwei/ 与 /tɕʰy/',
        mouth: '“回”双唇由圆到展；“去”双唇撮圆，送气明显。',
        tongue: '“回”舌根擦音后舌面向前滑动；“去”舌面前部抬向硬腭并撮口。',
        commonError: '把“回去”的“去”读成 qǔ，声调错误。'
      }
    },
    {
      id: 'prince-t3-1',
      tier: 3,
      zh: '这是一个由飞行员讲述的童话，主角是一个来自小行星 B-612 的小王子。',
      en: 'It is a tale told by a pilot, whose hero is a small prince from asteroid B-612.',
      pronEn: {
        ipa: '/ɪt ɪz ə teɪl toʊld baɪ ə ˈpaɪlət huːz ˈhɪroʊ ɪz ə smɔːl prɪns frəm ˈæstərɔɪd biː sɪks ˈhʌndrəd ənd twɛlv/',
        mouth: 'tale：/eɪ/ 由展到略合；asteroid：/æ/ 双唇张大，/ɔɪ/ 由圆到展。',
        tongue: '/t/ 舌尖抵上齿龈；/ld/ 舌尖抵上齿龈；/h/ 气流从声门擦出；/st/ 舌尖抵上齿龈后擦出。',
        commonError: '把 asteroid 读成 /ˈæstəroʊɪd/，把 /ɔɪ/ 读成 /oʊ/。'
      },
      pronZh: {
        pinyin: 'xiǎo xíng xīng',
        ipa: '/ɕiau/ /ɕiŋ/ /ɕiŋ/',
        mouth: '三个字口型都偏展，后两个字都是后鼻音。',
        tongue: '“小”舌面前部抬向硬腭；“行”“星”收尾时舌根抵软腭。',
        commonError: '把“小行星”读成 xiǎo xīn xīn，误用前鼻音。'
      }
    },
    {
      id: 'prince-t3-2',
      tier: 3,
      zh: '飞机坏在沙漠里，他一边修飞机，一边听小王子讲起自己拜访过的那些星球。',
      en: 'After his plane breaks down in the desert, he listens while the prince describes the planets he has visited.',
      pronEn: {
        ipa: '/ˈæftər hɪz pleɪn breɪks daʊn ɪn ðə ˈdɛzərt hiː ˈlɪsnz waɪl ðə prɪns dɪˈskraɪbz ðə ˈplænɪts hiː hæz ˈvɪzɪtɪd/',
        mouth: 'listens：/ɪ/ 嘴角略展；while：/aɪ/ 双唇由展到大开；describes：/aɪ/ 滑动后双唇放松。',
        tongue: '/sn/ 舌尖抵上齿龈后放开；/skr/ 舌尖靠近上齿龈后卷；/bz/ 双唇爆破后舌尖接近上齿龈。',
        commonError: '把 listens 读成 /ˈlɪsənz/，多出一个元音。'
      },
      pronZh: {
        pinyin: 'jiǎng qǐ',
        ipa: '/tɕjaŋ/ 与 /tɕʰi/',
        mouth: '“讲”口型由展到开；“起”送气，嘴角略展。',
        tongue: '“讲”舌面前部抬向硬腭，舌根抵软腭收尾；“起”舌尖抵上齿龈后弹开。',
        commonError: '把“讲起”的“讲”读成 jiǎn，误用前鼻音。'
      }
    },
    {
      id: 'prince-t3-3',
      tier: 3,
      zh: '他星球上那朵玫瑰骄傲又娇弱，可他离开以后才明白自己有多想她。',
      en: 'The rose on his planet is proud and fragile, yet he only misses her after he leaves.',
      pronEn: {
        ipa: '/ðə roʊz ɑːn hɪz ˈplænɪt ɪz praʊd ænd ˈfrædʒl jɛt hiː ˈoʊnli ˈmɪsɪz hɜːr ˈæftər hiː liːvz/',
        mouth: 'fragile：/æ/ 双唇张大，/dʒ/ 嘴角略展；misses：/ɪ/ 嘴角略展；leaves：/iː/ 嘴角向两侧展。',
        tongue: '/fr/ 上齿轻触下唇后舌尖卷起；/dʒ/ 舌尖抵上齿龈后放开；/z/ 舌尖接近上齿龈。',
        commonError: '把 fragile 读成 /ˈfrædʒaɪl/，多出一个 /aɪ/。'
      },
      pronZh: {
        pinyin: 'jiāo ruò',
        ipa: '/tɕjau/ 与 /ʐwo/',
        mouth: '“娇”嘴角展开；“弱”翘舌，双唇由圆到展。',
        tongue: '“娇”舌面前部抬向硬腭；“弱”舌尖上翘抵硬腭前部。',
        commonError: '把“娇弱”的“弱”读成 luò，混淆 r 与 l。'
      }
    },
    {
      id: 'prince-t3-4',
      tier: 3,
      zh: '狐狸告诉他，驯养就是建立联系，从此彼此都要为对方负责。',
      en: 'The fox tells him that to tame is to build a bond, so that each becomes responsible for the other.',
      pronEn: {
        ipa: '/ðə fɑːks tɛlz hɪm ðæt tə teɪm ɪz tə bɪld ə bɑːnd soʊ ðæt iːtʃ bɪˈkʌmz rɪˈspɑːnsəbl fɔːr ði ˈʌðər/',
        mouth: 'bond：/ɑː/ 口腔打开；responsible：重音在第二音节，/ɑː/ 双唇张大；other：/ʌ/ 口型中等。',
        tongue: '/b/ 双唇爆破；/nd/ 舌尖抵上齿龈；/sp/ 舌尖抵上齿龈后双唇爆破；/ð/ 舌尖轻触上齿背。',
        commonError: '把 responsible 重音放在第一音节，读成 /ˈriːspɑːnsəbl/。'
      },
      pronZh: {
        pinyin: 'fù zé',
        ipa: '/fu/ 与 /tsɤ/',
        mouth: '“负”双唇撮圆；“责”口型中等张开。',
        tongue: '“负”唇齿擦音起头，舌后部抬起；“责”平舌，舌尖接近上齿背。',
        commonError: '把“负责”读成 fù zhé，误用翘舌。'
      }
    },
    {
      id: 'prince-t3-5',
      tier: 3,
      zh: '狐狸还说，真正重要的东西用眼睛是看不见的，只有用心才看得清。',
      en: 'The fox adds that what is essential is invisible to the eye, so one must look with the heart.',
      pronEn: {
        ipa: '/ðə fɑːks ædz ðæt wʌt ɪz ɪˈsɛnʃl ɪz ɪnˈvɪzəbl tə ði aɪ soʊ wʌn mʌst lʊk wɪð ðə hɑːrt/',
        mouth: 'essential：/ɛ/ 嘴角略展；invisible：/ɪ/ 嘴角略展；heart：/ɑː/ 口腔打开。',
        tongue: '/ʃ/ 舌面前部抬向硬腭；/z/ 舌尖接近上齿龈；/bl/ 双唇爆破后舌尖抵上齿龈；/h/ 气流从声门擦出。',
        commonError: '把 invisible 读成 /ɪnˈvaɪzəbl/，把 /ɪ/ 读成 /aɪ/。'
      },
      pronZh: {
        pinyin: 'kàn jiàn',
        ipa: '/kʰan/ 与 /tɕjɛn/',
        mouth: '“看”口型大开；“见”嘴角展开。',
        tongue: '“看”舌根抬起后舌尖抵上齿龈（前鼻音）；“见”舌面前部抬向硬腭。',
        commonError: '把“看见”读成 kàn jiàng，误用后鼻音。'
      }
    },
    {
      id: 'prince-t3-6',
      tier: 3,
      zh: '所以他选择回去，哪怕被蛇咬一口会要了他的命。',
      en: 'That is why the prince chooses to return, even though the bite of the snake will cost him his life.',
      pronEn: {
        ipa: '/ðæt ɪz waɪ ðə prɪns ˈtʃuːzɪz tə rɪˈtɜːrn ˈiːvən ðoʊ ðə baɪt əv ðə sneɪk wɪl kɔːst hɪm hɪz laɪf/',
        mouth: 'chooses：/uː/ 双唇收圆；return：/ɜːr/ 双唇放松带卷舌；bite：/aɪ/ 由展到大开；cost：口腔打开。',
        tongue: '/tʃ/ 舌尖抵上齿龈后放开；/z/ 舌尖接近上齿龈；/sn/ 舌尖抵上齿龈后放开；/f/ 上齿轻触下唇。',
        commonError: '把 return 读成 /rɪˈtuːrn/，元音读错。'
      },
      pronZh: {
        pinyin: 'shé yǎo',
        ipa: '/ʂɤ/ 与 /jau/',
        mouth: '“蛇”翘舌，口型中等；“咬”口型由开到合。',
        tongue: '“蛇”舌尖上翘抵硬腭前部；“咬”零声母，舌后部低平后抬起。',
        commonError: '把“蛇”读成 sé，误用平舌。'
      }
    }
  ],
  science: [
    {
      zh: '《小王子》1943 年出版，作者圣埃克苏佩里是法国作家，本人也是一名飞行员。',
      en: 'The Little Prince was published in 1943 by Antoine de Saint-Exupery, a French writer who was also a pilot.'
    },
    {
      zh: '书里的插图由作者亲手绘制，水彩笔触简单，却成了这本书的标志。',
      en: 'The illustrations were drawn by the author himself, in a simple watercolor style that became the signature of the book.'
    },
    {
      zh: '这本书被译成数百种语言，全球销量超过一亿册。',
      en: 'It has been translated into hundreds of languages, and it has sold more than one hundred million copies.'
    },
    {
      zh: '狐狸说的「驯养」意思是建立联系、彼此负责；书中原话是：真正重要的东西用眼睛是看不见的，只有用心才能看清。',
      en: 'The fox teaches the word tame, which means building a bond; as the book says, "It is only with the heart that one can see rightly; what is essential is invisible to the eye."'
    },
    {
      zh: '1944 年，作者在一次飞行任务中失踪，此后一直没有被找到。',
      en: 'In 1944 the author disappeared on a flight mission, and his plane was never found.'
    }
  ],
  variants: [
    '换一个同类物：描述另一部童话，比如《夏洛的网》，同样有会说话的动物和成长主题。',
    '换一种顺序：先说结局，再倒回去讲小王子一路的游历。',
    '给一个比喻：把这部作品比作什么？为什么像？'
  ],
  cardIds: [
    'c-metaphor',
    'c-sequence',
    'c-time',
    'c-cause',
    'c-partwhole',
    'c-summary',
    'c-example'
  ],
  references: {
    1: {
      zh: '这是一个故事。里面有一个小王子，还有一个飞行员。里面有一朵玫瑰，也有一只狐狸。那里有一片大沙漠，还有一颗小小的星球，那颗星球就是他的家。',
      en: 'This is a story. It has a little prince, and it has a pilot, too. It has a rose, and it has a fox. There is a big desert, and there is a small planet, and it is his home.'
    },
    2: {
      zh: '这是一个关于小王子的故事，他来自一颗很小的星球。一个飞行员飞机坏了，迫降在沙漠里，在那里遇见了他。小王子给飞行员讲起自己一路拜访过的星球。他自己的星球上，有一朵骄傲的玫瑰在等他。沙漠里的狐狸教会他什么叫驯养。最后，他回到自己的星球，回到玫瑰身边。',
      en: 'This is a story about a little prince from a tiny planet. A pilot meets him in the desert after his plane breaks down. He tells the pilot about the planets he has visited. A proud rose is waiting for him on his own planet. A fox in the desert teaches him what it means to tame. In the end, he goes back home to his rose.'
    },
    3: {
      zh: '这是一个由飞行员讲述的童话，主角是一个来自小行星 B-612 的小王子。飞机坏在沙漠里，他一边修飞机，一边听小王子讲起自己拜访过的那些星球。他星球上那朵玫瑰骄傲又娇弱，可他离开以后才明白自己有多想她。狐狸告诉他，驯养就是建立联系，从此彼此都要为对方负责。狐狸还说，真正重要的东西用眼睛是看不见的，只有用心才看得清。所以他选择回去，哪怕被蛇咬一口会要了他的命。',
      en: 'It is a tale told by a pilot, whose hero is a small prince from asteroid B-612. After his plane breaks down in the desert, he listens while the prince describes the planets he has visited. The rose on his planet is proud and fragile, yet he only misses her after he leaves. The fox tells him that to tame is to build a bond, so that each becomes responsible for the other. The fox adds that what is essential is invisible to the eye, so one must look with the heart. That is why the prince chooses to return, even though the bite of the snake will cost him his life.'
    }
  }
};
