import type { Item } from '../../types';

export const jeans: Item = {
  id: 'jeans',
  themeId: 'fashion',
  level: 1,
  titleZh: '牛仔裤',
  titleEn: 'Jeans',
  imageNote: '占位图：一条平铺的靛蓝牛仔裤，从上到下标出腰头、皮带袢、门襟、前袋、裤腿、裤脚和铆钉',
  parts: [
    {
      labelZh: '腰头',
      labelEn: 'waistband',
      noteZh: '裤子最上面的一圈，围在腰上，用来穿皮带。',
      noteEn: 'The band at the top that sits on your waist and holds a belt.'
    },
    {
      labelZh: '皮带袢',
      labelEn: 'belt loop',
      noteZh: '腰头上缝的小布环，把皮带固定住。',
      noteEn: 'A small strip of fabric on the waistband that keeps the belt in place.'
    },
    {
      labelZh: '门襟',
      labelEn: 'fly',
      noteZh: '前面中间可以开合的部分，用纽扣或拉链扣上。',
      noteEn: 'The opening at the front that closes with a button or a zipper.'
    },
    {
      labelZh: '前袋',
      labelEn: 'front pocket',
      noteZh: '大腿前侧的开口袋子，手可以插进去。',
      noteEn: 'An opening on the front of the thigh where you put your hands.'
    },
    {
      labelZh: '裤腿',
      labelEn: 'leg',
      noteZh: '从胯部到脚踝的两条长筒，包住整条腿。',
      noteEn: 'One of the two long tubes that cover your legs from hip to ankle.'
    },
    {
      labelZh: '裤脚',
      labelEn: 'hem',
      noteZh: '裤腿最下端折回来缝好的一圈。',
      noteEn: 'The folded and stitched edge at the bottom of each leg.'
    }
  ],
  process: [
    '纺纱：把棉纤维纺成粗细均匀的纱线',
    '染色：纱线反复浸入靛蓝染缸，接触空气后变成深蓝',
    '织布：在织机上把纱线织成斜纹丹宁布',
    '裁剪与缝制：按纸样裁出布片，再用缝线和铜铆钉拼合',
    '水洗打磨：用浮石和酶洗去浮色，做出磨白的做旧效果'
  ],
  chunks: [
    {
      id: 'jeans-t1-1',
      tier: 1,
      zh: '这是一条牛仔裤。',
      en: 'These are jeans.',
      pronEn: {
        ipa: '/ðiːz ɑːr dʒiːnz/',
        mouth: 'these：嘴角略展，/iː/ 拖长；jeans：/dʒ/ 双唇略前突，/iː/ 嘴角向两侧展。',
        tongue: '/ð/ 舌尖轻触上齿背；/dʒ/ 舌尖抵上齿龈后放开；/z/ 舌尖接近上齿背。',
        commonError: '把 /dʒ/ 读成 /tʃ/，或漏掉词尾 /z/，听起来像单数的“jean”。'
      },
      pronZh: {
        pinyin: 'niú zǎi kù',
        ipa: '/njoʊ/ /tsai/ 与 /kʰu/',
        mouth: '“牛”双唇由圆到展；“仔”平舌送气；“裤”送气、双唇撮圆。',
        tongue: '“牛”舌面由后向前滑动；“仔”舌尖接近上齿背；“裤”舌根抬起后送气。',
        commonError: '把“仔”读成 zǐ；“牛仔裤”的“仔”读 zǎi。'
      }
    },
    {
      id: 'jeans-t1-2',
      tier: 1,
      zh: '它是蓝色的。',
      en: 'They are blue.',
      pronEn: {
        ipa: '/ðeɪ ɑːr bluː/',
        mouth: 'they：/eɪ/ 双唇由展到略收；blue：双唇撮圆并一直保持到 /uː/。',
        tongue: '/ð/ 舌尖轻触上齿背；/bl/ 舌尖抵上齿龈；/uː/ 舌后部抬高。',
        commonError: '把 /bl/ 读成 /bəl/，多加出一个元音。'
      },
      pronZh: {
        pinyin: 'lán sè',
        ipa: '/lan/ 与 /sɤ/',
        mouth: '“蓝”口型中等张开；“色”平舌擦音，口型扁平。',
        tongue: '“蓝”舌尖抵上齿龈收前鼻音；“色”舌尖接近上齿背。',
        commonError: '把“蓝”读成 nán，混淆 n 与 l。'
      }
    },
    {
      id: 'jeans-t1-3',
      tier: 1,
      zh: '它有一圈腰头。',
      en: 'They have a waistband.',
      pronEn: {
        ipa: '/ðeɪ hæv ə ˈweɪstbænd/',
        mouth: 'have：/æ/ 双唇张大；waistband：/eɪ/ 双唇由展到收，/æ/ 再张大。',
        tongue: '/h/ 气流从声门擦出；/w/ 双唇收圆、舌后部抬高；/st/ 舌尖抵上齿龈；/nd/ 舌尖再抵上齿龈。',
        commonError: '把 waistband 拆成两个词各读一个重音，或把 /eɪ/ 读成 /e/。'
      },
      pronZh: {
        pinyin: 'yāo tóu',
        ipa: '/jau/ 与 /tʰoʊ/',
        mouth: '“腰”口型由开到合；“头”送气，双唇由圆到展。',
        tongue: '“腰”是零声母，舌面由低向高滑动；“头”舌尖抵上齿龈后弹开。',
        commonError: '把“头”读成 dóu，不送气。'
      }
    },
    {
      id: 'jeans-t1-4',
      tier: 1,
      zh: '它有纽扣和口袋。',
      en: 'They have a button and pockets.',
      pronEn: {
        ipa: '/ðeɪ hæv ə ˈbʌtn ænd ˈpɑːkɪts/',
        mouth: 'button：/ʌ/ 口型中等；pockets：/ɑː/ 口腔打开，/ɪ/ 嘴角略展。',
        tongue: '/b/ 双唇爆破；/tn/ 舌尖抵上齿龈后转鼻音；/k/ 舌后部抬起；/ts/ 舌尖接近上齿背。',
        commonError: '把 pockets 读成 /ˈpɑːkɪt/，漏掉词尾 /s/。'
      },
      pronZh: {
        pinyin: 'niǔ kòu',
        ipa: '/njoʊ/ 与 /kʰoʊ/',
        mouth: '“纽”双唇由圆到展；“扣”送气，口型由圆到展。',
        tongue: '两字都是前鼻音收尾，舌尖抵上齿龈。',
        commonError: '把“纽”读成 liǔ，混淆 n 与 l。'
      }
    },
    {
      id: 'jeans-t1-5',
      tier: 1,
      zh: '它有两条长裤腿。',
      en: 'They have two long legs.',
      pronEn: {
        ipa: '/ðeɪ hæv tuː lɔːŋ lɛɡz/',
        mouth: 'two：双唇撮圆；long：/ɔː/ 双唇略收圆；legs：/ɛ/ 嘴角略展。',
        tongue: '/t/ 舌尖抵上齿龈；/ɔː/ 舌后部低平；/ŋ/ 舌根抵软腭；/ɡz/ 舌后部抬起后舌尖接近上齿背。',
        commonError: '把 long 读成 /lɒŋ/，或漏掉 legs 词尾的 /z/。'
      },
      pronZh: {
        pinyin: 'kù tuǐ',
        ipa: '/kʰu/ 与 /tʰwei/',
        mouth: '“裤”双唇撮圆；“腿”送气，双唇由圆到展。',
        tongue: '“裤”舌根抬起；“腿”舌尖抵上齿龈后弹开，舌面由后向前滑动。',
        commonError: '把“裤”读成 gù，不送气。'
      }
    },
    {
      id: 'jeans-t1-6',
      tier: 1,
      zh: '它是棉布做的。',
      en: 'They are made of cotton.',
      pronEn: {
        ipa: '/ðeɪ ɑːr meɪd əv ˈkɑːtn/',
        mouth: 'made：/eɪ/ 双唇由展到收；cotton：/ɑː/ 口腔打开，/tn/ 双唇放松。',
        tongue: '/m/ 双唇闭合；/d/ 舌尖抵上齿龈；/k/ 舌后部抬起；/tn/ 舌尖抵上齿龈。',
        commonError: '把 cotton 读成 /ˈkɑːtən/，多出一个元音。'
      },
      pronZh: {
        pinyin: 'mián bù',
        ipa: '/mjɛn/ 与 /pu/',
        mouth: '“棉”嘴角展开；“布”双唇先闭后开。',
        tongue: '“棉”舌面前部抬向硬腭，前鼻音收尾；“布”双唇爆破。',
        commonError: '把“棉”读成 mín，前鼻音收尾不到位。'
      }
    },
    {
      id: 'jeans-t2-1',
      tier: 2,
      zh: '这是一条用蓝色棉质丹宁布做的牛仔裤。',
      en: 'These are jeans, made of blue cotton denim.',
      pronEn: {
        ipa: '/ðiːz ɑːr dʒiːnz meɪd əv bluː ˈkɑːtn ˈdɛnɪm/',
        mouth: 'blue：/uː/ 双唇撮圆；denim：/ɛ/ 嘴角略展，/ɪ/ 口型收小。',
        tongue: '/dʒ/ 舌尖抵上齿龈后放开；/m/ 双唇闭合；/n/ 舌尖抵上齿龈。',
        commonError: '把 denim 读成 /ˈdiːnɪm/，第一个元音拖长。'
      },
      pronZh: {
        pinyin: 'dān níng',
        ipa: '/tan/ 与 /niŋ/',
        mouth: '“丹”口型中等；“宁”嘴角展开。',
        tongue: '“丹”舌尖抵上齿龈（前鼻音）；“宁”舌根抵软腭（后鼻音）。',
        commonError: '把“丹宁”读成 dān nín，前后鼻音不分。'
      }
    },
    {
      id: 'jeans-t2-2',
      tier: 2,
      zh: '腰头围在胯上，上面有五个皮带袢。',
      en: 'The waistband sits on your hips and has five belt loops.',
      pronEn: {
        ipa: '/ðə ˈweɪstbænd sɪts ɑːn jʊr hɪps ænd hæz faɪv bɛlt luːps/',
        mouth: 'sits：/ɪ/ 嘴角略展；hips：/ɪ/ 后双唇闭合；loops：/uː/ 双唇撮圆。',
        tongue: '/s/ 舌尖接近上齿背；/ts/ 舌尖先抵上齿龈；/ps/ 双唇闭合后舌尖送气。',
        commonError: '把 loops 读成 /luːp/，漏掉词尾 /s/。'
      },
      pronZh: {
        pinyin: 'pí dài pàn',
        ipa: '/pʰi/ /tai/ 与 /pʰan/',
        mouth: '“皮”送气、嘴角展开；“带”口型由开到合；“袢”送气、口型中等。',
        tongue: '“带”舌面由低向高滑动；“袢”舌尖抵上齿龈收前鼻音。',
        commonError: '把“袢”读成 bàn，不送气。'
      }
    },
    {
      id: 'jeans-t2-3',
      tier: 2,
      zh: '前面用一颗金属纽扣和一条拉链开合。',
      en: 'A metal button and a zipper close the front.',
      pronEn: {
        ipa: '/ə ˈmɛtl ˈbʌtn ænd ə ˈzɪpər kloʊz ðə frʌnt/',
        mouth: 'metal：/ɛ/ 嘴角略展；zipper：/ɪ/ 口型小；close：/oʊ/ 双唇由圆到展。',
        tongue: '/z/ 舌尖接近上齿背；/p/ 双唇爆破；/kl/ 舌后部抬起后舌尖抵上齿龈；/fr/ 唇齿擦音后舌尖后缩。',
        commonError: '把 close 读成 /kloʊs/，这里是动词，应读 /kloʊz/。'
      },
      pronZh: {
        pinyin: 'mén jīn',
        ipa: '/mən/ 与 /tɕin/',
        mouth: '“门”双唇先闭后开；“襟”嘴角展开。',
        tongue: '“门”舌尖抵上齿龈；“襟”舌面前部抬向硬腭。',
        commonError: '把“门”读成 méng，误用后鼻音。'
      }
    },
    {
      id: 'jeans-t2-4',
      tier: 2,
      zh: '前袋和后袋的边角都用铜铆钉加固。',
      en: 'Copper rivets hold the front and back pockets in place.',
      pronEn: {
        ipa: '/ˈkɑːpər ˈrɪvɪts hoʊld ðə frʌnt ænd bæk ˈpɑːkɪts ɪn pleɪs/',
        mouth: 'copper：/ɑː/ 口腔打开、双唇放松；rivets：/ɪ/ 嘴角略展；place：/eɪ/ 双唇由展到收。',
        tongue: '/k/ 舌后部抬起；/r/ 舌尖后缩、舌两侧上抬；/v/ 上齿轻触下唇；/ts/ 舌尖抵上齿龈。',
        commonError: '把 rivets 读成 /ˈraɪvɪts/，把 /ɪ/ 读成 /aɪ/。'
      },
      pronZh: {
        pinyin: 'mǎo dīng',
        ipa: '/mau/ 与 /tiŋ/',
        mouth: '“铆”口型由开到合；“钉”嘴角展开。',
        tongue: '“铆”双唇鼻音起头；“钉”舌根抵软腭收后鼻音。',
        commonError: '把“铆钉”读成 mǎo dīn，后鼻音收尾不到位。'
      }
    },
    {
      id: 'jeans-t2-5',
      tier: 2,
      zh: '两条裤腿是直筒的，裤脚用缝线锁好。',
      en: 'The two legs are straight, and the hems are stitched.',
      pronEn: {
        ipa: '/ðə tuː lɛɡz ɑːr streɪt ænd ðə hɛmz ɑːr stɪtʃt/',
        mouth: 'straight：/eɪ/ 双唇由展到收；hems：/ɛ/ 口型中等；stitched：/ɪ/ 嘴角略展，/tʃ/ 双唇略前突。',
        tongue: '/str/ 舌尖靠近上齿龈后卷；/tʃ/ 舌尖抵上齿龈后放开；/mz/ 双唇闭合后舌尖接近上齿背。',
        commonError: '把 stitched 读成 /stɪtʃ/，漏掉词尾 /t/。'
      },
      pronZh: {
        pinyin: 'féng xiàn',
        ipa: '/fəŋ/ 与 /ɕjɛn/',
        mouth: '“缝”唇齿擦音起头，口型中等；“线”嘴角展开。',
        tongue: '“缝”舌根抵软腭（后鼻音）；“线”舌面前部抬向硬腭，前鼻音收尾。',
        commonError: '把“缝线”的“缝”读成 fèng（缝隙的缝），这里读 féng。'
      }
    },
    {
      id: 'jeans-t2-6',
      tier: 2,
      zh: '棉花先纺成纱，再染色、织布、裁剪、缝制，最后水洗。',
      en: 'The cotton is spun, dyed, woven, cut, sewn and washed.',
      pronEn: {
        ipa: '/ðə ˈkɑːtn ɪz spʌn daɪd ˈwoʊvən kʌt soʊn ænd wɑːʃt/',
        mouth: 'spun：/ʌ/ 口型中等；dyed：/aɪ/ 双唇由展到大开；sewn：/oʊ/ 双唇由圆到展；washed：/ɑː/ 口腔打开。',
        tongue: '/sp/ 双唇爆破；/d/ 舌尖抵上齿龈；/w/ 舌后部抬高；/ʃ/ 舌面前部抬向硬腭。',
        commonError: '把 sewn 读成 /suːn/，或把 washed 读成 /wɑːʃ/，漏掉 /t/。'
      },
      pronZh: {
        pinyin: 'fǎng shā',
        ipa: '/fɑŋ/ 与 /ʂa/',
        mouth: '“纺”唇齿擦音起头；“纱”翘舌擦音，口型中等。',
        tongue: '“纺”舌根抵软腭；“纱”舌尖上翘抵硬腭前部。',
        commonError: '把“纱”读成 sā，误用平舌。'
      }
    },
    {
      id: 'jeans-t3-1',
      tier: 3,
      zh: '它由染成靛蓝的棉线织成，所以磨损最多的地方会褪色。',
      en: 'Woven from cotton threads that are dyed indigo before weaving, the fabric fades where it is worn most.',
      pronEn: {
        ipa: '/ˈwoʊvən frəm ˈkɑːtn θrɛdz ðæt ɑːr daɪd ˈɪndɪɡoʊ bɪˈfɔːr ˈwiːvɪŋ ðə ˈfæbrɪk feɪdz wɛr ɪt ɪz wɔːrn moʊst/',
        mouth: 'indigo：/ɪ/ 口型小，/oʊ/ 双唇由圆到展；fades：/eɪ/ 双唇由展到收；most：/oʊ/ 双唇收圆。',
        tongue: '/θ/ 舌尖轻触上齿背；/ð/ 同位置带声；/z/ 舌尖接近上齿背；/v/ 上齿轻触下唇。',
        commonError: '把 indigo 读成 /ˈɪndaɪɡoʊ/，把 /ɪ/ 读成 /aɪ/。'
      },
      pronZh: {
        pinyin: 'diàn lán',
        ipa: '/tjɛn/ 与 /lan/',
        mouth: '“靛”嘴角展开；“蓝”口型中等张开。',
        tongue: '“靛”舌面前部抬向硬腭，前鼻音收尾；“蓝”舌尖抵上齿龈。',
        commonError: '把“靛”读成 dìng，误用后鼻音。'
      }
    },
    {
      id: 'jeans-t3-2',
      tier: 3,
      zh: '腰头用五个皮带袢加固，把皮带系在胯上。',
      en: 'The waistband, which is reinforced with five belt loops, holds a belt around your hips.',
      pronEn: {
        ipa: '/ðə ˈweɪstbænd wɪtʃ ɪz ˌriːɪnˈfɔːrst wɪð faɪv bɛlt luːps hoʊldz ə bɛlt əˈraʊnd jʊr hɪps/',
        mouth: 'reinforced：/iː/ 嘴角展开，/ɔːr/ 双唇略收圆；loops：/uː/ 双唇撮圆。',
        tongue: '/tʃ/ 舌尖抵上齿龈后放开；/r/ 舌尖后缩；/ldz/ 舌尖抵上齿龈后接近上齿背。',
        commonError: '把 reinforced 的重音放在第一音节，读成“REinforced”。'
      },
      pronZh: {
        pinyin: 'jiā gù',
        ipa: '/tɕja/ 与 /ku/',
        mouth: '“加”嘴角展开；“固”双唇撮圆。',
        tongue: '“加”舌面前部抬向硬腭；“固”舌根抬起。',
        commonError: '把“固”读成 kù，误送气。'
      }
    },
    {
      id: 'jeans-t3-3',
      tier: 3,
      zh: '门襟用拉链拉开，再用一颗黄铜纽扣扣上。',
      en: 'The fly opens with a zipper and closes with a button that is made of brass.',
      pronEn: {
        ipa: '/ðə flaɪ ˈoʊpənz wɪð ə ˈzɪpər ænd ˈkloʊzɪz wɪð ə ˈbʌtn ðæt ɪz meɪd əv bræs/',
        mouth: 'fly：/aɪ/ 双唇由展到大开；opens：/oʊ/ 双唇由圆到展；brass：/æ/ 双唇张大。',
        tongue: '/fl/ 唇齿擦音后舌尖抵上齿龈；/z/ 舌尖接近上齿背；/p/ 双唇爆破；/br/ 双唇爆破后舌尖卷起。',
        commonError: '把 closes 读成 /ˈkloʊsɪz/，这里是动词，应读 /ˈkloʊzɪz/。'
      },
      pronZh: {
        pinyin: 'lā liàn',
        ipa: '/la/ 与 /ljɛn/',
        mouth: '“拉”口型中等张开；“链”嘴角展开。',
        tongue: '“拉”舌尖抵上齿龈；“链”舌面前部抬向硬腭，前鼻音收尾。',
        commonError: '把“链”读成 niàn，混淆 n 与 l。'
      }
    },
    {
      id: 'jeans-t3-4',
      tier: 3,
      zh: '口袋边角的铜铆钉是后来加上去的，用来加固缝线，防止撕裂。',
      en: 'Copper rivets, which were added to reinforce the pockets, keep the seams from tearing.',
      pronEn: {
        ipa: '/ˈkɑːpər ˈrɪvɪts wɪtʃ wɜːr ˈædɪd tə ˌriːɪnˈfɔːrs ðə ˈpɑːkɪts kiːp ðə siːmz frəm ˈtɛrɪŋ/',
        mouth: 'added：/æ/ 双唇张大；seams：/iː/ 嘴角向两侧展；tearing：/ɛ/ 口型中等。',
        tongue: '/d/ 舌尖抵上齿龈；/s/ 舌尖接近上齿背；/m/ 双唇闭合；/t/ 舌尖抵上齿龈。',
        commonError: '把 seams 读成 /siːms/，漏掉 /z/。'
      },
      pronZh: {
        pinyin: 'sī liè',
        ipa: '/sɨ/ 与 /liɛ/',
        mouth: '“撕”平舌擦音，口型扁平；“裂”嘴角展开。',
        tongue: '“撕”舌尖接近上齿背；“裂”舌面前部抬向硬腭。',
        commonError: '把“撕”读成 shī，误用翘舌。'
      }
    },
    {
      id: 'jeans-t3-5',
      tier: 3,
      zh: '裤腿从胯部直垂到裤脚，看起来像两根蓝色的柱子。',
      en: 'The legs fall straight from hip to hem, which makes them look like two blue columns.',
      pronEn: {
        ipa: '/ðə lɛɡz fɔːl streɪt frəm hɪp tə hɛm wɪtʃ meɪks ðɛm lʊk laɪk tuː bluː ˈkɑːləmz/',
        mouth: 'fall：/ɔː/ 双唇略收圆；hem：/ɛ/ 口型中等；columns：/ɑː/ 口腔打开，/ə/ 放松。',
        tongue: '/f/ 上齿轻触下唇；/l/ 舌尖抵上齿龈；/k/ 舌后部抬起；/mz/ 双唇闭合后舌尖接近上齿背。',
        commonError: '把 columns 读成 /ˈkɑːljuːmnz/，多出一个 /j/。'
      },
      pronZh: {
        pinyin: 'zhù zi',
        ipa: '/ʈʂu/ 与 /tsɨ/',
        mouth: '“柱”翘舌、双唇略圆；“子”平舌、口型扁平。',
        tongue: '“柱”舌尖上翘抵硬腭前部；“子”舌尖接近上齿背。',
        commonError: '把“柱子”读成 zù zi，误用平舌。'
      }
    },
    {
      id: 'jeans-t3-6',
      tier: 3,
      zh: '棉花先纺成纱、染成靛蓝、织成丹宁布，再裁剪、缝制，最后水洗打磨。',
      en: 'The cotton is spun, dyed indigo, woven into denim, cut, sewn and finally stone-washed.',
      pronEn: {
        ipa: '/ðə ˈkɑːtn ɪz spʌn daɪd ˈɪndɪɡoʊ ˈwoʊvən ˈɪntə ˈdɛnɪm kʌt soʊn ænd ˈfaɪnəli ˈstoʊn wɑːʃt/',
        mouth: 'indigo：/ɪ/ 口型小；denim：/ɛ/ 嘴角略展；stone：/oʊ/ 双唇由圆到展；washed：/ɑː/ 口腔打开。',
        tongue: '/n/ 舌尖抵上齿龈；/v/ 上齿轻触下唇；/ʃ/ 舌面前部抬向硬腭；/t/ 舌尖抵上齿龈。',
        commonError: '把 denim 读成 /ˈdiːnɪm/，或把 stone-washed 读成两个重音。'
      },
      pronZh: {
        pinyin: 'shuǐ xǐ',
        ipa: '/ʂwei/ 与 /ɕi/',
        mouth: '“水”翘舌、双唇由圆到展；“洗”嘴角展开。',
        tongue: '“水”舌尖上翘抵硬腭前部；“洗”舌面前部抬向硬腭。',
        commonError: '把“水洗”读成 suǐ xǐ，误用平舌。'
      }
    }
  ],
  science: [
    {
      zh: '丹宁布（denim）这个名字来自法国城市尼姆（Nîmes），原指当地的一种斜纹布，斜纹让布料更耐穿。',
      en: 'The word denim comes from the French city of Nimes, which gave its name to a twill fabric with diagonal lines.'
    },
    {
      zh: '靛蓝是一种还原染料，纱线反复浸入染缸、接触空气后才变成蓝色，所以颜色只附在纱线表面，洗得越多褪得越明显。',
      en: 'Indigo is a dye that turns blue only when the yarn meets the air, so the color stays on the surface of the thread and fades with washing.'
    },
    {
      zh: '1873 年，雅各布·戴维斯和利维·斯特劳斯为牛仔裤的口袋加固申请了铜铆钉专利，最初是给淘金工人穿的。',
      en: 'In 1873, Jacob Davis and Levi Strauss patented copper rivets that reinforced the pockets of trousers worn by gold miners.'
    },
    {
      zh: '水洗打磨会用浮石和酶洗掉纱线表面的染料，让膝盖和大腿处出现磨白，这就是做旧牛仔裤的原理。',
      en: 'Stone washing uses pumice and enzymes to strip dye from the surface of the yarn, which creates the worn, faded look.'
    },
    {
      zh: '牛仔裤最初是 19 世纪淘金工人的工作裤，20 世纪中叶起成为青年文化的符号，从西部片到摇滚乐都有人穿。',
      en: 'Jeans began as work trousers for gold miners in the 1800s, then became a symbol of youth culture in the mid 1900s.'
    }
  ],
  variants: [
    '换一个同类物：描述一条运动裤，它同样是日常穿的裤子，但面料和细节完全不同。',
    '换一种顺序：先说制作过程（纺纱、染色、织布、裁剪、缝制、水洗打磨），再从上到下说部位。',
    '给一个比喻：把牛仔裤比作什么？为什么像？（比如第二层皮肤、一张被洗旧的地图）'
  ],
  cardIds: [
    'c-metaphor',
    'c-sensory',
    'c-sequence',
    'c-quantity',
    'c-partwhole',
    'c-space',
    'c-time',
    'c-cause'
  ],
  references: {
    1: {
      zh: '这是一条牛仔裤。它是蓝色的。上面有一圈腰头，前面有一颗纽扣和几个口袋。下面是两条长长的裤腿。它是用棉布做的，所以又软又结实，可以穿很多年。',
      en: 'These are jeans. They are blue. They have a waistband at the top, and they have a button and pockets. They have two long legs. They are made of cotton, so they are soft and strong. They are worn every day.'
    },
    2: {
      zh: '这是一条用蓝色棉质丹宁布做的牛仔裤。腰头围在胯上，上面有五个皮带袢，用来穿皮带。前面用一颗金属纽扣和一条拉链开合。前袋和后袋的边角都用铜铆钉加固。两条裤腿是直筒的，裤脚用缝线锁好。棉纱先纺出来，再染色，然后织布、裁剪、缝制，最后水洗打磨，所以越洗越软。',
      en: 'These are jeans, made of blue cotton denim. The waistband sits on your hips and has five belt loops. A metal button and a zipper close the front. Copper rivets hold the front and back pockets in place. The two legs are straight, and the hems are stitched. The cotton is spun, dyed, woven, cut, sewn and washed, so they get softer every time you wash them.'
    },
    3: {
      zh: '这是一条牛仔裤。它用棉线织成，棉线在织布之前先染成靛蓝，所以布料在磨损最多的地方会褪色。腰头用五个皮带袢加固，把皮带系在胯上。门襟用拉链拉开，再用一颗黄铜纽扣扣上。口袋的边角钉了铜铆钉，铆钉是后来才加上去的，用来加固缝线，防止撕裂。裤腿从胯部直直垂到裤脚，看起来像两根蓝色的柱子。棉花先纺成纱，染成靛蓝，织成丹宁布，再裁剪、缝制，最后水洗打磨，所以一条好牛仔裤能穿很多年。',
      en: 'These are a pair of jeans. Woven from cotton threads that are dyed indigo before weaving, the fabric fades where it is worn most. The waistband, which is reinforced with five belt loops, holds a belt around your hips. The fly opens with a zipper and closes with a button that is made of brass. Copper rivets, which were added to reinforce the pockets, keep the seams from tearing. The legs fall straight from hip to hem, which makes them look like two blue columns. The cotton is spun, dyed indigo, woven into denim, cut, sewn and finally stone-washed. That is why a good pair can last for years.'
    }
  }
};
