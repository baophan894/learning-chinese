export interface MenuDish {
  id: string;
  hanzi: string;
  pinyin: string;
  meaning: string;
  emoji: string;
  price: number;
  unlockCost: number;
  xpReward: number;
  minShopLevel: number;
}

export interface ShopUpgrade {
  id: string;
  name: string;
  hanziTitle: string;
  description: string;
  effectText: string;
  cost: number;
  levelRequired: number;
  icon: string;
  category: "kitchen" | "decor" | "marketing";
}

export interface CustomerScenario {
  id: string;
  customerName: string;
  customerRole: string;
  avatar: string;
  isVip?: boolean;
  hanziLine: string;
  pinyinLine: string;
  viMeaning: string;
  promptQuestion: string;
  options: {
    hanzi: string;
    pinyin: string;
    meaning: string;
    isCorrect: boolean;
  }[];
  requiredDishId?: string;
  tipCoins: number;
  xp: number;
}

export interface DailyQuest {
  id: string;
  title: string;
  description: string;
  target: number;
  metric: "customersServed" | "gamesPlayed" | "wordsMastered" | "coinsEarned";
  rewardCoins: number;
  rewardGems: number;
}

export const SHOP_TIERS = [
  {
    level: 1,
    name: "Xe Đẩy Bánh Bao",
    hanzi: "包子小摊",
    minRep: 0,
    badge: "🏮",
    accent: "from-amber-500/20 to-orange-600/10",
  },
  {
    level: 2,
    name: "Quán Mì Gia Truyền",
    hanzi: "老字号面馆",
    minRep: 120,
    badge: "🍜",
    accent: "from-emerald-500/20 to-teal-600/10",
  },
  {
    level: 3,
    name: "Tiệm Trà & Dimsum",
    hanzi: "港式茶楼",
    minRep: 320,
    badge: "🧋",
    accent: "from-rose-500/20 to-amber-500/10",
  },
  {
    level: 4,
    name: "Nhà Hàng Hoàng Gia",
    hanzi: "御膳美食阁",
    minRep: 650,
    badge: "🏯",
    accent: "from-purple-500/20 to-amber-500/15",
  },
  {
    level: 5,
    name: "Đại Tửu Lầu Phố Tàu",
    hanzi: "唐人街大酒楼",
    minRep: 1200,
    badge: "🐉",
    accent: "from-yellow-400/25 to-red-600/15",
  },
];

export const MENU_DISHES: MenuDish[] = [
  {
    id: "baozi",
    hanzi: "热包子",
    pinyin: "rè bāozi",
    meaning: "Bánh bao nóng",
    emoji: "🥟",
    price: 25,
    unlockCost: 0,
    xpReward: 15,
    minShopLevel: 1,
  },
  {
    id: "cha",
    hanzi: "热茶",
    pinyin: "rè chá",
    meaning: "Trà nóng",
    emoji: "🍵",
    price: 20,
    unlockCost: 0,
    xpReward: 12,
    minShopLevel: 1,
  },
  {
    id: "miantiao",
    hanzi: "牛肉拉面",
    pinyin: "niúròu lāmiàn",
    meaning: "Mì kéo tay bò",
    emoji: "🍜",
    price: 45,
    unlockCost: 90,
    xpReward: 25,
    minShopLevel: 1,
  },
  {
    id: "jiaozi",
    hanzi: "饺子",
    pinyin: "jiǎozi",
    meaning: "Sủi cảo",
    emoji: "🥟",
    price: 40,
    unlockCost: 130,
    xpReward: 22,
    minShopLevel: 2,
  },
  {
    id: "naicha",
    hanzi: "冰奶茶",
    pinyin: "bīng nǎichá",
    meaning: "Trà sữa đá",
    emoji: "🧋",
    price: 55,
    unlockCost: 180,
    xpReward: 30,
    minShopLevel: 2,
  },
  {
    id: "kaoya",
    hanzi: "北京烤鸭",
    pinyin: "Běijīng kǎoyā",
    meaning: "Vịt quay Bắc Kinh",
    emoji: "🍗",
    price: 95,
    unlockCost: 320,
    xpReward: 45,
    minShopLevel: 3,
  },
  {
    id: "huoguo",
    hanzi: "麻辣火锅",
    pinyin: "málà huǒguō",
    meaning: "Lẩu Tứ Xuyên",
    emoji: "🍲",
    price: 130,
    unlockCost: 500,
    xpReward: 60,
    minShopLevel: 4,
  },
];

export const SHOP_UPGRADES: ShopUpgrade[] = [
  {
    id: "lanterns",
    name: "Đèn Lồng Đỏ May Mắn",
    hanziTitle: "大红灯笼",
    description: "Treo đèn lồng rực rỡ trước cửa quán, thu hút khách qua đường.",
    effectText: "+15% Tiền Xu mỗi đơn hàng",
    cost: 80,
    levelRequired: 1,
    icon: "🏮",
    category: "decor",
  },
  {
    id: "steamer",
    name: "Nồi Hấp Tre Siêu Tốc",
    hanziTitle: "竹蒸笼",
    description: "Nhận thêm tiền boa khi phục vụ đúng mà không xem nghĩa.",
    effectText: "+5 xu tiền boa mỗi đơn",
    cost: 120,
    levelRequired: 1,
    icon: "♨️",
    category: "kitchen",
  },
  {
    id: "neon_sign",
    name: "Biển Hiệu Neon Phố Tàu",
    hanziTitle: "霓虹招牌",
    description: "Biển hiệu nổi bật ban đêm, thu hút thêm khách VIP.",
    effectText: "Tỷ lệ VIP tăng từ 40% lên 65%",
    cost: 220,
    levelRequired: 2,
    icon: "✨",
    category: "marketing",
  },
  {
    id: "tea_table",
    name: "Bộ bàn trà gỗ hồng mộc",
    hanziTitle: "红木茶桌",
    description: "Chỗ ngồi sang trọng khiến thực khách sẵn sàng trả giá cao.",
    effectText: "+25% Tiền Xu & +10 Danh tiếng/đơn",
    cost: 350,
    levelRequired: 2,
    icon: "🪑",
    category: "decor",
  },
  {
    id: "master_wok",
    name: "Chảo Gang Sư Phụ",
    hanziTitle: "大师铁锅",
    description: "Tăng thu nhập và kinh nghiệm khi bán hàng.",
    effectText: "+35% XP & +20% Tiền Xu",
    cost: 520,
    levelRequired: 3,
    icon: "🔥",
    category: "kitchen",
  },
];

export const CUSTOMER_SCENARIOS: CustomerScenario[] = [
  {
    id: "c1",
    customerName: "Tiểu Minh (小明)",
    customerRole: "Sinh viên đại học",
    avatar: "🧑‍🎓",
    hanziLine: "老板你好！我要两个包子，多少钱？",
    pinyinLine: "Lǎobǎn nǐhǎo! Wǒ yào liǎng gè bāozi, duōshao qián?",
    viMeaning: "Chủ quán ơi chào bạn! Cho mình 2 cái bánh bao, bao nhiêu tiền vậy?",
    promptQuestion: "Khách muốn mua 2 bánh bao và hỏi giá. Bạn đáp thế nào cho đúng?",
    requiredDishId: "baozi",
    options: [
      { hanzi: "一共二十块钱，请慢用！", pinyin: "Yígòng èrshí kuài qián, qǐng mànyòng!", meaning: "Tổng cộng 20 tệ, chúc ngon miệng!", isCorrect: true },
      { hanzi: "再见，明天见！", pinyin: "Zàijiàn, míngtiān jiàn!", meaning: "Tạm biệt, hẹn ngày mai!", isCorrect: false },
      { hanzi: "我不喜欢吃鱼。", pinyin: "Wǒ bù xǐhuan chī yú.", meaning: "Tôi không thích ăn cá.", isCorrect: false },
    ],
    tipCoins: 30,
    xp: 20,
  },
  {
    id: "c2",
    customerName: "Cô Lan (兰阿姨)",
    customerRole: "Hàng xóm thân thiết",
    avatar: "👩🏻‍🌾",
    hanziLine: "今天好冷啊，请给我一杯热茶！",
    pinyinLine: "Jīntiān hǎo lěng a, qǐng gěi wǒ yì bēi rè chá!",
    viMeaning: "Hôm nay lạnh quá, làm ơn cho tôi một ly trà nóng!",
    promptQuestion: "Chọn món đúng chữ Hán mà cô Lan vừa gọi:",
    requiredDishId: "cha",
    options: [
      { hanzi: "好的，这是您的热茶！", pinyin: "Hǎo de, zhè shì nín de rè chá!", meaning: "Vâng ạ, đây là trà nóng của cô!", isCorrect: true },
      { hanzi: "好的，这是您的冰水！", pinyin: "Hǎo de, zhè shì nín de bīng shuǐ!", meaning: "Vâng, đây là nước đá của cô!", isCorrect: false },
      { hanzi: "我们没有菜单。", pinyin: "Wǒmen méiyǒu càidān.", meaning: "Chúng tôi không có thực đơn.", isCorrect: false },
    ],
    tipCoins: 28,
    xp: 18,
  },
  {
    id: "c3",
    customerName: "Anh Hùng (大雄)",
    customerRole: "Nhân viên văn phòng",
    avatar: "🧑🏻‍💼",
    hanziLine: "老板，给我来一碗牛肉面，不要辣！",
    pinyinLine: "Lǎobǎn, gěi wǒ lái yì wǎn niúròu miàn, bú yào là!",
    viMeaning: "Ông chủ, cho tôi 1 tô mì bò, không cay nhé!",
    promptQuestion: "Khách dặn '不要辣' nghĩa là gì và bạn xác nhận sao?",
    requiredDishId: "miantiao",
    options: [
      { hanzi: "明白！一碗牛肉面，不放辣。", pinyin: "Míngbai! Yì wǎn niúròu miàn, bú fàng là.", meaning: "Rõ rồi! 1 tô mì bò, không bỏ ớt cay.", isCorrect: true },
      { hanzi: "好的，加很多辣！", pinyin: "Hǎo de, jiā hěn duō là!", meaning: "Vâng, thêm thật nhiều cay!", isCorrect: false },
      { hanzi: "这是米饭，不是面条。", pinyin: "Zhè shì mǐfàn, bú shì miàntiáo.", meaning: "Đây là cơm trắng, không phải mì.", isCorrect: false },
    ],
    tipCoins: 45,
    xp: 26,
  },
  {
    id: "c4",
    customerName: "Tiểu Mỹ (小美)",
    customerRole: "Food Blogger",
    avatar: "👩🏻‍🎤",
    isVip: true,
    hanziLine: "听说你们的冰奶茶很好喝，请帮我拿菜单！",
    pinyinLine: "Tīngshuō nǐmen de bīng nǎichá hěn hǎohē, qǐng bāng wǒ ná càidān!",
    viMeaning: "Nghe nói trà sữa đá quán bạn ngon lắm, cho mình xin thực đơn nhé!",
    promptQuestion: "Khách VIP muốn xem thực đơn (菜单) và gọi trà sữa đá. Bạn trả lời:",
    requiredDishId: "naicha",
    options: [
      { hanzi: "欢迎光临！这是菜单，请看！", pinyin: "Huānyíng guānglín! Zhè shì càidān, qǐng kàn!", meaning: "Chào mừng quý khách! Đây là thực đơn, mời xem!", isCorrect: true },
      { hanzi: "太贵了，不卖！", pinyin: "Tài guì le, bú mài!", meaning: "Đắt quá, không bán!", isCorrect: false },
      { hanzi: "现在买单吗？", pinyin: "Xiànzài mǎidān ma?", meaning: "Bây giờ tính tiền luôn à?", isCorrect: false },
    ],
    tipCoins: 75,
    xp: 40,
  },
  {
    id: "c5",
    customerName: "Ông Trương (张先生)",
    customerRole: "Thương nhân Phố Tàu",
    avatar: "🧔🏻",
    isVip: true,
    hanziLine: "太好吃了！老板，我要买单！",
    pinyinLine: "Tài hǎochī le! Lǎobǎn, wǒ yào mǎidān!",
    viMeaning: "Ngon quá đi mất! Ông chủ ơi, cho tôi tính tiền!",
    promptQuestion: "Ông Trương khen ngon và gọi '买单' (tính tiền). Bạn đáp lịch sự:",
    options: [
      { hanzi: "谢谢您！欢迎下次再来！", pinyin: "Xièxie nín! Huānyíng xià cì zài lái!", meaning: "Cảm ơn ngài! Hoan nghênh lần sau lại ghé!", isCorrect: true },
      { hanzi: "请问您吃什么？", pinyin: "Qǐngwèn nín chī shénme?", meaning: "Xin hỏi ngài ăn gì?", isCorrect: false },
      { hanzi: "我不认识你。", pinyin: "Wǒ bú rènshi nǐ.", meaning: "Tôi không quen bạn.", isCorrect: false },
    ],
    tipCoins: 65,
    xp: 35,
  },
  {
    id: "c6",
    customerName: "Chị Linh (琳琳)",
    customerRole: "Khách du lịch",
    avatar: "👧🏻",
    hanziLine: "请问，你们这里有饺子吗？",
    pinyinLine: "Qǐngwèn, nǐmen zhèlǐ yǒu jiǎozi ma?",
    viMeaning: "Xin hỏi, ở đây quán mình có bán sủi cảo không ạ?",
    promptQuestion: "Khách hỏi quán có '饺子' (sủi cảo) không. Bạn trả lời:",
    requiredDishId: "jiaozi",
    options: [
      { hanzi: "有啊！我们的饺子非常好吃！", pinyin: "Yǒu a! Wǒmen de jiǎozi fēicháng hǎochī!", meaning: "Có chứ! Sủi cảo của quán tôi cực kỳ ngon!", isCorrect: true },
      { hanzi: "没有，只有烤鸭。", pinyin: "Méiyǒu, zhǐyǒu kǎoyā.", meaning: "Không có, chỉ có vịt quay.", isCorrect: false },
      { hanzi: "今天不营业。", pinyin: "Jīntiān bù yíngyè.", meaning: "Hôm nay không mở cửa.", isCorrect: false },
    ],
    tipCoins: 38,
    xp: 22,
  },
  {
    id: "c7",
    customerName: "Chú Vương (王大爷)",
    customerRole: "Thực khách sành ăn",
    avatar: "👴🏻",
    isVip: true,
    hanziLine: "我想点北京烤鸭，可以便宜一点吗？",
    pinyinLine: "Wǒ xiǎng diǎn Běijīng kǎoyā, kěyǐ piányi yìdiǎn ma?",
    viMeaning: "Tôi muốn gọi vịt quay Bắc Kinh, có thể bớt giá một chút được không?",
    promptQuestion: "Chú Vương hỏi mặc cả '便宜一点' (rẻ một chút). Bạn đáp khéo léo:",
    requiredDishId: "kaoya",
    options: [
      { hanzi: "没问题！给您打九折，谢谢！", pinyin: "Méi wèntí! Gěi nín dǎ jiǔ zhé, xièxie!", meaning: "Không vấn đề! Giảm giá 10% cho chú, cảm ơn!", isCorrect: true },
      { hanzi: "不行，很贵！", pinyin: "Bù xíng, hěn guì!", meaning: "Không được, đắt lắm!", isCorrect: false },
      { hanzi: "请给我钱。", pinyin: "Qǐng gěi wǒ qián.", meaning: "Làm ơn đưa tiền cho tôi.", isCorrect: false },
    ],
    tipCoins: 90,
    xp: 48,
  },
];

export const DAILY_QUESTS: DailyQuest[] = [
  {
    id: "q_serve_5",
    title: "Đón khách nhiệt tình",
    description: "Phục vụ thành công 5 lượt khách tại quán",
    target: 5,
    metric: "customersServed",
    rewardCoins: 100,
    rewardGems: 5,
  },
  {
    id: "q_games_2",
    title: "Cao thủ luyện Hán tự",
    description: "Hoàn thành 2 ván bất kỳ ở quán trà",
    target: 2,
    metric: "gamesPlayed",
    rewardCoins: 120,
    rewardGems: 8,
  },
  {
    id: "q_words_6",
    title: "Trí nhớ siêu phàm",
    description: "Ôn 6 từ khác nhau trong sổ từ, cửa tiệm hoặc ở chợ",
    target: 6,
    metric: "wordsMastered",
    rewardCoins: 90,
    rewardGems: 6,
  },
  {
    id: "q_coins_250",
    title: "Ông chủ Phố Tàu",
    description: "Kiếm tổng cộng 250 Xu vàng hôm nay",
    target: 250,
    metric: "coinsEarned",
    rewardCoins: 150,
    rewardGems: 10,
  },
];
