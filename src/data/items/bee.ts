import type { Item } from '../../types';

export const bee: Item = {
  id: 'bee',
  themeId: 'animal',
  level: 2,
  titleZh: '蜜蜂',
  titleEn: 'Honeybee',
  imageNote:
    '占位图：一只蜜蜂的侧面图，标出触角、复眼、胸、翅、绒毛与螫针，下方附卵、幼虫、蛹、成虫四个阶段',
  parts: [
    {
      labelZh: '触角',
      labelEn: 'antenna',
      noteZh: '头上的一对细长触角，用来闻气味和探路。',
      noteEn: 'Two long feelers on the head that sense smell and touch.'
    },
    {
      labelZh: '复眼',
      labelEn: 'compound eye',
      noteZh: '一对大眼睛，由数千个小眼拼成。',
      noteEn: 'A large eye made of thousands of tiny lenses.'
    },
    {
      labelZh: '胸',
      labelEn: 'thorax',
      noteZh: '中间那一节，六条腿和四片翅都长在它上面。',
      noteEn: 'The middle part, where the six legs and four wings attach.'
    },
    {
      labelZh: '翅',
      labelEn: 'wing',
      noteZh: '两对透明的薄翅，飞起来时前后翅连成一片。',
      noteEn: 'Two pairs of clear wings that hook together in flight.'
    },
    {
      labelZh: '绒毛',
      labelEn: 'hair',
      noteZh: '覆盖全身的细毛，花粉就挂在上面。',
      noteEn: 'Fine hair over the body that traps pollen.'
    },
    {
      labelZh: '螫针',
      labelEn: 'stinger',
      noteZh: '腹部末端的毒针，工蜂一生只用一次。',
      noteEn: 'The sharp tip at the end of the abdomen, used only once.'
    }
  ],
  process: [
    '产卵：蜂王把卵产在六角形的巢房里',
    '幼虫：卵孵化成幼虫，由工蜂喂养，长得很快',
    '封盖：工蜂用蜂蜡把巢房封上，幼虫在里面化成蛹',
    '羽化：成虫咬破封盖，从巢房里爬出来',
    '采蜜：成虫飞出蜂巢，采花蜜和花粉'
  ],
  chunks: [
    {
      id: 'bee-t1-1',
      tier: 1,
      zh: '这是蜜蜂。',
      en: 'This is a honeybee.',
      pronEn: {
        ipa: '/ðɪs ɪz ə ˈhʌnibiː/',
        mouth: 'this：双唇放松；honeybee：/ʌ/ 口型中等，/iː/ 嘴角向两侧展。',
        tongue: '/ð/ 舌尖轻触上齿背；/n/ 舌尖抵上齿龈；/iː/ 舌前部高抬。',
        commonError: '把 honeybee 读成两个重音，或漏掉中间的 /i/。'
      },
      pronZh: {
        pinyin: 'mì fēng',
        ipa: '/mi/ 与 /fəŋ/',
        mouth: '“蜜”嘴角展开；“蜂”唇齿擦音起头，双唇不圆。',
        tongue: '“蜜”舌面前部抬向硬腭；“蜂”舌尖轻触下唇，韵母是后鼻音。',
        commonError: '把“蜂”读成 fēn，收尾误用前鼻音。'
      }
    },
    {
      id: 'bee-t1-2',
      tier: 1,
      zh: '它身体分三部分。',
      en: 'It has three body parts.',
      pronEn: {
        ipa: '/ɪt hæz θriː ˈbɑːdi pɑːrts/',
        mouth: 'three：/iː/ 嘴角展开；body：/ɑː/ 口腔打开；parts：双唇放松。',
        tongue: '/θ/ 舌尖轻触上齿背；/r/ 舌尖后缩；/ɑː/ 舌后部低平。',
        commonError: '把 /θ/ 读成 /s/，three 听起来像“sree”。'
      },
      pronZh: {
        pinyin: 'shēn tǐ',
        ipa: '/ʂən/ 与 /tʰi/',
        mouth: '“身”口型中等偏开；“体”嘴角略展，送气明显。',
        tongue: '“身”翘舌擦音、前鼻音收尾；“体”舌尖抵上齿龈后弹开。',
        commonError: '把“身”读成 shēng，误用后鼻音。'
      }
    },
    {
      id: 'bee-t1-3',
      tier: 1,
      zh: '它有六条腿。',
      en: 'It has six legs.',
      pronEn: {
        ipa: '/ɪt hæz sɪks lɛɡz/',
        mouth: 'six：/s/ 齿间窄缝；legs：/ɛ/ 口型中等，词尾 /z/ 双唇放松。',
        tongue: '/s/ 舌尖靠近上齿背；/ks/ 舌后部抬起；/ɡ/ 舌后部爆破。',
        commonError: '漏掉词尾 /z/，把 legs 读成 leg。'
      },
      pronZh: {
        pinyin: 'liù tiáo tuǐ',
        ipa: '/ljoʊ/ 与 /tʰwei/',
        mouth: '“六”双唇先圆后展；“腿”双唇撮圆后略放。',
        tongue: '“六”舌尖抵上齿龈；“腿”舌根抬起，圆唇度要够。',
        commonError: '把“腿”读成 těi，圆唇不到位。'
      }
    },
    {
      id: 'bee-t1-4',
      tier: 1,
      zh: '它有四片翅膀。',
      en: 'It has four wings.',
      pronEn: {
        ipa: '/ɪt hæz fɔːr wɪŋz/',
        mouth: 'four：双唇略收圆；wings：/ɪ/ 嘴角略展，词尾 /ŋz/ 双唇放松。',
        tongue: '/f/ 上齿轻触下唇；/ɔːr/ 舌后部抬起并卷舌；/ŋ/ 舌根抵软腭。',
        commonError: '把 /ŋ/ 读成 /n/，wings 听起来像“wins”。'
      },
      pronZh: {
        pinyin: 'chì bǎng',
        ipa: '/ʈʂʰʅ/ 与 /pɑŋ/',
        mouth: '“翅”翘舌送气、口型扁平；“膀”双唇先闭后开。',
        tongue: '“翅”舌尖上翘抵硬腭前部；“膀”韵母是后鼻音，舌根接近软腭。',
        commonError: '把“翅”读成 cì，误用平舌。'
      }
    },
    {
      id: 'bee-t1-5',
      tier: 1,
      zh: '它起初是一个卵。',
      en: 'It is an egg first.',
      pronEn: {
        ipa: '/ɪt ɪz æn ɛɡ fɜːrst/',
        mouth: 'egg：/ɛ/ 口型中等张开；first：/ɜːr/ 双唇略展，词尾 /st/ 齿间窄缝。',
        tongue: '/ɡ/ 舌后部抬起爆破；/ɜːr/ 舌中部略抬并卷舌；/st/ 舌尖抵上齿龈。',
        commonError: '把 /ɛ/ 读成 /eɪ/，egg 听起来像“eig”。'
      },
      pronZh: {
        pinyin: 'luǎn',
        ipa: '/lwan/',
        mouth: '双唇由展到圆，口型由开略收。',
        tongue: '舌尖抵上齿龈，舌面先低后抬，收尾舌尖再抵上齿龈（前鼻音）。',
        commonError: '把“卵”读成 luán，第二声读错。'
      }
    },
    {
      id: 'bee-t1-6',
      tier: 1,
      zh: '它寻找花朵。',
      en: 'It looks for flowers.',
      pronEn: {
        ipa: '/ɪt lʊks fɔːr ˈflaʊərz/',
        mouth: 'looks：/ʊ/ 双唇略圆；flowers：/aʊ/ 双唇由展到大开再收圆。',
        tongue: '/l/ 舌尖抵上齿龈；/f/ 上齿轻触下唇；/aʊ/ 由低到高滑动。',
        commonError: '把 /aʊ/ 读成单元音 /ɑː/，flowers 听起来像“flarers”。'
      },
      pronZh: {
        pinyin: 'xún zhǎo',
        ipa: '/ɕyn/ 与 /ʈʂau/',
        mouth: '“寻”双唇撮圆；“找”翘舌、双唇由开到合。',
        tongue: '“寻”舌面前部抬向硬腭；“找”舌尖上翘抵硬腭前部。',
        commonError: '把“寻”读成 xín，撮口不到位。'
      }
    },
    {
      id: 'bee-t2-1',
      tier: 2,
      zh: '一只蜜蜂有头、胸、腹三部分。',
      en: 'A honeybee has a head, a thorax and an abdomen.',
      pronEn: {
        ipa: '/ə ˈhʌnibiː hæz ə hɛd ə ˈθɔːræks ænd ən ˈæbdəmən/',
        mouth: 'thorax：/ɔː/ 双唇略圆；abdomen：重音在第一音节，/æ/ 双唇张大。',
        tongue: '/θ/ 舌尖轻触上齿背；/æ/ 舌位低而前；/m/ 双唇闭合。',
        commonError: '把 abdomen 重音放到第二音节，读成“abDOmen”。'
      },
      pronZh: {
        pinyin: 'xiōng fù',
        ipa: '/ɕjʊŋ/ 与 /fu/',
        mouth: '“胸”双唇略圆；“腹”双唇撮圆。',
        tongue: '“胸”舌面前部抬向硬腭、后鼻音收尾；“腹”舌根接近软腭。',
        commonError: '把“胸”读成 xōng，丢掉介音 i。'
      }
    },
    {
      id: 'bee-t2-2',
      tier: 2,
      zh: '它有六条腿、四片翅和两根触角。',
      en: 'It has six legs, four wings and two antennae.',
      pronEn: {
        ipa: '/ɪt hæz sɪks lɛɡz fɔːr wɪŋz ænd tuː ænˈtɛniː/',
        mouth: 'antennae：重音在第二音节，/ɛ/ 嘴角略展，词尾 /iː/ 嘴角展开。',
        tongue: '/n/ 舌尖抵上齿龈；/t/ 舌尖抵上齿龈后弹开；/iː/ 舌前部高抬。',
        commonError: '把 antennae 读成“an-TEN-ay”，词尾错成 /eɪ/。'
      },
      pronZh: {
        pinyin: 'chù jiǎo',
        ipa: '/ʈʂʰu/ 与 /tɕjau/',
        mouth: '“触”翘舌送气、双唇略圆；“角”口型由展到合。',
        tongue: '“触”舌尖上翘抵硬腭前部；“角”舌面前部抬向硬腭。',
        commonError: '把“触角”读成 cù jiǎo，误用平舌。'
      }
    },
    {
      id: 'bee-t2-3',
      tier: 2,
      zh: '它的复眼由数千个小眼组成。',
      en: 'Its compound eyes are made of thousands of tiny lenses.',
      pronEn: {
        ipa: '/ɪts ˈkɑːmpaʊnd aɪz ɑːr meɪd əv ˈθaʊzəndz əv ˈtaɪni ˈlɛnzɪz/',
        mouth: 'compound：/aʊ/ 双唇由展到圆；tiny：/aɪ/ 双唇由展到大开；lenses：/ɛ/ 口型中等。',
        tongue: '/m/ 双唇闭合；/θ/ 舌尖轻触上齿背；/z/ 舌尖靠近上齿背。',
        commonError: '把 lenses 读成“lensis”，词尾多出一个元音。'
      },
      pronZh: {
        pinyin: 'fù yǎn',
        ipa: '/fu/ 与 /jɛn/',
        mouth: '“复”双唇撮圆；“眼”口型由展到合。',
        tongue: '“复”舌根接近软腭；“眼”零声母、前鼻音收尾。',
        commonError: '把“眼”读成 yǎng，误用后鼻音。'
      }
    },
    {
      id: 'bee-t2-4',
      tier: 2,
      zh: '它浑身是绒毛，尾部有一根螫针。',
      en: 'Its body is covered with hair, and it has a stinger.',
      pronEn: {
        ipa: '/ɪts ˈbɑːdi ɪz ˈkʌvərd wɪð hɛr ænd ɪt hæz ə ˈstɪŋər/',
        mouth: 'covered：/ʌ/ 口型中等；hair：/ɛ/ 双唇略展；stinger：/ɪ/ 嘴角略展。',
        tongue: '/v/ 上齿轻触下唇；/ɡ/ 舌后部抬起；/ŋ/ 舌根抵软腭。',
        commonError: '把 hair 读成 /hɪr/，元音抬得太高。'
      },
      pronZh: {
        pinyin: 'shì zhēn',
        ipa: '/ʂʅ/ 与 /ʈʂən/',
        mouth: '“螫”翘舌送气、口型扁平；“针”翘舌不送气。',
        tongue: '“螫”舌尖上翘抵硬腭前部；“针”前鼻音收尾。',
        commonError: '把“螫”读成 sì，误用平舌。'
      }
    },
    {
      id: 'bee-t2-5',
      tier: 2,
      zh: '它先是卵，再变成幼虫和蛹。',
      en: 'It starts as an egg, then becomes a larva and a pupa.',
      pronEn: {
        ipa: '/ɪt stɑːrts æz æn ɛɡ ðɛn bɪˈkʌmz ə ˈlɑːrvə ænd ə ˈpjuːpə/',
        mouth: 'starts：/ɑː/ 口腔打开；larva：/ɑː/ 双唇张大；pupa：/uː/ 双唇收圆。',
        tongue: '/st/ 舌尖抵上齿龈；/r/ 舌尖后缩；/p/ 双唇爆破后舌面抬向硬腭。',
        commonError: '把 pupa 读成 /ˈpuːpə/，丢掉 /j/ 的撮口色彩。'
      },
      pronZh: {
        pinyin: 'yǒng chóng',
        ipa: '/yŋ/ 与 /ʈʂʰʊŋ/',
        mouth: '“蛹”双唇撮圆；“虫”翘舌送气、双唇略圆。',
        tongue: '两字都是后鼻音收尾，舌根接近软腭。',
        commonError: '把“蛹”读成 yǒn，误用前鼻音。'
      }
    },
    {
      id: 'bee-t2-6',
      tier: 2,
      zh: '它用长喙吸花蜜，把花粉带回蜂巢。',
      en: 'It drinks nectar with a long tongue and carries pollen home.',
      pronEn: {
        ipa: '/ɪt drɪŋks ˈnɛktər wɪð ə lɔːŋ tʌŋ ænd ˈkæriz ˈpɑːlən hoʊm/',
        mouth: 'nectar：/ɛ/ 口型中等；tongue：/ʌ/ 口型中等；pollen：/ɑː/ 口腔打开。',
        tongue: '/dr/ 舌尖抵上齿龈后卷；/ŋ/ 舌根抵软腭；/l/ 舌尖抵上齿龈。',
        commonError: '把 pollen 读成 /ˈpoʊlən/，元音误加圆唇。'
      },
      pronZh: {
        pinyin: 'huā mì fěn',
        ipa: '/xwa/ 与 /fən/',
        mouth: '“花”双唇由圆到展；“蜜”嘴角展开；“粉”唇齿擦音起头。',
        tongue: '“花”舌根接近软腭；“粉”前鼻音收尾。',
        commonError: '把“粉”读成 fěng，误用后鼻音。'
      }
    },
    {
      id: 'bee-t3-1',
      tier: 3,
      zh: '蜜蜂的身体分成三部分，每一部分各司其职。',
      en: 'A honeybee body is divided into three parts, each of which does a different job.',
      pronEn: {
        ipa: '/ə ˈhʌnibiː ˈbɑːdi ɪz dɪˈvaɪdɪd ˈɪntuː θriː pɑːrts iːtʃ əv wɪtʃ dʌz ə ˈdɪfrənt dʒɑːb/',
        mouth: 'divided：/aɪ/ 双唇由展到大开；different：/ɪ/ 嘴角略展；job：/ɑː/ 口腔打开。',
        tongue: '/v/ 上齿轻触下唇；/tʃ/ 舌尖抵上齿龈后放开；/dʒ/ 舌尖抵上齿龈后放开。',
        commonError: '把 which 读成 /wɪʃ/，漏掉 /tʃ/。'
      },
      pronZh: {
        pinyin: 'gè sī qí zhí',
        ipa: '/kɤ/ /sɨ/ /tɕʰi/ /ʈʂʅ/',
        mouth: '“各”口型中等；“司”齿间留窄缝；“职”翘舌、口型扁平。',
        tongue: '“司”平舌擦音；“职”舌尖上翘抵硬腭前部。',
        commonError: '把“职”读成 zí，误用平舌。'
      }
    },
    {
      id: 'bee-t3-2',
      tier: 3,
      zh: '胸部是中间那一节，腿和翅膀都长在它上面。',
      en: 'The thorax, which is the middle part, carries the legs and the wings.',
      pronEn: {
        ipa: '/ðə ˈθɔːræks wɪtʃ ɪz ðə ˈmɪdl pɑːrt ˈkæriz ðə lɛɡz ænd ðə wɪŋz/',
        mouth: 'thorax：/ɔː/ 双唇略圆；middle：/ɪ/ 嘴角略展；carries：/æ/ 双唇张大。',
        tongue: '/θ/ 舌尖轻触上齿背；/ks/ 舌后部抬起；/l/ 舌尖抵上齿龈。',
        commonError: '把 thorax 读成 /ˈθɔːrəks/，漏掉 /æ/。'
      },
      pronZh: {
        pinyin: 'xiōng bù jié',
        ipa: '/ɕjʊŋ/ /pu/ /tɕjɛ/',
        mouth: '“胸”双唇略圆；“部”双唇先闭后开；“节”嘴角展开。',
        tongue: '“胸”舌面前部抬向硬腭；“节”舌面前部抬向硬腭。',
        commonError: '把“节”读成 jiě，声调读错（应读第二声）。'
      }
    },
    {
      id: 'bee-t3-3',
      tier: 3,
      zh: '它的复眼由数千个小眼拼成，所以对移动的物体特别敏感。',
      en: 'Its compound eyes are built from thousands of tiny lenses, so it sees motion very well.',
      pronEn: {
        ipa: '/ɪts ˈkɑːmpaʊnd aɪz ɑːr bɪlt frəm ˈθaʊzəndz əv ˈtaɪni ˈlɛnzɪz soʊ ɪt siːz ˈmoʊʃn ˈvɛri wɛl/',
        mouth: 'built：/ɪ/ 嘴角略展；motion：/oʊ/ 双唇渐圆；well：/ɛ/ 口型中等。',
        tongue: '/lt/ 舌尖抵上齿龈；/ʃ/ 舌面前部抬向硬腭；/z/ 舌尖靠近上齿背。',
        commonError: '把 motion 读成 /ˈmoʊʃən/ 时把 /ʃ/ 读成 /s/，听成“mosion”。'
      },
      pronZh: {
        pinyin: 'mǐn gǎn',
        ipa: '/min/ 与 /kan/',
        mouth: '“敏”嘴角展开；“感”口腔打开。',
        tongue: '“敏”前鼻音收尾；“感”舌根接近软腭。',
        commonError: '把“感”读成 gǎng，误用后鼻音。'
      }
    },
    {
      id: 'bee-t3-4',
      tier: 3,
      zh: '工蜂蜇人后，螫针留在皮肤里，它自己也会死。',
      en: 'When a worker bee stings, the stinger stays in the skin and the bee dies.',
      pronEn: {
        ipa: '/wɛn ə ˈwɜːrkər biː stɪŋz ðə ˈstɪŋər steɪz ɪn ðə skɪn ænd ðə biː daɪz/',
        mouth: 'worker：/ɜːr/ 双唇略展；stings：/ɪ/ 嘴角略展；dies：/aɪ/ 双唇由展到大开。',
        tongue: '/ŋ/ 舌根抵软腭；/sk/ 舌尖靠近上齿龈后接舌后部；/z/ 舌尖靠近上齿背。',
        commonError: '把 /ŋz/ 读成 /nz/，stings 听起来像“stins”。'
      },
      pronZh: {
        pinyin: 'zhē rén',
        ipa: '/ʈʂɤ/ 与 /ʐən/',
        mouth: '“蜇”翘舌、口型中等；“人”翘舌、双唇放松。',
        tongue: '两字都是翘舌音；“人”前鼻音收尾。',
        commonError: '把“蜇”读成 zhé，声调读错（应读第一声）。'
      }
    },
    {
      id: 'bee-t3-5',
      tier: 3,
      zh: '蜜蜂先是卵，再变成由工蜂喂养的幼虫，最后化成蛹。',
      en: 'A bee begins as an egg, turns into a larva fed by workers, and finally becomes a pupa.',
      pronEn: {
        ipa: '/ə biː bɪˈɡɪnz æz æn ɛɡ tɜːrnz ˈɪntuː ə ˈlɑːrvə fɛd baɪ ˈwɜːrkərz ænd ˈfaɪnəli bɪˈkʌmz ə ˈpjuːpə/',
        mouth: 'begins：/ɪ/ 嘴角略展；turns：/ɜːr/ 双唇略展；fed：/ɛ/ 口型中等。',
        tongue: '/ɡ/ 舌后部抬起；/r/ 舌尖后缩；/p/ 双唇爆破后舌面抬向硬腭。',
        commonError: '把 larva 读成 /ˈlɑːvə/，漏掉 /r/。'
      },
      pronZh: {
        pinyin: 'wèi yǎng',
        ipa: '/wei/ 与 /jɑŋ/',
        mouth: '“喂”双唇由圆到展；“养”口型由开到合。',
        tongue: '“喂”舌根接近软腭；“养”零声母、后鼻音收尾。',
        commonError: '把“养”读成 yǎn，误用前鼻音。'
      }
    },
    {
      id: 'bee-t3-6',
      tier: 3,
      zh: '它在花间来回飞行时，绒毛沾满花粉，植物就这样被授粉。',
      en: 'As it moves from flower to flower, its hair picks up pollen, so plants are pollinated.',
      pronEn: {
        ipa: '/æz ɪt muːvz frəm ˈflaʊər tuː ˈflaʊər ɪts hɛr pɪks ʌp ˈpɑːlən soʊ plænts ɑːr ˈpɑːləneɪtɪd/',
        mouth: 'moves：/uː/ 双唇收圆；picks：/ɪ/ 嘴角略展；pollinated：/eɪ/ 双唇由展到合。',
        tongue: '/vz/ 上齿轻触下唇后接舌尖；/ks/ 舌后部抬起；/ts/ 舌尖抵上齿龈后放开。',
        commonError: '把 pollinated 的重音放在第一音节，读成“POLlinated”。'
      },
      pronZh: {
        pinyin: 'shòu fěn',
        ipa: '/ʂoʊ/ 与 /fən/',
        mouth: '“授”翘舌、双唇由圆到展；“粉”唇齿擦音起头。',
        tongue: '“授”舌尖上翘抵硬腭前部；“粉”前鼻音收尾。',
        commonError: '把“授粉”读成 sòu fěn，误用平舌。'
      }
    }
  ],
  science: [
    {
      zh: '一只工蜂的复眼大约由五千个小眼组成，每个小眼朝向略有不同，所以它对移动的物体特别敏感。',
      en: 'The compound eye of a worker bee is made of about 5000 tiny lenses.'
    },
    {
      zh: '侦察蜂回到蜂巢后会跳摇摆舞：舞蹈的摆动方向表示花源相对太阳的方位，摆动持续的时间表示距离。',
      en: 'A scout bee returns to the hive and dances in a figure eight: the angle of the dance shows the direction of the flowers, and the length of the dance shows the distance.'
    },
    {
      zh: '蜂蜡由年轻工蜂腹部的腺体分泌，工蜂用它筑成六角形巢房；一个蜂群里只有一只蜂王，其余是成千上万只工蜂和几百只雄蜂。',
      en: 'Beeswax is secreted by glands on the abdomen of young workers, which use it to build the comb; a colony has one queen, thousands of workers and a few hundred drones.'
    },
    {
      zh: '工蜂用一根长长的喙吸食花蜜，花蜜在蜜胃里和酶混合，回到蜂巢后被酿成蜂蜜。',
      en: 'A worker drinks nectar through a long proboscis, mixes it with enzymes in its honey stomach, and turns it into honey back in the hive.'
    },
    {
      zh: '我们吃到的食物里，大约有三分之一要靠昆虫授粉；蜜蜂在花间来回飞行时把花粉带到另一朵花上，完成了这项工作。',
      en: 'About one third of the food we eat depends on insect pollination, and honeybees do most of that work as they carry pollen from flower to flower.'
    }
  ],
  variants: [
    '换一个同类物：描述一只蝴蝶，它同样是完全变态昆虫，但翅膀和口器完全不同。',
    '换一种顺序：先讲一生，从卵讲到成虫，再回到成虫的外部形态。',
    '给一个比喻：把蜜蜂比作什么？为什么像？'
  ],
  cardIds: [
    'c-partwhole',
    'c-sensory',
    'c-sequence',
    'c-quantity',
    'c-space',
    'c-time',
    'c-cause',
    'c-metaphor'
  ],
  references: {
    1: {
      zh: '这是一只蜜蜂。它的身体分成三部分：头、胸和腹。它有六条腿，还有四片翅膀。它起初是一个卵，后来才长成现在的样子。它在花丛里寻找花朵。',
      en: 'This is a honeybee. Its body has three parts: the head, the thorax and the abdomen. It has six legs and four wings. It is an egg first, and then it grows into a bee. It looks for flowers.'
    },
    2: {
      zh: '这是一只蜜蜂。它的身体分成头、胸、腹三部分，头上有一对触角和一对大复眼，胸部连着六条腿和两对翅膀。它浑身是绒毛，尾部有一根螫针。它先是卵，再变成幼虫和蛹，最后羽化成成虫。它用长长的喙吸花蜜，把花粉带回蜂巢。',
      en: 'This is a honeybee. Its body has a head, a thorax and an abdomen. Two antennae and two big compound eyes sit on the head, and the thorax carries six legs and two pairs of wings. Its body is covered with hair, and it has a stinger. It starts as an egg, then becomes a larva and a pupa. It drinks nectar with a long tongue and carries pollen home.'
    },
    3: {
      zh: '一只蜜蜂的身体分成头、胸、腹三部分，每一部分各司其职：胸部长着六条腿和两对翅膀，是运动中心；腹部末端藏着一根螫针，工蜂蜇人后螫针留在皮肤里，自己也会死去。它的复眼由数千个小眼拼成，对移动的物体极其敏感。蜜蜂是完全变态昆虫：先是卵，孵化成幼虫，由工蜂喂养，然后化成蛹，最后羽化成成虫。它在花间来回飞行时，身上的绒毛沾满花粉，顺便替植物完成了授粉。',
      en: 'A honeybee body is divided into three parts, each of which does a different job. The thorax carries the legs and the wings, while a stinger hides at the tip of the abdomen; when a worker stings, the stinger stays in the skin and the bee dies. Its compound eyes are built from thousands of tiny lenses, so it sees motion very well. A bee begins as an egg, turns into a larva fed by workers, and finally becomes a pupa. As it moves from flower to flower, its hair picks up pollen, so plants are pollinated.'
    }
  }
};
