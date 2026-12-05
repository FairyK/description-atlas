import type { Item } from '../../types';

export const eiffel: Item = {
  id: 'eiffel',
  themeId: 'landmark',
  level: 3,
  titleZh: '埃菲尔铁塔',
  titleEn: 'Eiffel Tower',
  imageNote: '占位图：一座铁塔的立面示意，从下到上依次标出塔基、四条斜腿、拱门、三层平台和塔顶天线。',
  parts: [
    {
      labelZh: '塔基',
      labelEn: 'base',
      noteZh: '四块巨大的石砌塔基，埋在地下，托住整座塔。',
      noteEn: 'The wide stone base that stands on the ground and holds the whole tower.'
    },
    {
      labelZh: '斜腿',
      labelEn: 'leg',
      noteZh: '四条向内倾斜的铁腿，在塔顶汇合成一体。',
      noteEn: 'One of the four slanted iron legs that meet at the top.'
    },
    {
      labelZh: '拱门',
      labelEn: 'arch',
      noteZh: '四条腿之间的四道大拱门，只起装饰作用，不承重。',
      noteEn: 'A decorative arch between two legs; it carries no weight.'
    },
    {
      labelZh: '平台',
      labelEn: 'platform',
      noteZh: '塔上三层观景平台，游客可以乘电梯上去。',
      noteEn: 'One of the three levels where visitors stand and look at the city.'
    },
    {
      labelZh: '铆钉',
      labelEn: 'rivet',
      noteZh: '把铁件一块块铆在一起的铁钉，全塔用了二百五十万颗。',
      noteEn: 'A small iron pin that holds two pieces of iron together.'
    },
    {
      labelZh: '天线',
      labelEn: 'antenna',
      noteZh: '塔顶的细长天线，用于无线电通信，也是铁塔得以保留的原因。',
      noteEn: 'The thin mast on top that sends and receives radio signals.'
    }
  ],
  process: [
    '奠基：1887 年初在巴黎挖地基，浇筑四块石砌塔基',
    '预制：在工厂里按图纸造好一万八千多件铁件',
    '组装：工人用烧红的铆钉把铁件一件件铆起来',
    '封顶：1889 年春天塔顶完工，同年五月向公众开放',
    '沿用：先当世博会入口，后来成为无线电通信塔，今天是观景地标'
  ],
  chunks: [
    {
      id: 'eiffel-t1-1',
      tier: 1,
      zh: '这是埃菲尔铁塔。',
      en: 'This is the Eiffel Tower.',
      pronEn: {
        ipa: '/ðɪs ɪz ðə ˈaɪfəl ˈtaʊər/',
        mouth: 'Eiffel：/aɪ/ 双唇由展到大开；tower：/aʊ/ 双唇由圆到展。',
        tongue: '/aɪ/ 舌位由低滑向高；/f/ 上齿轻触下唇；/ər/ 舌中部略抬并后缩。',
        commonError: '把 Eiffel 读成“艾菲尔”/ˈeɪfəl/，首音节必须是 /aɪ/。'
      },
      pronZh: {
        pinyin: 'tiě tǎ',
        ipa: '/tʰiɛ/ 与 /tʰa/',
        mouth: '“铁”嘴角展开；“塔”口腔大开。',
        tongue: '两字都是送气舌尖音；“铁”舌面前部抬向硬腭，“塔”舌位低平。',
        commonError: '把“铁塔”读成 tiē tā，第一字应为上声。'
      }
    },
    {
      id: 'eiffel-t1-2',
      tier: 1,
      zh: '它是一座很高的铁塔。',
      en: 'It is a tall iron tower.',
      pronEn: {
        ipa: '/ɪt ɪz ə tɔːl ˈaɪərn ˈtaʊər/',
        mouth: 'tall：口腔打开、双唇放松；iron：/aɪ/ 由展到大开，/ərn/ 双唇略收。',
        tongue: '/ɔː/ 舌后部低平；/aɪ/ 舌位由低滑向高；/ər/ 舌中部略抬并卷舌。',
        commonError: '把 iron 读成 /ˈaɪrən/，漏掉中间 /ə/ 的过渡。'
      },
      pronZh: {
        pinyin: 'hěn gāo',
        ipa: '/xən/ 与 /kau/',
        mouth: '“很”口型中等；“高”口型由开到合。',
        tongue: '“很”舌根接近软腭、前鼻音收尾；“高”舌根由低向高滑动。',
        commonError: '把“很”读成 hěng，误用后鼻音。'
      }
    },
    {
      id: 'eiffel-t1-3',
      tier: 1,
      zh: '它有四条腿和拱门。',
      en: 'It has four legs and arches.',
      pronEn: {
        ipa: '/ɪt hæz fɔːr lɛɡz ænd ˈɑːrtʃɪz/',
        mouth: 'four：双唇略收圆；legs：/ɛ/ 嘴角略展；arches：/ɑː/ 口腔打开。',
        tongue: '/f/ 上齿轻触下唇；/ɡ/ 舌后部抬起；/tʃ/ 舌尖抵上齿龈后放开。',
        commonError: '把 arches 读成 /ˈɑːrtʃɪs/，漏掉词尾 /z/。'
      },
      pronZh: {
        pinyin: 'gǒng mén',
        ipa: '/kʊŋ/ 与 /mən/',
        mouth: '“拱”双唇略圆；“门”双唇先闭后开。',
        tongue: '“拱”舌根接近软腭、后鼻音收尾；“门”双唇鼻音、前鼻音收尾。',
        commonError: '把“拱”读成 gōng，忽略上声。'
      }
    },
    {
      id: 'eiffel-t1-4',
      tier: 1,
      zh: '塔上一共有三层观景平台。',
      en: 'It has three levels of platforms.',
      pronEn: {
        ipa: '/ɪt hæz θriː ˈlɛvlz əv ˈplætfɔːrmz/',
        mouth: 'three：/θ/ 齿间留窄缝；levels：/ɛ/ 嘴角略展；platforms：双唇先闭后开。',
        tongue: '/θ/ 舌尖轻触上齿背；/l/ 舌尖抵上齿龈；/f/ 上齿轻触下唇。',
        commonError: '把 three 读成 /triː/，舌尖没有伸到齿间。'
      },
      pronZh: {
        pinyin: 'píng tái',
        ipa: '/pʰiŋ/ 与 /tʰai/',
        mouth: '“平”双唇先闭后开；“台”口型由开到合。',
        tongue: '“平”舌尖抵上齿龈、后鼻音收尾；“台”舌尖抵上齿龈后弹开。',
        commonError: '把“平台”读成 pín tái，误用前鼻音。'
      }
    },
    {
      id: 'eiffel-t1-5',
      tier: 1,
      zh: '塔顶还立着一根天线。',
      en: 'It has an antenna on top.',
      pronEn: {
        ipa: '/ɪt hæz ən ænˈtɛnə ɑːn tɑːp/',
        mouth: 'antenna：重音在第二音节，/ɛ/ 嘴角略展；on：口腔打开；top：双唇放松后张开。',
        tongue: '/n/ 舌尖抵上齿龈；/t/ 舌尖抵上齿龈后爆破；/p/ 双唇爆破。',
        commonError: '把 antenna 重音放在第一音节，读成“ANtenna”。'
      },
      pronZh: {
        pinyin: 'tiān xiàn',
        ipa: '/tʰiɛn/ 与 /ɕiɛn/',
        mouth: '两字都是前鼻音收尾；“线”齿间留窄缝。',
        tongue: '“天”舌尖抵上齿龈、前鼻音收尾；“线”舌面前部抬向硬腭。',
        commonError: '把“天线”读成 tiāng xiàn，误用后鼻音。'
      }
    },
    {
      id: 'eiffel-t1-6',
      tier: 1,
      zh: '它建于 1889 年。',
      en: 'It is from the year 1889.',
      pronEn: {
        ipa: '/ɪt ɪz frəm ðə jɪr ˌeɪˈtiːn ˈeɪti naɪn/',
        mouth: 'year：/j/ 双唇展开；eighteen：/eɪ/ 嘴角向两侧展。',
        tongue: '/j/ 舌前部抬向硬腭；/t/ 舌尖抵上齿龈；/n/ 舌尖抵上齿龈。',
        commonError: '把 1889 读成“一八八九”，应读作 eighteen eighty-nine。'
      },
      pronZh: {
        pinyin: 'jiàn yú',
        ipa: '/tɕiɛn/ 与 /y/',
        mouth: '“建”嘴角略展；“于”双唇撮圆。',
        tongue: '“建”舌面前部抬向硬腭、前鼻音收尾；“于”舌位高而前、撮口。',
        commonError: '把“建”读成 jiàng，误用后鼻音。'
      }
    },
    {
      id: 'eiffel-t2-1',
      tier: 2,
      zh: '铁塔立在四条向内倾斜的腿上，四条腿在塔顶汇合。',
      en: 'The tower stands on four slanted legs that meet at the top.',
      pronEn: {
        ipa: '/ðə ˈtaʊər stændz ɑːn fɔːr ˈslæntɪd lɛɡz ðæt miːt æt ðə tɑːp/',
        mouth: 'stands：/æ/ 双唇张大；slanted：/æ/ 口型同样偏大；meet：/iː/ 嘴角向两侧展。',
        tongue: '/st/ 舌尖抵上齿龈；/æ/ 舌位低而前；/iː/ 舌前部高抬。',
        commonError: '把 slanted 读成 /ˈslɑːntɪd/，元音后移。'
      },
      pronZh: {
        pinyin: 'qīng xié',
        ipa: '/tɕʰiŋ/ 与 /ɕiɛ/',
        mouth: '“倾”嘴角略展；“斜”齿间留窄缝、嘴角展开。',
        tongue: '“倾”舌面前部抬向硬腭、后鼻音收尾；“斜”舌面前部抬向硬腭。',
        commonError: '把“斜”读成 xiá，韵母开口度不够。'
      }
    },
    {
      id: 'eiffel-t2-2',
      tier: 2,
      zh: '四道宽大的拱门在靠近地面处横跨腿间。',
      en: 'Four wide arches curve between the legs near the ground.',
      pronEn: {
        ipa: '/fɔːr waɪd ˈɑːrtʃɪz kɜːrv bɪˈtwiːn ðə lɛɡz nɪr ðə ɡraʊnd/',
        mouth: 'wide：/aɪ/ 双唇由展到大开；curve：/ɜːr/ 双唇略收；ground：/aʊ/ 由圆到展。',
        tongue: '/k/ 舌后部抬起；/ɜːr/ 舌中部略抬并卷舌；/aʊ/ 舌位由低滑向高。',
        commonError: '把 between 读成 /bɪˈtwin/，元音长度不够。'
      },
      pronZh: {
        pinyin: 'héng kuà',
        ipa: '/xɤŋ/ 与 /kʰwa/',
        mouth: '“横”口型中等；“跨”双唇由圆到开。',
        tongue: '“横”舌根接近软腭、后鼻音收尾；“跨”舌后部抬起、送气。',
        commonError: '把“横”读成 hén，误用前鼻音。'
      }
    },
    {
      id: 'eiffel-t2-3',
      tier: 2,
      zh: '塔内有三层平台，一层叠在另一层上面。',
      en: 'There are three platforms, one above another, inside the tower.',
      pronEn: {
        ipa: '/ðɛr ɑːr θriː ˈplætfɔːrmz wʌn əˈbʌv əˈnʌðər ɪnˈsaɪd ðə ˈtaʊər/',
        mouth: 'platforms：/æ/ 双唇张大；above：/ʌ/ 口型中等；another：重音在第二音节。',
        tongue: '/θ/ 舌尖轻触上齿背；/b/ 双唇爆破；/ð/ 舌尖轻触上齿背。',
        commonError: '把 another 重音放在第一音节，读成“ANother”。'
      },
      pronZh: {
        pinyin: 'dié',
        ipa: '/tiɛ/',
        mouth: '“叠”嘴角展开，口型由开到合。',
        tongue: '舌尖抵上齿龈后弹开，舌面前部抬向硬腭。',
        commonError: '把“叠”读成 déi，韵母读错。'
      }
    },
    {
      id: 'eiffel-t2-4',
      tier: 2,
      zh: '塔顶立着一根细天线，离地 330 米。',
      en: 'A thin antenna rises from the top, 330 meters above the ground.',
      pronEn: {
        ipa: '/ə θɪn ænˈtɛnə ˈraɪzɪz frəm ðə tɑːp θriː ˈhʌndrəd ˈθɜːrti ˈmiːtərz əˈbʌv ðə ɡraʊnd/',
        mouth: 'rises：/aɪ/ 由展到大开；meters：/iː/ 嘴角向两侧展；ground：/aʊ/ 由圆到展。',
        tongue: '/r/ 舌尖后缩、舌两侧上抬；/z/ 舌尖接近上齿龈；/ɡ/ 舌后部抬起。',
        commonError: '把 330 读成“三三零”，应读作 three hundred thirty。'
      },
      pronZh: {
        pinyin: 'lí dì',
        ipa: '/li/ 与 /ti/',
        mouth: '“离”嘴角展开；“地”口型扁平。',
        tongue: '“离”舌尖抵上齿龈；“地”舌尖抵上齿龈后弹开。',
        commonError: '把“离地”读成 ní dì，混淆 n 与 l。'
      }
    },
    {
      id: 'eiffel-t2-5',
      tier: 2,
      zh: '1887 到 1889 年间，工人用铆钉把成千上万件铁件拼接起来。',
      en: 'Workers joined thousands of iron pieces with rivets between 1887 and 1889.',
      pronEn: {
        ipa: '/ˈwɜːrkərz dʒɔɪnd ˈθaʊzəndz əv ˈaɪərn ˈpiːsɪz wɪð ˈrɪvɪts bɪˈtwiːn ˌeɪˈtiːn ˈeɪti ˈsɛvən ænd ˌeɪˈtiːn ˈeɪti naɪn/',
        mouth: 'joined：/dʒ/ 嘴角略展；pieces：/iː/ 嘴角向两侧展；rivets：/ɪ/ 口型扁平。',
        tongue: '/dʒ/ 舌尖抵上齿龈后放开；/θ/ 舌尖轻触上齿背；/s/ 舌尖接近上齿背。',
        commonError: '把 pieces 读成 /ˈpiːsɪs/，第一个元音拖得太长。'
      },
      pronZh: {
        pinyin: 'mǎo dīng',
        ipa: '/mau/ 与 /tiŋ/',
        mouth: '“铆”口型由开到合；“钉”口型扁平。',
        tongue: '“铆”双唇鼻音起头；“钉”舌尖抵上齿龈、后鼻音收尾。',
        commonError: '把“铆钉”读成 mǎo dīn，“钉”误用前鼻音。'
      }
    },
    {
      id: 'eiffel-t2-6',
      tier: 2,
      zh: '每年有上百万人来参观这座塔。',
      en: 'Millions of people visit the tower every year.',
      pronEn: {
        ipa: '/ˈmɪljənz əv ˈpiːpl ˈvɪzɪt ðə ˈtaʊər ˈɛvri jɪr/',
        mouth: 'millions：/ɪ/ 口型扁平；people：/iː/ 嘴角展开；visit：/ɪ/ 同样扁平。',
        tongue: '/l/ 舌尖抵上齿龈；/p/ 双唇爆破；/v/ 上齿轻触下唇。',
        commonError: '把 visit 读成 /ˈvaɪzɪt/，把 /ɪ/ 拉成双元音。'
      },
      pronZh: {
        pinyin: 'cān guān',
        ipa: '/tsʰan/ 与 /kwan/',
        mouth: '“参”口型中等；“观”双唇由圆到开。',
        tongue: '“参”舌尖接近上齿背、平舌送气；“观”舌后部抬起、前鼻音收尾。',
        commonError: '把“参观”读成 chān guān，误用翘舌。'
      }
    },
    {
      id: 'eiffel-t3-1',
      tier: 3,
      zh: '它用一万八千多件铁件在两年内建成，曾是世界上最高的建筑。',
      en: 'Built from eighteen thousand iron pieces in just two years, it was once the tallest structure in the world.',
      pronEn: {
        ipa: '/bɪlt frəm ˌeɪˈtiːn ˈθaʊzənd ˈaɪərn ˈpiːsɪz ɪn dʒʌst tuː jɪrz ɪt wʌz wʌns ðə ˈtɔːlɪst ˈstrʌktʃər ɪn ðə wɜːrld/',
        mouth: 'eighteen：/eɪ/ 嘴角向两侧展；structure：/ʌ/ 口型中等；world：/ɜːr/ 双唇略收。',
        tongue: '/str/ 舌尖靠近上齿龈后卷；/tʃ/ 舌尖抵上齿龈后放开；/ɜːr/ 舌中部略抬并卷舌。',
        commonError: '把 structure 读成 /ˈstrʌkʃər/ 之外的 /ˈstruːktʃər/，元音拖长。'
      },
      pronZh: {
        pinyin: 'jiàn chéng',
        ipa: '/tɕiɛn/ 与 /ʈʂʰɤŋ/',
        mouth: '“建”嘴角略展；“成”翘舌送气、口型中等。',
        tongue: '“建”舌面前部抬向硬腭；“成”舌尖上翘抵硬腭前部、后鼻音收尾。',
        commonError: '把“建成”读成 jiàn céng，误用平舌。'
      }
    },
    {
      id: 'eiffel-t3-2',
      tier: 3,
      zh: '四条斜腿向内倾斜，在高空汇合，托起整座塔的重量。',
      en: 'Four slanted legs, which lean inward and meet high above the ground, carry the whole weight of the tower.',
      pronEn: {
        ipa: '/fɔːr ˈslæntɪd lɛɡz wɪtʃ liːn ˈɪnwərd ænd miːt haɪ əˈbʌv ðə ɡraʊnd ˈkæri ðə hoʊl weɪt əv ðə ˈtaʊər/',
        mouth: 'lean：/iː/ 嘴角向两侧展；inward：/ɪ/ 口型扁平；weight：/eɪ/ 由展到合。',
        tongue: '/l/ 舌尖抵上齿龈；/w/ 双唇收圆后舌后部抬高；/t/ 舌尖抵上齿龈。',
        commonError: '把 weight 读成 /wiːt/，漏掉 /eɪ/。'
      },
      pronZh: {
        pinyin: 'tuō qǐ',
        ipa: '/tʰwo/ 与 /tɕʰi/',
        mouth: '“托”双唇由圆到开；“起”嘴角略展。',
        tongue: '“托”舌尖抵上齿龈后弹开；“起”舌面前部抬向硬腭、送气。',
        commonError: '把“起”读成 qì，声调错。'
      }
    },
    {
      id: 'eiffel-t3-3',
      tier: 3,
      zh: '四条腿之间弯着四道大拱门，它们只是为了减轻铁塔的视觉重量。',
      en: 'Between the legs curve four great arches, which were added only to make the tower look lighter.',
      pronEn: {
        ipa: '/bɪˈtwiːn ðə lɛɡz kɜːrv fɔːr ɡreɪt ˈɑːrtʃɪz wɪtʃ wɜːr ˈædɪd ˈoʊnli tə meɪk ðə ˈtaʊər lʊk ˈlaɪtər/',
        mouth: 'great：/eɪ/ 嘴角由展到合；added：/æ/ 双唇张大；lighter：/aɪ/ 由展到大开。',
        tongue: '/ɡ/ 舌后部抬起；/d/ 舌尖抵上齿龈；/t/ 舌尖抵上齿龈后爆破。',
        commonError: '把 added 读成 /ˈædəd/ 之外的 /ˈeɪdɪd/，元音抬高。'
      },
      pronZh: {
        pinyin: 'jiǎn qīng',
        ipa: '/tɕiɛn/ 与 /tɕʰiŋ/',
        mouth: '“减”嘴角略展；“轻”口型扁平。',
        tongue: '“减”舌面前部抬向硬腭、前鼻音收尾；“轻”舌面前部抬向硬腭、后鼻音收尾。',
        commonError: '把“减轻”读成 jiǎn qīn，前后鼻音混淆。'
      }
    },
    {
      id: 'eiffel-t3-4',
      tier: 3,
      zh: '三层平台可乘电梯到达，每年让七百万游客俯瞰整座城市。',
      en: 'Three platforms, which are reached by elevators, let seven million visitors a year look out over the city.',
      pronEn: {
        ipa: '/θriː ˈplætfɔːrmz wɪtʃ ɑːr riːtʃt baɪ ˈɛləveɪtərz lɛt ˈsɛvən ˈmɪljən ˈvɪzɪtərz ə jɪr lʊk aʊt ˈoʊvər ðə ˈsɪti/',
        mouth: 'reached：/iː/ 嘴角向两侧展；elevators：/ɛ/ 略展后 /eɪ/ 滑动；million：/ɪ/ 扁平。',
        tongue: '/tʃ/ 舌尖抵上齿龈后放开；/l/ 舌尖抵上齿龈；/v/ 上齿轻触下唇。',
        commonError: '把 visitors 读成 /ˈvaɪzɪtərz/，第一个元音拉长。'
      },
      pronZh: {
        pinyin: 'fǔ kàn',
        ipa: '/fu/ 与 /kʰan/',
        mouth: '“俯”双唇撮圆；“瞰”口腔大开。',
        tongue: '“俯”唇齿擦音、舌位高；“瞰”舌后部抬起、前鼻音收尾。',
        commonError: '把“俯瞰”读成 fǔ kàng，误用后鼻音。'
      }
    },
    {
      id: 'eiffel-t3-5',
      tier: 3,
      zh: '虽然它原本计划被拆除，但塔顶的天线救了它，因为无线电需要一座高塔。',
      en: 'Although it was planned to be torn down, the antenna saved it, because radio needed a tall tower.',
      pronEn: {
        ipa: '/ɔːlˈðoʊ ɪt wʌz plænd tə bi tɔːrn daʊn ði ænˈtɛnə seɪvd ɪt bɪˈkɔːz ˈreɪdioʊ ˈniːdɪd ə tɔːl ˈtaʊər/',
        mouth: 'although：/ɔː/ 双唇略圆；torn：/ɔː/ 圆唇；radio：/eɪ/ 由展到合，尾音 /oʊ/ 渐圆。',
        tongue: '/ð/ 舌尖轻触上齿背；/t/ 舌尖抵上齿龈；/d/ 舌尖抵上齿龈。',
        commonError: '把 radio 读成 /ˈrædioʊ/，首音节元音应为 /eɪ/。'
      },
      pronZh: {
        pinyin: 'wú xiàn diàn',
        ipa: '/u/ 与 /ɕiɛn/ /tiɛn/',
        mouth: '“无”双唇撮圆；“线”“电”嘴角展开。',
        tongue: '“无”舌位高而圆；“线”舌面前部抬向硬腭；“电”舌尖抵下齿背。',
        commonError: '把“无线电”读成 wú xiàng diàn，“线”误用后鼻音。'
      }
    },
    {
      id: 'eiffel-t3-6',
      tier: 3,
      zh: '它由大约三百名工人拼装而成，每一块铁件都用烧红的铆钉固定。',
      en: 'It was put together by three hundred workers, who fixed every piece with hot rivets.',
      pronEn: {
        ipa: '/ɪt wʌz pʊt təˈɡɛðər baɪ θriː ˈhʌndrəd ˈwɜːrkərz huː fɪkst ˈɛvri piːs wɪð hɑːt ˈrɪvɪts/',
        mouth: 'together：/ə/ 弱读、口型放松；fixed：/ɪ/ 扁平；hot：口腔打开。',
        tongue: '/ɡ/ 舌后部抬起；/ð/ 舌尖轻触上齿背；/ks/ 舌尖接近上齿龈后接舌后部抬起。',
        commonError: '把 fixed 读成 /ˈfɪksɪd/，多出一个音节。'
      },
      pronZh: {
        pinyin: 'pīn zhuāng',
        ipa: '/pʰin/ 与 /ʈʂwaŋ/',
        mouth: '“拼”双唇先闭后开；“装”翘舌、双唇由圆到开。',
        tongue: '“拼”舌尖抵上齿龈、前鼻音收尾；“装”舌尖上翘抵硬腭前部、后鼻音收尾。',
        commonError: '把“拼装”读成 pīng zhuāng，“拼”误用后鼻音。'
      }
    }
  ],
  science: [
    {
      zh: '铁塔由熟铁铆接而成，用了一万八千多件铁件和约二百五十万颗铆钉。',
      en: 'The tower is made of wrought iron, and more than eighteen thousand pieces were joined with about two and a half million rivets.'
    },
    {
      zh: '它是为 1889 年巴黎世界博览会建造的，高约 330 米，建成时是世界上最高的建筑。',
      en: "It was built for the 1889 World's Fair, a great exhibition in Paris, and at about 330 meters it was the tallest structure in the world."
    },
    {
      zh: '它原本计划在 1909 年被拆除，但因为无线电通信需要高塔，塔顶的天线让它得以保留。',
      en: 'It was planned to be torn down in 1909, but it was kept because radio needed a tall antenna.'
    },
    {
      zh: '夏天铁件受热膨胀，铁塔会升高十几厘米，天气转冷又缩回去。',
      en: 'In summer the iron expands in the heat, so the tower grows about fifteen centimeters taller.'
    },
    {
      zh: '今天它每年接待约七百万游客，是巴黎最著名的地标之一。',
      en: 'Today it is a famous landmark that about seven million people visit every year.'
    }
  ],
  variants: [
    '换一个同类物：描述另一座高塔，比如东京塔或东方明珠，它的结构与埃菲尔铁塔有什么不同？',
    '换一种顺序：从塔顶往下说，先说天线和三层平台，最后说拱门、四条腿和塔基。',
    '给一个比喻：把这座铁塔比作什么？为什么像？'
  ],
  cardIds: [
    'c-space',
    'c-partwhole',
    'c-sequence',
    'c-quantity',
    'c-time',
    'c-cause',
    'c-metaphor'
  ],
  references: {
    1: {
      zh: '这是埃菲尔铁塔。它是一座非常高的铁塔。它有四条腿，还有拱门。塔上一共有三层观景平台，塔顶还立着一根天线。它建于 1889 年。',
      en: 'This is the Eiffel Tower. It is a tall iron tower. It has four legs and arches. It has three levels of platforms. It has an antenna on top. It is from the year 1889.'
    },
    2: {
      zh: '铁塔立在四条向内倾斜的腿上，四条腿在塔顶汇合。四道宽大的拱门在靠近地面处横跨腿间。塔内有三层平台，一层叠在另一层上面。塔顶立着一根细天线，离地 330 米。1887 到 1889 年间，工人用铆钉把成千上万件铁件拼接起来。每年有上百万人来参观这座塔。',
      en: 'The tower stands on four slanted legs that meet at the top. Four wide arches curve between the legs near the ground. There are three platforms, one above another, inside the tower. A thin antenna rises from the top, 330 meters above the ground. Workers joined thousands of iron pieces with rivets between 1887 and 1889. Millions of people visit the tower every year.'
    },
    3: {
      zh: '它用一万八千多件铁件在两年内建成，曾是世界上最高的建筑。四条斜腿向内倾斜，在高空汇合，托起整座塔的重量。四条腿之间弯着四道大拱门，它们只是为了减轻铁塔的视觉重量。三层平台可乘电梯到达，每年让七百万游客俯瞰整座城市。虽然它原本计划被拆除，但塔顶的天线救了它，因为无线电需要一座高塔。它由大约三百名工人拼装而成，每一块铁件都用烧红的铆钉固定。',
      en: 'Built from eighteen thousand iron pieces in just two years, it was once the tallest structure in the world. Four slanted legs, which lean inward and meet high above the ground, carry the whole weight of the tower. Between the legs curve four great arches, which were added only to make the tower look lighter. Three platforms, which are reached by elevators, let seven million visitors a year look out over the city. Although it was planned to be torn down, the antenna saved it, because radio needed a tall tower. It was put together by three hundred workers, who fixed every piece with hot rivets.'
    }
  }
};
