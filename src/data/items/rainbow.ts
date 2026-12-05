import type { Item } from '../../types';

export const rainbow: Item = {
  id: 'rainbow',
  themeId: 'phenomenon',
  level: 2,
  titleZh: '彩虹',
  titleEn: 'Rainbow',
  imageNote: '占位图：雨后天空中的一道彩虹，标出外圈红色、内圈紫色，以及背对太阳站着的观察者',
  parts: [
    {
      labelZh: '阳光',
      labelEn: 'sunlight',
      noteZh: '彩虹的光源，来自观察者背后的太阳。',
      noteEn: 'The light source of a rainbow; it comes from the sun behind you.'
    },
    {
      labelZh: '水滴',
      labelEn: 'water droplet',
      noteZh: '悬在空中的小水珠，阳光在里面弯折、反射。',
      noteEn: 'A tiny drop hanging in the air; sunlight is bent and reflected inside it.'
    },
    {
      labelZh: '弧线',
      labelEn: 'arc',
      noteZh: '彩虹的整体形状是一个大圆弧。',
      noteEn: 'The overall shape of a rainbow is one big curve.'
    },
    {
      labelZh: '色带',
      labelEn: 'color band',
      noteZh: '由红到紫依次排开的七条颜色带。',
      noteEn: 'Seven bands of color, running from red to violet.'
    },
    {
      labelZh: '红色外圈',
      labelEn: 'red outer edge',
      noteZh: '最外面一圈是红色，最里面一圈是紫色。',
      noteEn: 'Red is on the outer edge, and violet is on the inner edge.'
    },
    {
      labelZh: '观察者',
      labelEn: 'observer',
      noteZh: '看彩虹的人必须背对太阳，彩虹才会出现在他面前。',
      noteEn: 'The person who looks at it must stand with their back to the sun.'
    }
  ],
  process: [
    '入射：阳光射进空中的水滴',
    '折射：光在水滴表面弯折，同时散成不同颜色',
    '反射：光在水滴内壁反射一次',
    '出射：光再次折射，离开水滴射向眼睛',
    '成弧：不同颜色偏折角度不同，叠成一道弧形色带'
  ],
  chunks: [
    {
      id: 'rainbow-t1-1',
      tier: 1,
      zh: '这是彩虹。',
      en: 'This is a rainbow.',
      pronEn: {
        ipa: '/ðɪs ɪz ə ˈreɪnboʊ/',
        mouth: 'this：双唇放松；rainbow：双唇先展后收圆，尾音 /boʊ/ 双唇渐圆。',
        tongue: '/ð/ 舌尖轻触上齿背；/eɪ/ 舌前部由中向高滑动；/n/ 舌尖抵上齿龈；/b/ 双唇爆破。',
        commonError: '把 rainbow 读成 /ˈreɪnbəʊ/，尾音不够圆。'
      },
      pronZh: {
        pinyin: 'cǎi hóng',
        ipa: '/tsʰai/ 与 /xʊŋ/',
        mouth: '“彩”送气、嘴角展开；“虹”双唇略收圆。',
        tongue: '“彩”是平舌送气音，舌尖接近上齿背；“虹”舌根接近软腭（后鼻音）。',
        commonError: '把“彩”读成 chǎi，误用翘舌。'
      }
    },
    {
      id: 'rainbow-t1-2',
      tier: 1,
      zh: '它是一道弧线。',
      en: 'It is an arc.',
      pronEn: {
        ipa: '/ɪt ɪz ən ɑːrk/',
        mouth: 'arc：口腔打开、双唇不圆；is：/ɪ/ 嘴角略展。',
        tongue: '/ɑː/ 舌后部低平；/rk/ 舌尖抵上齿龈后卷；/z/ 舌尖接近上齿背。',
        commonError: '把 arc 读成 /ɑːk/，漏掉卷舌 /r/。'
      },
      pronZh: {
        pinyin: 'hú xiàn',
        ipa: '/xu/ 与 /ɕiɛn/',
        mouth: '“弧”双唇撮圆；“线”嘴角展开。',
        tongue: '“弧”舌根接近软腭，气流摩擦而出；“线”舌面前部抬向硬腭，前鼻音收尾。',
        commonError: '把“弧”读成 hù，声调错误。'
      }
    },
    {
      id: 'rainbow-t1-3',
      tier: 1,
      zh: '它有七种颜色。',
      en: 'It has seven colors.',
      pronEn: {
        ipa: '/ɪt hæz ˈsɛvn ˈkʌlərz/',
        mouth: 'seven：双唇放松；colors：/ʌ/ 口型中等，尾音 /rz/ 略收圆。',
        tongue: '/s/ 舌尖接近上齿背；/ɛ/ 舌位中前；/v/ 上齿轻触下唇；/l/ 舌尖抵上齿龈。',
        commonError: '把 colors 读成 /ˈkʌləs/，漏掉词尾 /z/。'
      },
      pronZh: {
        pinyin: 'yán sè',
        ipa: '/iɛn/ 与 /sɤ/',
        mouth: '“颜”嘴角展开；“色”口腔中等张开。',
        tongue: '“颜”舌面前部抬向硬腭，舌尖抵上齿龈（前鼻音）；“色”是平舌擦音。',
        commonError: '把“色”读成 shè，误用翘舌。'
      }
    },
    {
      id: 'rainbow-t1-4',
      tier: 1,
      zh: '红色在外，紫色在内。',
      en: 'Red is outside, violet inside.',
      pronEn: {
        ipa: '/rɛd ɪz ˌaʊtˈsaɪd ˈvaɪələt ɪnˈsaɪd/',
        mouth: 'outside：双唇由展到大开；violet：/aɪ/ 双唇由展到大开，尾音 /lət/ 放松。',
        tongue: '/r/ 舌尖后缩、舌两侧上抬；/aʊ/ 由低滑向后高；/v/ 上齿轻触下唇。',
        commonError: '把 violet 读成 /ˈvaɪlət/，吞掉中间音节。'
      },
      pronZh: {
        pinyin: 'hóng sè zǐ sè',
        ipa: '/xʊŋ/ /sɤ/ /tsɨ/ /sɤ/',
        mouth: '“红”双唇略圆；“紫”嘴角展开。',
        tongue: '“红”舌根接近软腭（后鼻音）；“紫”是平舌塞擦音，舌尖抵上齿背。',
        commonError: '把“紫”读成 zhǐ，误用翘舌。'
      }
    },
    {
      id: 'rainbow-t1-5',
      tier: 1,
      zh: '它需要阳光和水。',
      en: 'It needs sunlight and water.',
      pronEn: {
        ipa: '/ɪt niːdz ˈsʌnlaɪt ænd ˈwɔːtər/',
        mouth: 'needs：嘴角向两侧展；sunlight：/aɪ/ 双唇由展到大开；water：双唇略收圆。',
        tongue: '/iː/ 舌前部高抬；/z/ 舌尖接近上齿背；/t/ 舌尖抵上齿龈；/l/ 舌尖抵上齿龈。',
        commonError: '把 sunlight 读成 /ˈsʌnlɪt/，双元音不到位。'
      },
      pronZh: {
        pinyin: 'yáng guāng',
        ipa: '/jaŋ/ 与 /kwaŋ/',
        mouth: '“阳”嘴角展开；“光”双唇由圆到展。',
        tongue: '两字都是后鼻音，舌根接近软腭。',
        commonError: '把“阳光”读成 yán guāng，前鼻音错误。'
      }
    },
    {
      id: 'rainbow-t1-6',
      tier: 1,
      zh: '阳光在水里弯折。',
      en: 'Sunlight bends in water.',
      pronEn: {
        ipa: '/ˈsʌnlaɪt bɛndz ɪn ˈwɔːtər/',
        mouth: 'bends：/ɛ/ 双唇中等张开，尾音 /ndz/ 舌尖抵上齿龈。',
        tongue: '/b/ 双唇爆破；/ɛ/ 舌位中前；/ndz/ 舌尖抵上齿龈后放开。',
        commonError: '漏掉词尾 /dz/，把 bends 读成“ben”。'
      },
      pronZh: {
        pinyin: 'zhé shè',
        ipa: '/ʈʂɤ/ 与 /ʂɤ/',
        mouth: '两字都是翘舌音，双唇放松、口腔中等张开。',
        tongue: '舌尖上翘抵硬腭前部，气流从窄缝擦出。',
        commonError: '把“折射”读成 zé shè，误用平舌。'
      }
    },
    {
      id: 'rainbow-t2-1',
      tier: 2,
      zh: '彩虹是天空里一道由七种颜色组成的弧。',
      en: 'A rainbow is an arc of seven colors in the sky.',
      pronEn: {
        ipa: '/ə ˈreɪnboʊ ɪz ən ɑːrk əv ˈsɛvn ˈkʌlərz ɪn ðə skaɪ/',
        mouth: 'rainbow：双唇先展后收圆；arc：口腔打开、不圆唇。',
        tongue: '/eɪ/ 舌前部由中向高滑动；/ɑː/ 舌后部低平；/r/ 舌尖后缩。',
        commonError: '把 arc 读成 /ɑːk/，漏掉卷舌 /r/。'
      },
      pronZh: {
        pinyin: 'zǔ chéng',
        ipa: '/tsu/ 与 /ʈʂʰəŋ/',
        mouth: '“组”双唇撮圆；“成”翘舌送气。',
        tongue: '“组”平舌塞擦音，舌尖抵上齿背；“成”舌尖上翘抵硬腭前部，后鼻音收尾。',
        commonError: '把“成”读成 céng，误用平舌。'
      }
    },
    {
      id: 'rainbow-t2-2',
      tier: 2,
      zh: '红色在最外面，紫色在最里面。',
      en: 'Red is on the outside and violet on the inside.',
      pronEn: {
        ipa: '/rɛd ɪz ɑːn ðə ˌaʊtˈsaɪd ænd ˈvaɪələt ɑːn ðə ɪnˈsaɪd/',
        mouth: 'outside 与 inside：双唇都由展到大开，重音分别在 out- 和 in-。',
        tongue: '/aʊ/ 由低滑向后高；/s/ 舌尖接近上齿背；/d/ 舌尖抵上齿龈。',
        commonError: '把 inside 的重音放在第一音节，读成 INside。'
      },
      pronZh: {
        pinyin: 'wài miàn lǐ miàn',
        ipa: '/wai/ 与 /miɛn/',
        mouth: '“外”双唇由圆到展；“面”双唇放平。',
        tongue: '“外”零声母，舌位由后高滑向前；“面”舌面前部抬向硬腭，前鼻音收尾。',
        commonError: '把“面”读成 miàng，误用后鼻音。'
      }
    },
    {
      id: 'rainbow-t2-3',
      tier: 2,
      zh: '阳光射进水滴，穿过时会弯折。',
      en: 'Sunlight enters a water droplet and bends as it passes through.',
      pronEn: {
        ipa: '/ˈsʌnlaɪt ˈɛntərz ə ˈwɔːtər ˈdrɑːplət ænd bɛndz æz ɪt ˈpæsɪz θruː/',
        mouth: 'droplet：双唇先爆破再放松；through：/θ/ 舌尖轻触上齿背，/uː/ 双唇收圆。',
        tongue: '/dr/ 双唇爆破后舌尖抵上齿龈；/pl/ 双唇爆破后舌尖抵上齿龈；/θ/ 舌尖轻触上齿背。',
        commonError: '把 through 读成 /truː/，把 /θ/ 换成 /t/。'
      },
      pronZh: {
        pinyin: 'shuǐ dī',
        ipa: '/ʂwei/ 与 /ti/',
        mouth: '“水”翘舌、双唇由圆到展；“滴”双唇放松。',
        tongue: '“水”舌尖上翘抵硬腭前部；“滴”舌尖抵上齿龈后弹开。',
        commonError: '把“水”读成 suǐ，误用平舌。'
      }
    },
    {
      id: 'rainbow-t2-4',
      tier: 2,
      zh: '光在水滴内壁反射一次，再射出来。',
      en: 'The light bounces off the inner wall and comes out again.',
      pronEn: {
        ipa: '/ðə laɪt ˈbaʊnsɪz ɔːf ðə ˈɪnər wɔːl ænd kʌmz aʊt əˈɡɛn/',
        mouth: 'bounces：双唇由展到大开；wall：双唇略收圆；again：口腔中等张开。',
        tongue: '/aʊ/ 由低滑向后高；/n/ 舌尖抵上齿龈；/l/ 舌尖抵上齿龈；/ɡ/ 舌后部抬起。',
        commonError: '把 again 读成 /əˈɡeɪn/，元音错误。'
      },
      pronZh: {
        pinyin: 'fǎn shè',
        ipa: '/fan/ 与 /ʂɤ/',
        mouth: '“反”双唇展开；“射”翘舌、口腔中等张开。',
        tongue: '“反”舌面前部抬向硬腭，前鼻音收尾；“射”舌尖上翘抵硬腭前部。',
        commonError: '把“射”读成 sè，误用平舌。'
      }
    },
    {
      id: 'rainbow-t2-5',
      tier: 2,
      zh: '你必须背对太阳站着才能看到它。',
      en: 'You must stand with your back to the sun to see it.',
      pronEn: {
        ipa: '/juː mʌst stænd wɪð jʊr bæk tə ðə sʌn tə siː ɪt/',
        mouth: 'stand：/æ/ 双唇张大；sun：/ʌ/ 口型中等；see：嘴角向两侧展。',
        tongue: '/st/ 舌尖抵上齿龈；/æ/ 舌位低而前；/ð/ 舌尖轻触上齿背。',
        commonError: '把 your 读成 /jɔːr/，元音过圆。'
      },
      pronZh: {
        pinyin: 'bèi duì',
        ipa: '/pei/ 与 /twei/',
        mouth: '“背”双唇先闭后开；“对”双唇由圆到展。',
        tongue: '“背”是双唇不送气音；“对”舌尖抵上齿龈后弹开。',
        commonError: '把“背”读成 pèi，送气过重。'
      }
    },
    {
      id: 'rainbow-t2-6',
      tier: 2,
      zh: '它常出现在雨后，那时空气还湿着。',
      en: 'It often appears after rain, when the air is still wet.',
      pronEn: {
        ipa: '/ɪt ˈɔːfn əˈpɪrz ˈæftər reɪn wɛn ðə ɛr ɪz stɪl wɛt/',
        mouth: 'often：/ɔː/ 口型中等偏圆；rain：双唇由展到大开；wet：双唇中等张开。',
        tongue: '/f/ 上齿轻触下唇；/n/ 舌尖抵上齿龈；/r/ 舌尖后缩；/ɛ/ 舌位中前。',
        commonError: '把 often 读成 /ˈɔːftən/，多出一个 /t/。'
      },
      pronZh: {
        pinyin: 'yǔ hòu',
        ipa: '/y/ 与 /xoʊ/',
        mouth: '“雨”双唇撮圆；“后”口腔由开到合。',
        tongue: '“雨”舌面前部抬向硬腭并撮口；“后”舌根接近软腭。',
        commonError: '把“雨”读成 yì，撮口不到位。'
      }
    },
    {
      id: 'rainbow-t3-1',
      tier: 3,
      zh: '彩虹是阳光遇到空气中水滴时出现在天上的一道色弧。',
      en: 'A rainbow is an arc of colors that appears when sunlight meets water droplets in the air.',
      pronEn: {
        ipa: '/ə ˈreɪnboʊ ɪz ən ɑːrk əv ˈkʌlərz ðæt əˈpɪrz wɛn ˈsʌnlaɪt miːts ˈwɔːtər ˈdrɑːpləts ɪn ðə ɛr/',
        mouth: 'meets：嘴角向两侧展；droplets：/dr/ 双唇爆破，尾音 /ts/ 齿间留窄缝。',
        tongue: '/iː/ 舌前部高抬；/ts/ 舌尖抵上齿龈再放开；/dr/ 双唇爆破后舌尖抵上齿龈。',
        commonError: '把 meets 读成 /mɪts/，/iː/ 不够长。'
      },
      pronZh: {
        pinyin: 'kōng qì',
        ipa: '/kʰʊŋ/ 与 /tɕʰi/',
        mouth: '“空”双唇略圆；“气”嘴角展开、齿间留窄缝。',
        tongue: '“空”舌根接近软腭（后鼻音）；“气”舌面前部抬向硬腭。',
        commonError: '把“空气”读成 kōn qì，前鼻音错误。'
      }
    },
    {
      id: 'rainbow-t3-2',
      tier: 3,
      zh: '因为红光比紫光偏折得少，所以红色总在弧的外侧。',
      en: 'Because red light bends less than violet light, red always appears on the outside of the arc.',
      pronEn: {
        ipa: '/bɪˈkɔːz rɛd laɪt bɛndz lɛs ðæn ˈvaɪələt laɪt rɛd ˈɔːlweɪz əˈpɪrz ɑːn ðə ˌaʊtˈsaɪd əv ðə ɑːrk/',
        mouth: 'less：/ɛ/ 双唇中等张开；always：/ɔː/ 双唇略圆；outside：双唇由展到大开。',
        tongue: '/l/ 舌尖抵上齿龈；/s/ 舌尖接近上齿背；/ð/ 舌尖轻触上齿背。',
        commonError: '把 less 读成 /lɪs/，元音过高。'
      },
      pronZh: {
        pinyin: 'piān zhé',
        ipa: '/pʰiɛn/ 与 /ʈʂɤ/',
        mouth: '“偏”送气、嘴角展开；“折”翘舌、口腔中等张开。',
        tongue: '“偏”舌面前部抬向硬腭，前鼻音收尾；“折”舌尖上翘抵硬腭前部。',
        commonError: '把“折”读成 zé，误用平舌。'
      }
    },
    {
      id: 'rainbow-t3-3',
      tier: 3,
      zh: '阳光进入水滴时被折射，在水滴内壁反射一次，离开时再折射一次。',
      en: 'Sunlight is refracted as it enters a droplet, reflected off its inner wall, and refracted again as it leaves.',
      pronEn: {
        ipa: '/ˈsʌnlaɪt ɪz rɪˈfræktɪd æz ɪt ˈɛntərz ə ˈdrɑːplət rɪˈflɛktɪd ɔːf ɪts ˈɪnər wɔːl ænd rɪˈfræktɪd əˈɡɛn æz ɪt liːvz/',
        mouth: 'refracted：双唇放松，/æ/ 口型张大；reflected：/fl/ 上齿轻触下唇后舌尖上抬。',
        tongue: '/fr/ 上齿触下唇后舌尖后缩；/æ/ 舌位低而前；/kt/ 舌尖抵上齿龈再爆破。',
        commonError: '把 refracted 的重音放在第一音节，读成 REfracted。'
      },
      pronZh: {
        pinyin: 'zhé shè fǎn shè',
        ipa: '/ʈʂɤ/ /ʂɤ/ /fan/ /ʂɤ/',
        mouth: '四个字口型都中等张开，双唇放松。',
        tongue: '“折”“射”舌尖上翘抵硬腭前部；“反”前鼻音收尾。',
        commonError: '把“折射”“反射”的翘舌音读成平舌。'
      }
    },
    {
      id: 'rainbow-t3-4',
      tier: 3,
      zh: '每种颜色偏折的角度略有不同，于是光被散成一条色带。',
      en: 'Each color is bent by a slightly different angle, so the light is spread into a band.',
      pronEn: {
        ipa: '/iːtʃ ˈkʌlər ɪz bɛnt baɪ ə ˈslaɪtli ˈdɪfrənt ˈæŋɡl soʊ ðə laɪt ɪz sprɛd ˈɪntuː ə bænd/',
        mouth: 'slightly：/aɪ/ 双唇由展到大开；angle：/æ/ 双唇张大；spread：/spr/ 双唇爆破后舌尖上抬。',
        tongue: '/ŋ/ 舌根抬起贴软腭；/ɡl/ 舌后部抬起后舌尖抵上齿龈；/spr/ 舌尖抵上齿龈后卷。',
        commonError: '把 angle 读成 /ˈeɪŋɡl/，元音错误。'
      },
      pronZh: {
        pinyin: 'jiǎo dù',
        ipa: '/tɕiau/ 与 /tu/',
        mouth: '“角”双唇由展到圆；“度”双唇撮圆。',
        tongue: '“角”舌面前部抬向硬腭；“度”舌尖抵上齿龈。',
        commonError: '把“角”读成 jué，声母误用。'
      }
    },
    {
      id: 'rainbow-t3-5',
      tier: 3,
      zh: '它像一座画在天上的桥，但这座桥只属于你一个人。',
      en: 'It looks like a bridge painted in the sky, but the bridge belongs to you alone.',
      pronEn: {
        ipa: '/ɪt lʊks laɪk ə brɪdʒ ˈpeɪntɪd ɪn ðə skaɪ bʌt ðə brɪdʒ bɪˈlɔːŋz tə juː əˈloʊn/',
        mouth: 'bridge：双唇放松，/dʒ/ 时嘴角略展；painted：双唇先闭后开；alone：双唇由放松到收圆。',
        tongue: '/br/ 双唇爆破后舌尖抵上齿龈；/dʒ/ 舌尖抵上齿龈后放开；/ŋ/ 舌根抬起。',
        commonError: '把 bridge 读成 /brɪtʃ/，把 /dʒ/ 换成 /tʃ/。'
      },
      pronZh: {
        pinyin: 'qiáo',
        ipa: '/tɕʰiau/',
        mouth: '送气，双唇由展到圆。',
        tongue: '舌面前部抬向硬腭，舌尖下垂不抵齿背。',
        commonError: '把“桥”读成 qáo，声调错误。'
      }
    },
    {
      id: 'rainbow-t3-6',
      tier: 3,
      zh: '你得背对太阳，剩下的事交给面前的水滴。',
      en: 'You have to turn your back to the sun, and the droplets in front of you do the rest.',
      pronEn: {
        ipa: '/juː hæv tə tɜːrn jʊr bæk tə ðə sʌn ænd ðə ˈdrɑːpləts ɪn frʌnt əv juː duː ðə rɛst/',
        mouth: 'turn：双唇略收圆，带卷舌；front：/ʌ/ 口型中等；rest：/ɛ/ 双唇中等张开。',
        tongue: '/tɜːr/ 舌尖抵上齿龈后卷；/fr/ 上齿触下唇后舌尖抵上齿龈；/st/ 舌尖抵上齿龈。',
        commonError: '把 front 读成 /frɑːnt/，元音后移。'
      },
      pronZh: {
        pinyin: 'jiāo gěi',
        ipa: '/tɕiau/ 与 /kei/',
        mouth: '“交”双唇由展到圆；“给”双唇放松。',
        tongue: '“交”舌面前部抬向硬腭；“给”舌根接近软腭。',
        commonError: '把“给”读成 jǐ，误用舌面音。'
      }
    }
  ],
  science: [
    {
      zh: '阳光离开水滴时，红光与入射方向成约 42 度角，紫光约 40 度；所以彩虹总出现在与背对太阳的方向成 42 度角的天空上。',
      en: 'When sunlight leaves a droplet, red light makes an angle of about 42 degrees with the incoming direction, while violet light makes about 40 degrees.'
    },
    {
      zh: '所有能把光送进你眼睛的水滴都落在一个圆锥面上，这个圆锥以你的眼睛为顶点；天空只截出圆锥的一半，所以你看到的是弧，而不是完整的圆。',
      en: 'All the droplets that send light to your eye lie on a cone, and the sky cuts that cone into an arc.'
    },
    {
      zh: '如果光在水滴里反射两次再射出，就会在外侧形成副虹（霓），它的颜色顺序与主虹正好相反。',
      en: 'A second rainbow appears outside the first one when light is reflected twice inside each droplet, and its colors are reversed.'
    },
    {
      zh: '彩虹是“个人专属”的：两个人并肩站着，看到的是来自不同水滴的两道彩虹，谁也看不到对方那一道。',
      en: 'Each person sees a different rainbow, because the droplets that send light to one eye cannot send it to another.'
    },
    {
      zh: '太阳越高，彩虹越低；正午太阳接近头顶，42 度角落在地平线以下，所以正午几乎看不到彩虹。',
      en: 'At noon the sun is high in the sky, so the arc of 42 degrees falls below the horizon and no rainbow can be seen.'
    }
  ],
  variants: [
    '换同类物：描述一次日落，它同样是天空中的光学现象，但成因完全不同。',
    '换一种顺序：先讲光在水滴里的折射与反射，再从外到内说颜色顺序。',
    '给一个比喻：把彩虹比作一座桥，说说它哪里像桥、哪里不像。'
  ],
  cardIds: [
    'c-metaphor',
    'c-sequence',
    'c-cause',
    'c-space',
    'c-partwhole',
    'c-contrast',
    'c-clarity'
  ],
  references: {
    1: {
      zh: '这是彩虹。它是一道弧线。它有七种颜色：红色在外，紫色在内。它需要阳光和水。阳光在水里弯折。它像一座桥，常常出现在雨后的天空里。',
      en: 'This is a rainbow. It is an arc. It has seven colors. Red is outside, violet inside. It needs sunlight and water. Sunlight bends in water. It looks like a bridge, and it comes after the rain.'
    },
    2: {
      zh: '彩虹是天空里一道由七种颜色组成的弧。红色在最外面，紫色在最里面。阳光射进空中的水滴，穿过时会弯折；然后光在水滴内壁反射一次，再射出来。你必须背对太阳站着才能看到它。它常出现在雨后，那时空气里还湿着，水滴还悬在空中。',
      en: 'A rainbow is an arc of seven colors in the sky. Red is on the outside and violet on the inside. Sunlight enters a water droplet and bends as it passes through. Then the light bounces off the inner wall and comes out again. You must stand with your back to the sun to see it, and it often appears after rain, when the air is still wet.'
    },
    3: {
      zh: '彩虹是阳光遇到空气中水滴时出现在天上的一道色弧。因为红光比紫光偏折得少，所以红色总在弧的外侧。阳光进入水滴时被折射，在水滴内壁反射一次，离开时再折射一次；每种颜色偏折的角度略有不同，于是光被散成一条色带。它像一座画在天上的桥，但这座桥只属于你一个人：你必须背对太阳，让面前的水滴替你把光送进眼睛。',
      en: 'A rainbow is an arc of colors that appears when sunlight meets water droplets in the air. Because red light bends less than violet light, red always appears on the outside of the arc. Sunlight is refracted as it enters a droplet, reflected off its inner wall, and refracted again as it leaves. Each color is bent by a slightly different angle, so the light is spread into a band. It looks like a bridge painted in the sky, but the bridge belongs to you alone. You have to turn your back to the sun, and the droplets in front of you do the rest.'
    }
  }
};
