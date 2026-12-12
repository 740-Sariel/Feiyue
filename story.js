/* ============================================================
 * 《绯月契约》 CRIMSON MOON CONTRACT
 * 剧情数据文件
 * 数值: x=初心  m=慕心  l=恋心  curse=死兆(诅咒侵蚀)
 * 攻略成功: x>=80 && m>=80 && l>=80
 * ============================================================ */

const STORY = {
  meta: {
    title: '绯月契约',
    en: 'CRIMSON MOON CONTRACT',
    initial: { x: 10, m: 5, l: 0, curse: 0 }
  },

  /* 背景映射（在 CSS 中通过滤镜区分氛围） */
  bg: {
    ruins: 'assets/bg_ruins.webp',
    ruins_dark: 'assets/bg_ruins.webp',
    street: 'assets/bg_street2.webp',
    street_dark: 'assets/bg_street2.webp',
    temple: 'assets/bg_temple.webp',
    temple_dark: 'assets/bg_temple.webp',
    temple_red: 'assets/bg_temple.webp',
    abyss: 'assets/bg_ruins.webp',
    dream: 'assets/bg_temple.webp',
    moon: 'assets/bg_ruins.webp'
  },
  bgFilter: {
    ruins: '',
    ruins_dark: 'brightness(0.55) contrast(1.15) saturate(0.8)',
    street: '',
    street_dark: 'brightness(1.15) contrast(1.05) saturate(1.05)',
    temple: '',
    temple_dark: 'brightness(0.5) contrast(1.2) saturate(0.85)',
    temple_red: 'brightness(0.85) sepia(0.35) hue-rotate(-25deg) saturate(1.6)',
    abyss: 'brightness(0.4) contrast(1.4) hue-rotate(-50deg) saturate(1.8)',
    dream: 'brightness(0.7) hue-rotate(35deg) saturate(0.9) blur(0.4px)',
    moon: 'brightness(0.8) hue-rotate(15deg) contrast(1.1)'
  },

  scenes: {
    /* ================= 序章 · 绯月之夜 ================= */
    p01: {
      chapter: '序章 · 绯月之夜', bg: 'ruins', speaker: '旁白',
      text: '血色的月，悬在破碎的鸟居之上。你记不清自己是如何来到这里的，只记得耳边回响着古老的咒语，与一声近似叹息的呼唤。',
      next: 'p02'
    },
    p02: {
      bg: 'ruins', speaker: '???', portrait: 'base',
      text: '……终于来了。第七十七代的「星巫女」。',
      next: 'p03'
    },
    p03: {
      bg: 'ruins', speaker: '旁白',
      text: '黑衣的男子自阴影中走出。漆黑的长发垂落肩头，苍白的面容上，是一双浸着血色的红瞳。他站在碎裂的石阶尽头，仿佛已在此等待了千年。',
      next: 'p04'
    },
    p04: {
      bg: 'ruins', speaker: '夜见涟', portrait: 'base',
      text: '不必害怕。至少……在「蚀」找到你之前，我还来得及护你一命。',
      next: 'p05'
    },
    p05: {
      bg: 'ruins', type: 'choice',
      text: '你该如何面对这个突然出现的男子？',
      options: [
        { label: '「你是谁？为什么知道我的名字？」', eff: { x: 10, m: 4, l: 4 }, goto: 'p06a' },
        { label: '（下意识地后退一步，握紧衣角）', eff: { x: 4, m: 10, l: 4 }, goto: 'p06b' },
        { label: '（直视他那双赤红的眼，没有躲开）', eff: { x: 4, m: 4, l: 10 }, goto: 'p06c' }
      ]
    },
    p06a: {
      bg: 'ruins', speaker: '夜见涟', portrait: 'base',
      text: '我是夜见涟。是这座神社的……看守人。至于知道你的名字——因为你的名字，已被刻在那块石头上千年了。', next: 'p07'
    },
    p06b: {
      bg: 'ruins', speaker: '夜见涟', portrait: 'base',
      text: '怕了？……也好。懂得恐惧的人，才不会像前那些人一样，傻到主动走向牺牲。', next: 'p07'
    },
    p06c: {
      bg: 'ruins', speaker: '夜见涟', portrait: 'base',
      text: '…………你不怕我的眼睛。千百年来，你是第一个。', next: 'p07'
    },
    p07: {
      bg: 'ruins_dark', speaker: '旁白',
      text: '远处的天空传来低沉的轰鸣。赤色的月，正一点点地、向大地压落。',
      next: 'p08'
    },
    p08: {
      bg: 'ruins_dark', speaker: '夜见涟', portrait: 'base',
      text: '跟我来。天亮之前，你必须知道自己的命运——否则，你连怎么死的都不会明白。',
      next: 'p09'
    },
    p09: {
      bg: 'ruins_dark', speaker: '旁白',
      text: '你跟随他穿过崩塌的回廊。每一步，脚下的石板都回荡着空洞的回声，像是有无数人曾在这里走过，又消失。',
      next: 'p10'
    },
    p10: {
      bg: 'temple', speaker: '夜见涟', portrait: 'base',
      text: '这座城镇叫「晦夜」。每六十年，绯月会降临一次。血月满盈之夜，名为「蚀」的灾厄便从深渊爬出，吞噬一切活物的魂魄。',
      next: 'p11'
    },
    p11: {
      bg: 'temple', speaker: '夜见涟', portrait: 'base',
      text: '唯有「星巫女」能以自身为祭品，将绯月重新封印。而你——{name}，是本代的星巫女。',
      next: 'p12'
    },
    p12: {
      bg: 'temple', type: 'choice',
      text: '听到「祭品」二字，你的心猛地一沉。你会……',
      options: [
        { label: '「如果这就是我的命运，我接受。」', eff: { x: 10, m: 4, l: 4 }, goto: 'p13a' },
        { label: '「证明给我看。我不想糊里糊涂地去死。」', eff: { x: 4, m: 10, l: 4 }, goto: 'p13b' },
        { label: '（伸出手，轻轻碰了碰他冰凉的手背）', eff: { x: 4, m: 4, l: 10 }, goto: 'p13c' }
      ]
    },
    p13a: {
      bg: 'temple', speaker: '夜见涟', portrait: 'base',
      text: '接受得如此轻易……你比我想的，还要愚蠢。也还要勇敢。', next: 'p14'
    },
    p13b: {
      bg: 'temple', speaker: '夜见涟', portrait: 'base',
      text: '想知道真相？……那是一种比死亡更冷的刑罚。但你既执意要问，我便告诉你。', next: 'p14'
    },
    p13c: {
      bg: 'temple', speaker: '夜见涟', portrait: 'base',
      text: '……别碰我。', next: 'p14'
    },
    p14: {
      bg: 'temple', speaker: '夜见涟', portrait: 'base',
      text: '从今往后，你属于绯月，也属于我。记住今晚——因为这是你最后一段，还能被称为「活着」的时间。', next: 'c1_01'
    },

    /* ================= 第一章 · 契约之印 ================= */
    c1_01: {
      chapter: '第一章 · 契约之印', bg: 'temple', speaker: '旁白',
      text: '清晨。绯月神社的钟声在薄雾中回荡，一声，又一声，像敲在人的心口。',
      next: 'c1_02'
    },
    c1_02: {
      bg: 'temple', speaker: '夜见涟', portrait: 'smile',
      text: '醒了？……建议你先把昨夜的事，当作一场梦。至少在祭典之前，你还来得及像个普通人一样生活。',
      next: 'c1_03'
    },
    c1_03: {
      bg: 'temple', speaker: '旁白',
      text: '难得地，他的嘴角噙着一丝笑意。那笑容温柔得不像话，却让你莫名感到一阵寒意——因为它太像真的了。',
      next: 'c1_04'
    },
    c1_04: {
      bg: 'temple_red', speaker: '夜见涟', portrait: 'base',
      text: '契约，是封印的核心。以巫女之血为引，在绯月满盈时完成仪式。仪式的代价是……你的生命。',
      next: 'c1_05'
    },
    c1_05: {
      bg: 'temple_red', type: 'choice',
      text: '你要如何回应这场「契约」？',
      options: [
        { label: '「若非要死，就让我死得有意义。」', eff: { x: 10, m: 4, l: 4 }, goto: 'c1_06a' },
        { label: '「仪式……真的非我不可吗？」', eff: { x: 4, m: 10, l: 4 }, goto: 'c1_06b' },
        { label: '（沉默地握住胸前那枚冰冷的印记）', eff: { x: 4, m: 4, l: 10 }, goto: 'c1_06c' }
      ]
    },
    c1_06a: {
      bg: 'temple_red', speaker: '夜见涟', portrait: 'base',
      text: '有意义？……呵。你们的牺牲从来都「有意义」，可我从没见哪一代巫女因此得到过幸福。', next: 'c1_07'
    },
    c1_06b: {
      bg: 'temple_red', speaker: '夜见涟', portrait: 'base',
      text: '非你不可。七十七代，无一例外。……你以为这是在行使什么崇高的使命？这不过是诅咒的另一种说法。', next: 'c1_07'
    },
    c1_06c: {
      bg: 'temple_red', speaker: '夜见涟', portrait: 'base',
      text: '别握那么紧。那印记会反噬你的血。……你若是想死，不必借助它。', next: 'c1_07'
    },
    c1_07: {
      bg: 'temple', speaker: '夜见涟', portrait: 'base',
      text: '我会教你在祭典前需要知道的一切。关于绯月，关于「蚀」，关于——我。',
      next: 'c1_08'
    },
    c1_08: {
      bg: 'temple', speaker: '旁白',
      text: '他转身走向内殿，黑发随着步伐轻晃。你忽然发现，他的影子比常人要淡许多，仿佛随时会被黑暗吞没。',
      next: 'c1_09'
    },
    c1_09: {
      bg: 'temple', speaker: '夜见涟', portrait: 'smile',
      text: '跟着我，别走丢。这座神社的某些地方……连我都不愿踏足。',
      next: 'c1_10'
    },
    c1_10: {
      bg: 'temple', type: 'choice',
      text: '你决定……',
      options: [
        { label: '「涟，你一个人住了很久吗？」', eff: { x: 10, m: 4, l: 4 }, goto: 'c1_11a' },
        { label: '（认真记下他说的每一句话）', eff: { x: 4, m: 10, l: 4 }, goto: 'c1_11b' },
        { label: '「……我在你身上，看到一种很深的疲惫。」', eff: { x: 4, m: 4, l: 10 }, goto: 'c1_11c' }
      ]
    },
    c1_11a: {
      bg: 'temple', speaker: '夜见涟', portrait: 'base',
      text: '很久。久到我已经忘了，不一个人是什么滋味。', next: 'c1_12'
    },
    c1_11b: {
      bg: 'temple', speaker: '夜见涟', portrait: 'base',
      text: '记吧。……总有一天，你会忘记的。所有人都忘了。', next: 'c1_12'
    },
    c1_11c: {
      bg: 'temple', speaker: '夜见涟', portrait: 'base',
      text: '疲惫？……你看到了不该看的东西。收起你的同情，巫女。它在这里，是活不下去的。', next: 'c1_12'
    },
    c1_12: {
      bg: 'temple', speaker: '旁白',
      text: '这一天的最后，他把你安置在客房。你躺在床上，却怎么也睡不着——脑子里全是那双赤红的眼。', next: 'c2_01'
    },

    /* ================= 第二章 · 禁书库 ================= */
    c2_01: {
      chapter: '第二章 · 禁书之室', bg: 'temple_dark', speaker: '旁白',
      text: '深夜。你循着微弱的红光，来到了神社最深处的藏经阁。门虚掩着，里面传出低语。',
      next: 'c2_02'
    },
    c2_02: {
      bg: 'temple_dark', speaker: '夜见涟', portrait: 'yandere',
      text: '……为何每一代，都要重演这一幕。为何我明明记得所有人的脸，却救不了任何一个人。',
      next: 'c2_03'
    },
    c2_03: {
      bg: 'temple_dark', speaker: '旁白',
      text: '他独自站在书架前，手里捧着一本残破的古籍。那是——历代星巫女的名录。',
      next: 'c2_04'
    },
    c2_04: {
      bg: 'temple_dark', speaker: '旁白',
      text: '你翻开桌上另一本摊开的卷轴。上面画着一位黑发红瞳的男子，和一位与你长得一模一样的巫女。日期是——三百年前。',
      next: 'c2_05'
    },
    c2_05: {
      bg: 'temple_red', type: 'choice',
      text: '你发现了前世的画像。你……',
      options: [
        { label: '「这个人……是我？涟，这是怎么回事？」', eff: { x: 10, m: 4, l: 4 }, goto: 'c2_06a' },
        { label: '（悄悄把卷轴藏进袖中，他想说什么）', eff: { x: 4, m: 10, l: 4, curse: 1 }, goto: 'c2_06b' },
        { label: '「你看着她死去……一次又一次？」', eff: { x: 4, m: 4, l: 10 }, goto: 'c2_06c' }
      ]
    },
    c2_06a: {
      bg: 'temple_red', speaker: '夜见涟', portrait: 'base',
      text: '……你都看到了。是的，那是我。而你，是她的转世。七十七次轮回，你每一次都忘了，唯有我记得。', next: 'c2_07'
    },
    c2_06b: {
      bg: 'temple_red', speaker: '夜见涟', portrait: 'yandere',
      text: '（猛地转身）……你在偷什么？把东西放下。……别让我动手，巫女。', next: 'c2_07'
    },
    c2_06c: {
      bg: 'temple_red', speaker: '夜见涟', portrait: 'base',
      text: '一次又一次。……是啊。每一次都是我亲手了结她们。这是我能给的唯一仁慈——不让她们被「蚀」活活吞噬灵魂。', next: 'c2_07'
    },
    c2_07: {
      bg: 'temple_dark', speaker: '旁白',
      text: '空气凝固了。你终于明白，昨夜那句「护你一命」里，藏着怎样残酷的真相。',
      next: 'c2_08'
    },
    c2_08: {
      bg: 'temple_dark', speaker: '夜见涟', portrait: 'base',
      text: '别用那种眼神看我。我不会让「蚀」碰你一根头发。……哪怕要亲手了结你，我也会让你走得毫无痛苦。',
      next: 'c2_09'
    },
    c2_09: {
      bg: 'temple_dark', speaker: '旁白',
      text: '他的声音很轻，却像一把钝刀，缓慢地割开你的心。',
      next: 'c2_10'
    },
    c2_10: {
      bg: 'temple_dark', type: 'choice',
      text: '面对他残酷的「仁慈」，你……',
      options: [
        { label: '「你凭什么替我决定生死？」', eff: { x: 10, m: 4, l: 4 }, goto: 'c2_11a' },
        { label: '「如果注定了，那我宁愿由你……结束。」', eff: { x: 4, m: 4, l: 10 }, goto: 'c2_11b' },
        { label: '（摇头，后退，想要逃离这间屋子）', eff: { x: 4, m: 10, l: 4, curse: 1 }, goto: 'c2_11c' }
      ]
    },
    c2_11a: {
      bg: 'temple_dark', speaker: '夜见涟', portrait: 'base',
      text: '凭我是那个，必须眼睁睁看着你们死去的人。……这理由，够不够？', next: 'c3_01'
    },
    c2_11b: {
      bg: 'temple_dark', speaker: '夜见涟', portrait: 'yandere',
      text: '……你知不知道，你在说什么？（他握紧了你的手腕，力道大得惊人）', next: 'c3_01'
    },
    c2_11c: {
      bg: 'temple_dark', speaker: '夜见涟', portrait: 'base',
      text: '（伸手拦住你）别逃。现在外面，比这里危险一百倍。', next: 'c3_01'
    },

    /* ================= 第三章 · 城下町 ================= */
    c3_01: {
      chapter: '第三章 · 城下町的影子', bg: 'street_dark', speaker: '旁白',
      text: '数日后，你随涟前往山下的城下町，调查近期频发的「失踪」事件。镇上的气氛诡异得令人窒息。',
      next: 'c3_02'
    },
    c3_02: {
      bg: 'street_dark', speaker: '村民',
      text: '是巫女！是星巫女来了！她身上带着晦气，就是她引来了「蚀」！',
      next: 'c3_03'
    },
    c3_03: {
      bg: 'street_dark', speaker: '旁白',
      text: '人们围上来，眼神里混杂着恐惧与憎恨。有人开始向你投掷石块。',
      next: 'c3_04'
    },
    c3_04: {
      bg: 'street_dark', speaker: '夜见涟', portrait: 'yandere',
      text: '（挡在你身前，声音骤冷）谁再敢碰她一下，我让你们全家陪葬。',
      next: 'c3_05'
    },
    c3_05: {
      bg: 'street_dark', speaker: '旁白',
      text: '那股压迫感令人窒息。村民们四散逃开，没人敢回头。你怔怔地看着他的背影。',
      next: 'c3_06'
    },
    c3_06: {
      bg: 'street_dark', type: 'choice',
      text: '回到安全的巷口，你……',
      options: [
        { label: '「刚才……谢谢你。」', eff: { x: 10, m: 4, l: 4 }, goto: 'c3_07a' },
        { label: '「你不需要为我做到这种地步。」', eff: { x: 4, m: 10, l: 4 }, goto: 'c3_07b' },
        { label: '（为他刚才的暴戾感到一丝战栗）', eff: { x: 4, m: 4, l: 10, curse: 1 }, goto: 'c3_07c' }
      ]
    },
    c3_07a: {
      bg: 'street_dark', speaker: '夜见涟', portrait: 'base',
      text: '不必谢。只是……我不喜欢别人碰我的东西。', next: 'c3_08'
    },
    c3_07b: {
      bg: 'street_dark', speaker: '夜见涟', portrait: 'base',
      text: '「不需要」？……你知不知道，再过几天，这些人就会为你的死而庆祝。', next: 'c3_08'
    },
    c3_07c: {
      bg: 'street_dark', speaker: '夜见涟', portrait: 'yandere',
      text: '怕我了？……也好。至少你不会再像那些蠢货一样，把刀口对准自己唯一的依靠。', next: 'c3_08'
    },
    c3_08: {
      bg: 'street_dark', speaker: '旁白',
      text: '当晚，你们在一间废弃的民居里发现了失踪者的痕迹——墙上用血写着一行字：「绯月将噬巫女之血」。',
      next: 'c3_09'
    },
    c3_09: {
      bg: 'temple_red', speaker: '夜见涟', portrait: 'base',
      text: '「蚀」在提前躁动。它嗅到了你的血。……祭典，恐怕等不到六十年后的那天了。',
      next: 'c3_10'
    },
    c3_10: {
      bg: 'temple_red', speaker: '旁白',
      text: '他转过身，红瞳里映着跳动的火光，那表情你读不懂——像是决绝，又像是某种深沉的恐惧。',
      next: 'c3_11'
    },
    c3_11: {
      bg: 'temple_red', type: 'choice',
      text: '你握住他的手臂，问……',
      options: [
        { label: '「涟，你在害怕什么？」', eff: { x: 10, m: 4, l: 4 }, goto: 'c3_12a' },
        { label: '「我们还有时间，对吧？」', eff: { x: 4, m: 10, l: 4 }, goto: 'c3_12b' },
        { label: '（什么也没问，只是握得更紧了些）', eff: { x: 4, m: 4, l: 10 }, goto: 'c3_12c' }
      ]
    },
    c3_12a: {
      bg: 'temple_red', speaker: '夜见涟', portrait: 'base',
      text: '怕……这一次，我会下不了手。这才是最大的麻烦。', next: 'c4_01'
    },
    c3_12b: {
      bg: 'temple_red', speaker: '夜见涟', portrait: 'base',
      text: '时间？……时间从来不站在我们这边。它只负责把人推向既定的结局。', next: 'c4_01'
    },
    c3_12c: {
      bg: 'temple_red', speaker: '夜见涟', portrait: 'base',
      text: '……别这样。……你这样，我会忘了自己该做什么。', next: 'c4_01'
    },

    /* ================= 第四章 · 前世的碎片 ================= */
    c4_01: {
      chapter: '第四章 · 前世的碎片', bg: 'dream', speaker: '旁白',
      text: '那夜，你做了一个梦。梦里，你站在漫天绯月之下，身着一袭古老的巫女长袍。',
      next: 'c4_02'
    },
    c4_02: {
      bg: 'dream', speaker: '夜见涟', portrait: 'smile',
      text: '……你又来了。这一次，你穿的是白色的那件。',
      next: 'c4_03'
    },
    c4_03: {
      bg: 'dream', speaker: '旁白（梦中的你）',
      text: '梦里的你开口，声音却不是你的——「涟，这一次，别再让我忘记你了。」',
      next: 'c4_04'
    },
    c4_04: {
      bg: 'dream', speaker: '夜见涟', portrait: 'yandere',
      text: '遗忘是恩赐。记住一切的，只有我一个人。……你根本不知道，那有多痛。',
      next: 'c4_05'
    },
    c4_05: {
      bg: 'dream', speaker: '旁白',
      text: '画面破碎。你看见另一个「自己」倒在血泊里，而他就跪在旁边，双手沾满她的血。',
      next: 'c4_06'
    },
    c4_06: {
      bg: 'dream', type: 'choice',
      text: '梦中，你想……',
      options: [
        { label: '「下辈子，我要你先找到我。」', eff: { x: 10, m: 4, l: 4 }, goto: 'c4_07a' },
        { label: '「你不是恶魔，涟。你只是一直在独自承受。」', eff: { x: 4, m: 10, l: 4 }, goto: 'c4_07b' },
        { label: '（上前抱住他沾满血的双臂）', eff: { x: 4, m: 4, l: 10 }, goto: 'c4_07c' }
      ]
    },
    c4_07a: {
      bg: 'dream', speaker: '夜见涟', portrait: 'smile',
      text: '……好。不管轮回多少次，我都会先找到你。这是我唯一能许下的、不假的诺言。', next: 'c4_08'
    },
    c4_07b: {
      bg: 'dream', speaker: '夜见涟', portrait: 'base',
      text: '独自承受？……呵，你说得轻巧。这份罪，本不该由你来背。', next: 'c4_08'
    },
    c4_07c: {
      bg: 'dream', speaker: '夜见涟', portrait: 'yandere',
      text: '别抱我……我身上全是血，是她们的、也是你的。……你迟早也会变成这样。', next: 'c4_08'
    },
    c4_08: {
      bg: 'dream', speaker: '旁白',
      text: '你从梦中惊醒，脸上满是泪痕。窗外，绯月比昨夜更红了。',
      next: 'c4_09'
    },
    c4_09: {
      bg: 'temple', speaker: '夜见涟', portrait: 'base',
      text: '你哭了。……梦见什么了？',
      next: 'c4_10'
    },
    c4_10: {
      bg: 'temple', type: 'choice',
      text: '你……',
      options: [
        { label: '「梦见了我们。很久以前的我们。」', eff: { x: 10, m: 4, l: 4 }, goto: 'c4_11a' },
        { label: '（摇头，把脸埋进枕头里）', eff: { x: 4, m: 10, l: 4 }, goto: 'c4_11b' },
        { label: '「涟，我们逃走吧。离开这座神社。」', eff: { x: 4, m: 4, l: 10, curse: 1 }, goto: 'c4_11c' }
      ]
    },
    c4_11a: {
      bg: 'temple', speaker: '夜见涟', portrait: 'base',
      text: '……那不是梦，是记忆。属于她的，也属于你的。……别哭，巫女。你的眼泪，我承受不起。', next: 'c5_01'
    },
    c4_11b: {
      bg: 'temple', speaker: '夜见涟', portrait: 'base',
      text: '（在床边坐下，沉默良久）……我会在这儿。就算你哭到天亮，我也哪儿都不去。', next: 'c5_01'
    },
    c4_11c: {
      bg: 'temple', speaker: '夜见涟', portrait: 'yandere',
      text: '逃？……你以为我没想过吗？（他低声笑了）可你知道后果——「蚀」会追到你天涯海角，把你也变成……那些东西。', next: 'c5_01'
    },

    /* ================= 第五章 · 血月祭典 ================= */
    c5_01: {
      chapter: '第五章 · 血月祭典', bg: 'moon', speaker: '旁白',
      text: '祭典提前到来了。整座晦夜镇灯火通明，红色的灯笼铺满了街道，可每个人的脸上都没有笑意。',
      next: 'c5_02'
    },
    c5_02: {
      bg: 'moon', speaker: '夜见涟', portrait: 'base',
      text: '今晚，绯月会满盈。「蚀」将破封而出。而我……必须在它碰到你之前，完成仪式。',
      next: 'c5_03'
    },
    c5_03: {
      bg: 'moon', speaker: '旁白',
      text: '他牵起你的手，冰凉的指尖微微颤抖——这是你第一次见他颤抖。',
      next: 'c5_04'
    },
    c5_04: {
      bg: 'moon', speaker: '夜见涟', portrait: 'base',
      text: '{name}，可以的吧？……把你的命，交给我。让我用最不痛的方式……',
      next: 'c5_05'
    },
    c5_05: {
      bg: 'temple_red', type: 'choice',
      text: '仪式即将开始。你的选择是——',
      options: [
        { label: '「我相信你。涟，动手吧。」', eff: { x: 10, m: 4, l: 4 }, goto: 'c5_06a' },
        { label: '「等一下！我想……再看你一眼。」', eff: { x: 4, m: 4, l: 10 }, goto: 'c5_06b' },
        { label: '（挣脱他的手，向反方向跑去）', eff: { x: 4, m: 10, l: 4, curse: 2 }, goto: 'judgeDeath1' }
      ]
    },
    c5_06a: {
      bg: 'temple_red', speaker: '夜见涟', portrait: 'yandere',
      text: '……你比我想的还要听话。（他的手颤抖得更厉害了）……闭眼，别看。', next: 'c5_07'
    },
    c5_06b: {
      bg: 'temple_red', speaker: '夜见涟', portrait: 'base',
      text: '…………（他松开了手，红瞳里有某种东西碎掉了）……那就看吧。看个够。', next: 'c5_07'
    },
    judgeDeath1: {
      type: 'judgeDeath', bg: 'abyss',
      next: 'c5_07', death: 'end_death_01'
    },
    c5_07: {
      bg: 'abyss', speaker: '旁白',
      text: '就在这时，大地剧烈震动。绯月骤然裂开一道缝隙——「蚀」，提前降临了。',
      next: 'c5_08'
    },
    c5_08: {
      bg: 'abyss', speaker: '夜见涟', portrait: 'yandere',
      text: '该死……比预想的早了。（他将你护在身后，黑发在狂风中飞舞）别离开我半步！',
      next: 'c5_09'
    },
    c5_09: {
      bg: 'abyss', speaker: '旁白',
      text: '黑色的触手从地面钻出，空气中弥漫着腐败的气息。你看见有人被拖入阴影，连惨叫都没来得及发出。',
      next: 'c5_10'
    },
    c5_10: {
      bg: 'abyss', type: 'choice',
      text: '混乱中，你……',
      options: [
        { label: '「涟！我们一起想办法！」', eff: { x: 10, m: 4, l: 4 }, goto: 'c5_11a' },
        { label: '（紧紧抓住他的衣角，绝不松手）', eff: { x: 4, m: 10, l: 4 }, goto: 'c5_11b' },
        { label: '「用我的血，现在就封印它！」', eff: { x: 4, m: 4, l: 10, curse: 1 }, goto: 'c5_11c' }
      ]
    },
    c5_11a: {
      bg: 'abyss', speaker: '夜见涟', portrait: 'base',
      text: '「一起」？（他怔了一瞬，随即露出近乎绝望的笑）……你知道你在说什么吗？', next: 'c6_01'
    },
    c5_11b: {
      bg: 'abyss', speaker: '夜见涟', portrait: 'base',
      text: '抓紧了。……就算被拖进深渊，我也绝不会放开你的手。', next: 'c6_01'
    },
    c5_11c: {
      bg: 'abyss', speaker: '夜见涟', portrait: 'yandere',
      text: '你疯了？！你的血只会让它更兴奋——（他一把将你拉回怀里）别逞强！', next: 'c6_01'
    },

    /* ================= 第六章 · 深渊真相 ================= */
    c6_01: {
      chapter: '终章 · 深渊的真相', bg: 'abyss', speaker: '旁白',
      text: '你们跌入了绯月的裂隙。这里没有天，没有地，只有无尽的红与黑，以及无数游荡的、前代巫女的残影。',
      next: 'c6_02'
    },
    c6_02: {
      bg: 'abyss', speaker: '旁白',
      text: '那些残影围着你，轻声呢喃着同一句话：「逃不掉的……谁都逃不掉……」',
      next: 'c6_03'
    },
    c6_03: {
      bg: 'abyss', speaker: '夜见涟', portrait: 'yandere',
      text: '别听它们的。它们只是执念的回声。……真正的诅咒，是我。',
      next: 'c6_04'
    },
    c6_04: {
      bg: 'abyss', speaker: '夜见涟', portrait: 'base',
      text: '我本是封印的守护者。可数百年前，我犯了罪——我爱上了第一代巫女。从那以后，每一次封印，我都……下不了手。于是诅咒转移到了你们身上，每一次都要经历更痛苦的死法。',
      next: 'c6_05'
    },
    c6_05: {
      bg: 'abyss', speaker: '夜见涟', portrait: 'base',
      text: '七十七次。我亲手杀了七十六个「你」。每一次都记得清清楚楚。这就是我必须坦白的真相。',
      next: 'c6_06'
    },
    c6_06: {
      bg: 'abyss', type: 'choice',
      text: '听完这一切，你……',
      options: [
        { label: '「这不是你的错。别再一个人背负了。」', eff: { x: 10, m: 4, l: 4 }, goto: 'c6_07a' },
        { label: '「所以……你其实一直在等着被人阻止，对吗？」', eff: { x: 4, m: 10, l: 4 }, goto: 'c6_07b' },
        { label: '（走上前，覆住他沾满血痕的手）', eff: { x: 4, m: 4, l: 10 }, goto: 'c6_07c' }
      ]
    },
    c6_07a: {
      bg: 'abyss', speaker: '夜见涟', portrait: 'base',
      text: '不是我的错？……呵，那要谁来承担？你吗？（他红着眼，几乎是在乞求）……别，别做那种傻事。', next: 'c6_08'
    },
    c6_07b: {
      bg: 'abyss', speaker: '夜见涟', portrait: 'yandere',
      text: '……你很聪明。聪明到让我害怕。是的，我等了七十七年，等一个能让我停手的理由。', next: 'c6_08'
    },
    c6_07c: {
      bg: 'abyss', speaker: '夜见涟', portrait: 'base',
      text: '……你的手，好暖。我已经……记不清上一次碰到温暖的东西，是什么时候了。', next: 'c6_08'
    },
    c6_08: {
      bg: 'abyss', speaker: '旁白',
      text: '深渊开始崩塌。「蚀」的核心就在眼前——那是一颗跳动的、巨大的、绯红色的心。',
      next: 'c6_09'
    },
    c6_09: {
      bg: 'abyss', speaker: '夜见涟', portrait: 'base',
      text: '现在，最后的抉择。你可以像历代巫女一样，用血完成封印——那样你能救所有人，但你会死，而我会继续这无尽的轮回。',
      next: 'c6_10'
    },
    c6_10: {
      bg: 'abyss', speaker: '夜见涟', portrait: 'base',
      text: '或者……和我一起，把「蚀」连同诅咒本身，彻底摧毁。代价未知，可能是永生永世的纠缠，也可能……我们都会消失。',
      next: 'c6_11'
    },
    c6_11: {
      bg: 'abyss', type: 'choice',
      text: '你做出最终的选择——',
      options: [
        { label: '「我们一起。就算消失，也要一起。」', eff: { x: 12, m: 12, l: 12 }, goto: 'judge' },
        { label: '「让我来牺牲。至少，让你自由。」', eff: { x: 6, m: 12, l: 6 }, goto: 'judge' },
        { label: '「我怕……我还没有活够。」', eff: { x: 4, m: 4, l: 4, curse: 1 }, goto: 'judge' }
      ]
    },

    /* ================= 结局判定 ================= */
    judge: {
      type: 'judge', bg: 'abyss'
    },

    /* --- True End：攻略成功 --- */
    end_true_01: {
      chapter: '真结局 · 绯月之下', bg: 'moon', speaker: '旁白',
      text: '你握住他的手，与那颗绯红之心一同，纵身跃入深渊的最深处。',
      next: 'end_true_02'
    },
    end_true_02: {
      bg: 'moon', speaker: '夜见涟', portrait: 'yandere',
      text: '……你真的来了。（他笑了，那笑容里有泪）也好。这一次，我不放手了。',
      next: 'end_true_03'
    },
    end_true_03: {
      bg: 'moon', speaker: '旁白',
      text: '光芒吞没了你们。绯月一寸寸碎裂，化作漫天的红色花瓣，纷纷扬扬地落下。',
      next: 'end_true_04'
    },
    end_true_04: {
      bg: 'dream', speaker: '旁白',
      text: '诅咒消失了。「蚀」消失了。而你和夜见涟——获得了本不该属于你们的、名为「未来」的东西。',
      next: 'end_true_05'
    },
    end_true_05: {
      bg: 'temple', speaker: '夜见涟', portrait: 'smile',
      text: '{name}。谢谢你……找到了我。这一次，换我来记得你，一辈子，都记得。', ending: 'success'
    },

    /* --- Bad End：攻略失败 --- */
    end_fail_01: {
      chapter: '结局 · 未尽的轮回', bg: 'temple_red', speaker: '旁白',
      text: '你选择了牺牲。仪式完成，绯月退去，城镇得救了。',
      next: 'end_fail_02'
    },
    end_fail_02: {
      bg: 'temple_red', speaker: '旁白',
      text: '而在那之前，你看着夜见涟——他站在你身后，红瞳里是你从未见过的空洞。',
      next: 'end_fail_03'
    },
    end_fail_03: {
      bg: 'temple_red', speaker: '夜见涟', portrait: 'base',
      text: '……再见。不，不该说再见。因为下一次，我还会亲手……（他的声音哽住了）',
      next: 'end_fail_04'
    },
    end_fail_04: {
      bg: 'ruins_dark', speaker: '旁白',
      text: '你的意识渐渐模糊。最后看到的，是他跪在你身旁，握着你冰冷的手，无声地落泪。',
      next: 'end_fail_05'
    },
    end_fail_05: {
      bg: 'ruins_dark', speaker: '旁白',
      text: '第七十七代星巫女，就此落幕。而夜见涟，将带着这份新的记忆，走向第七十八次轮回。', ending: 'fail'
    },

    /* --- Dead End：死亡结局 --- */
    end_death_01: {
      chapter: '死之结局 · 蚀的盛宴', bg: 'abyss', speaker: '旁白',
      text: '你退向深渊的更深处。那里，是「蚀」的巢穴——无数扭曲的面孔在黑暗中朝你伸出手。',
      next: 'end_death_02'
    },
    end_death_02: {
      bg: 'abyss', speaker: '夜见涟', portrait: 'yandere',
      text: '不——！（他想冲过来，却被黑色的触手死死缠住）{name}！回来！我命令你回来！',
      next: 'end_death_03'
    },
    end_death_03: {
      bg: 'abyss', speaker: '旁白',
      text: '冰凉的触手缠上你的脚踝，一点一点，将你拖入那片腥臭的黑暗。你甚至来不及尖叫。',
      next: 'end_death_04'
    },
    end_death_04: {
      bg: 'abyss', speaker: '旁白',
      text: '「蚀」发出了满足的低语。而在很远的地方，夜见涟的红瞳里，有什么东西永远地熄灭了。',
      next: 'end_death_05'
    },
    end_death_05: {
      bg: 'abyss', speaker: '旁白',
      text: '——你死了。这一次，连转世的机会都没有。', ending: 'death'
    }
  }
};

if (typeof module !== 'undefined' && module.exports) module.exports = STORY;
