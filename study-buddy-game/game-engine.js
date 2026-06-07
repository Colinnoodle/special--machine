/**
 * 虚拟宠物养成游戏 - 核心引擎
 * 纯JavaScript实现，无框架依赖
 * 所有注释使用中文
 */

// ============================================================
// 第1部分：游戏数据定义模块 (GameData)
// ============================================================

const GameData = {
  // 宠物类型定义
  PET_TYPES: {
    dragon: {
      name: '小火龙',
      element: '火',
      baseStats: { attack: 12, defense: 8, speed: 10, hp: 100 },
      trait: '热情勇敢',
      desc: '火焰专注：学习时间延长10%',
      emoji: '🐉'
    },
    cat: {
      name: '小奶猫',
      element: '风',
      baseStats: { attack: 10, defense: 10, speed: 14, hp: 90 },
      trait: '聪明敏捷',
      desc: '灵巧学习：任务完成速度+15%',
      emoji: '🐱'
    },
    dog: {
      name: '小奶狗',
      element: '地',
      baseStats: { attack: 8, defense: 14, speed: 9, hp: 120 },
      trait: '忠诚勤奋',
      desc: '坚持不懈：连续学习奖励翻倍',
      emoji: '🐶'
    }
  },

  // 进化阶段
  EVOLUTION_STAGES: [
    { name: '幼年期', levelReq: 1, statMultiplier: 1.0, title: '宝宝' },
    { name: '成长期', levelReq: 10, statMultiplier: 1.2, title: '少年' },
    { name: '成熟期', levelReq: 25, statMultiplier: 1.5, title: '青年' },
    { name: '完全体', levelReq: 50, statMultiplier: 2.0, title: '精英' },
    { name: '传说级', levelReq: 80, statMultiplier: 2.5, title: '传说' }
  ],

  // 技能定义
  SKILLS: {
    // 学习辅助技能
    focus_boost: {
      id: 'focus_boost',
      name: '专注强化',
      desc: '提升学习效率，获得额外20%经验',
      effect: { expBonus: 0.2 },
      unlockLevel: 1,
      cooldown: 1800000, // 30分钟
      maxLevel: 5,
      type: 'study',
      levelBonus: { expBonus: 0.05 } // 每级额外+5%经验
    },
    knowledge_rain: {
      id: 'knowledge_rain',
      name: '知识之雨',
      desc: '完成任务后额外获得金币奖励',
      effect: { coinBonus: 0.3 },
      unlockLevel: 5,
      cooldown: 3600000, // 1小时
      maxLevel: 5,
      type: 'study',
      levelBonus: { coinBonus: 0.1 }
    },
    wisdom_light: {
      id: 'wisdom_light',
      name: '智慧之光',
      desc: '学习时宠物状态消耗减半',
      effect: { statusReduction: 0.5 },
      unlockLevel: 15,
      cooldown: 7200000, // 2小时
      maxLevel: 3,
      type: 'study',
      levelBonus: { statusReduction: 0.1 }
    },
    // 宠物强化技能
    energy_shield: {
      id: 'energy_shield',
      name: '能量护盾',
      desc: '减少状态衰减速度30%',
      effect: { decayReduction: 0.3 },
      unlockLevel: 8,
      cooldown: 14400000, // 4小时
      maxLevel: 3,
      type: 'buff',
      levelBonus: { decayReduction: 0.1 }
    },
    happy_aura: {
      id: 'happy_aura',
      name: '快乐光环',
      desc: '自动恢复快乐值，每小时+5',
      effect: { happinessRegen: 5 },
      unlockLevel: 12,
      cooldown: 10800000, // 3小时
      maxLevel: 3,
      type: 'buff',
      levelBonus: { happinessRegen: 3 }
    },
    // 小火龙专属技能
    dragon_breath: {
      id: 'dragon_breath',
      name: '龙息吐焰',
      desc: '火焰攻击，造成攻击力150%的伤害',
      effect: { damageMultiplier: 1.5, elementBonus: '火' },
      unlockLevel: 3,
      cooldown: 60000, // 1分钟
      maxLevel: 5,
      type: 'dragon',
      levelBonus: { damageMultiplier: 0.1 }
    },
    fire_shield: {
      id: 'fire_shield',
      name: '烈焰护甲',
      desc: '提升防御力30%，持续3回合',
      effect: { defenseBoost: 0.3, duration: 3 },
      unlockLevel: 15,
      cooldown: 120000, // 2分钟
      maxLevel: 3,
      type: 'dragon',
      levelBonus: { defenseBoost: 0.1 }
    },
    inferno: {
      id: 'inferno',
      name: '炼狱之火',
      desc: '终极火焰攻击，造成攻击力200%的伤害并灼烧敌人',
      effect: { damageMultiplier: 2.0, burn: true, elementBonus: '火' },
      unlockLevel: 30,
      cooldown: 180000, // 3分钟
      maxLevel: 3,
      type: 'dragon',
      levelBonus: { damageMultiplier: 0.2 }
    },
    // 小奶猫专属技能
    wind_blade: {
      id: 'wind_blade',
      name: '风之刃',
      desc: '风刃攻击，造成攻击力140%的伤害，有几率闪避',
      effect: { damageMultiplier: 1.4, dodgeChance: 0.2, elementBonus: '风' },
      unlockLevel: 3,
      cooldown: 50000, // 50秒
      maxLevel: 5,
      type: 'cat',
      levelBonus: { damageMultiplier: 0.1 }
    },
    shadow_step: {
      id: 'shadow_step',
      name: '暗影步',
      desc: '提升速度50%，下次攻击必定暴击',
      effect: { speedBoost: 0.5, critChance: 1.0 },
      unlockLevel: 15,
      cooldown: 90000, // 1分30秒
      maxLevel: 3,
      type: 'cat',
      levelBonus: { speedBoost: 0.1 }
    },
    storm_dance: {
      id: 'storm_dance',
      name: '风暴之舞',
      desc: '连续攻击3次，每次造成攻击力80%的伤害',
      effect: { hits: 3, damageMultiplier: 0.8, elementBonus: '风' },
      unlockLevel: 30,
      cooldown: 150000, // 2分30秒
      maxLevel: 3,
      type: 'cat',
      levelBonus: { damageMultiplier: 0.1 }
    },
    // 小奶狗专属技能
    earth_slam: {
      id: 'earth_slam',
      name: '大地猛击',
      desc: '地震攻击，造成攻击力160%的伤害，有几率眩晕',
      effect: { damageMultiplier: 1.6, stunChance: 0.25, elementBonus: '地' },
      unlockLevel: 3,
      cooldown: 70000, // 1分10秒
      maxLevel: 5,
      type: 'dog',
      levelBonus: { damageMultiplier: 0.1 }
    },
    iron_fortress: {
      id: 'iron_fortress',
      name: '钢铁堡垒',
      desc: '大幅提升防御力50%，持续2回合',
      effect: { defenseBoost: 0.5, duration: 2 },
      unlockLevel: 15,
      cooldown: 130000, // 2分10秒
      maxLevel: 3,
      type: 'dog',
      levelBonus: { defenseBoost: 0.15 }
    },
    terra_force: {
      id: 'terra_force',
      name: '大地之力',
      desc: '终极土系攻击，造成攻击力220%的伤害并恢复自身HP',
      effect: { damageMultiplier: 2.2, healPercent: 0.2, elementBonus: '地' },
      unlockLevel: 30,
      cooldown: 200000, // 3分20秒
      maxLevel: 3,
      type: 'dog',
      levelBonus: { damageMultiplier: 0.15 }
    }
  },

  // 学科定义
  SUBJECTS: {
    chinese: { name: '语文', icon: '📖', color: '#FF6B6B', expBonus: 1.0 },
    math: { name: '数学', icon: '🔢', color: '#4ECDC4', expBonus: 1.1 },
    english: { name: '英语', icon: '🔤', color: '#45B7D1', expBonus: 1.05 },
    science: { name: '科学', icon: '🔬', color: '#96CEB4', expBonus: 1.15 },
    art: { name: '艺术', icon: '🎨', color: '#FFEAA7', expBonus: 0.9 },
    custom: { name: '自定义', icon: '📝', color: '#DDA0DD', expBonus: 1.0 }
  },

  // 任务时长定义
  TASK_DURATIONS: {
    quick: { name: '快速', minutes: 15, baseCoins: 10, baseExp: 15, icon: '⚡' },
    normal: { name: '普通', minutes: 30, baseCoins: 25, baseExp: 35, icon: '📖' },
    focus: { name: '专注', minutes: 45, baseCoins: 45, baseExp: 60, icon: '🎯' },
    immersive: { name: '沉浸', minutes: 60, baseCoins: 70, baseExp: 100, icon: '🔥' },
    custom: { name: '自定义', minutes: 0, baseCoins: 0, baseExp: 0, icon: '⏱️', isCustom: true, minSeconds: 40 }
  },
  // 自定义时长奖励计算系数（每分钟）
  CUSTOM_REWARD_PER_MINUTE: {
    coins: 1.5,  // 每分钟1.5金币
    exp: 2.5     // 每分钟2.5经验
  },

  // 商店道具定义
  SHOP_ITEMS: {
    // 食物类
    normal_food: {
      id: 'normal_food', name: '普通食物', category: 'food',
      desc: '恢复20点饥饿值', price: 10, currency: 'coins',
      effect: { hunger: 20 }, icon: '🍞', rarity: 'common'
    },
    premium_food: {
      id: 'premium_food', name: '高级食物', category: 'food',
      desc: '恢复50点饥饿值和10点快乐值', price: 30, currency: 'coins',
      effect: { hunger: 50, happiness: 10 }, icon: '🍖', rarity: 'rare'
    },
    energy_drink: {
      id: 'energy_drink', name: '能量饮料', category: 'food',
      desc: '恢复40点精力值', price: 25, currency: 'coins',
      effect: { energy: 40 }, icon: '🥤', rarity: 'common'
    },
    // 玩具类
    happy_toy: {
      id: 'happy_toy', name: '快乐玩具', category: 'toy',
      desc: '增加30点快乐值', price: 20, currency: 'coins',
      effect: { happiness: 30 }, icon: '🧸', rarity: 'common'
    },
    // 药品类
    healing_potion: {
      id: 'healing_potion', name: '治疗药水', category: 'medicine',
      desc: '恢复30点健康值', price: 15, currency: 'coins',
      effect: { health: 30 }, icon: '💊', rarity: 'common'
    },
    exp_potion: {
      id: 'exp_potion', name: '经验药水', category: 'medicine',
      desc: '宠物获得100点额外经验', price: 50, currency: 'coins',
      effect: { exp: 100 }, icon: '✨', rarity: 'rare'
    },
    diamond_exp_potion: {
      id: 'diamond_exp_potion', name: '钻石经验药水', category: 'medicine',
      desc: '宠物获得500点额外经验', price: 5, currency: 'diamonds',
      effect: { exp: 500 }, icon: '💎', rarity: 'epic'
    },
    super_food: {
      id: 'super_food', name: '豪华食物', category: 'food',
      desc: '恢复全部饥饿值和20点快乐值', price: 5, currency: 'diamonds',
      effect: { hunger: 100, happiness: 20 }, icon: '👑', rarity: 'epic'
    }
  },

  // 成就定义
  ACHIEVEMENTS: {
    // 学习成就
    first_task: {
      id: 'first_task', name: '初学者', desc: '完成第一个学习任务',
      category: 'study', reward: { coins: 20, exp: 30 },
      condition: (state) => state.study.tasksCompleted >= 1
    },
    study_10: {
      id: 'study_10', name: '勤奋学生', desc: '完成10个学习任务',
      category: 'study', reward: { coins: 100, exp: 150 },
      condition: (state) => state.study.tasksCompleted >= 10
    },
    study_50: {
      id: 'study_50', name: '学霸之路', desc: '完成50个学习任务',
      category: 'study', reward: { coins: 500, exp: 800, diamonds: 3 },
      condition: (state) => state.study.tasksCompleted >= 50
    },
    study_hours: {
      id: 'study_hours', name: '时间大师', desc: '累计学习超过10小时',
      category: 'study', reward: { coins: 300, exp: 500 },
      condition: (state) => state.study.totalMinutes >= 600
    },
    perfect_5: {
      id: 'perfect_5', name: '完美主义者', desc: '完美完成5个任务',
      category: 'study', reward: { coins: 200, exp: 300 },
      condition: (state) => state.study.perfectTasks >= 5
    },
    // 宠物成就
    first_evolution: {
      id: 'first_evolution', name: '初次进化', desc: '宠物第一次进化',
      category: 'pet', reward: { coins: 150, exp: 200 },
      condition: (state) => state.pet.evolution >= 1
    },
    max_intimacy: {
      id: 'max_intimacy', name: '最佳伙伴', desc: '宠物亲密度达到100',
      category: 'pet', reward: { coins: 200, exp: 300, diamonds: 2 },
      condition: (state) => state.pet.intimacy >= 100
    },
    level_30: {
      id: 'level_30', name: '成长之星', desc: '宠物达到30级',
      category: 'pet', reward: { coins: 300, exp: 500, diamonds: 3 },
      condition: (state) => state.pet.level >= 30
    },
    level_50: {
      id: 'level_50', name: '精英宠物', desc: '宠物达到50级',
      category: 'pet', reward: { coins: 500, exp: 800, diamonds: 5 },
      condition: (state) => state.pet.level >= 50
    },
    all_skills: {
      id: 'all_skills', name: '技能大师', desc: '解锁宠物所有技能',
      category: 'pet', reward: { coins: 400, exp: 600, diamonds: 4 },
      condition: (state) => {
        const petType = state.pet.type;
        const typeSkills = Object.values(GameData.SKILLS).filter(
          s => s.type === petType || s.type === 'study' || s.type === 'buff'
        );
        return state.pet.skills.filter(sk => typeSkills.some(ts => ts.id === sk.id)).length >= typeSkills.length;
      }
    },
    // 特殊成就
    streak_7: {
      id: 'streak_7', name: '坚持不懈', desc: '连续签到7天',
      category: 'special', reward: { coins: 200, diamonds: 5 },
      condition: (state) => state.player.dailyStreak >= 7
    },
    streak_30: {
      id: 'streak_30', name: '月度之星', desc: '连续签到30天',
      category: 'special', reward: { coins: 1000, diamonds: 20 },
      condition: (state) => state.player.dailyStreak >= 30
    },
    battle_win_10: {
      id: 'battle_win_10', name: '对战新手', desc: '在对战中获胜10次',
      category: 'special', reward: { coins: 300, exp: 500 },
      condition: (state) => state.battle.wins >= 10
    },
    collector: {
      id: 'collector', name: '收藏家', desc: '拥有3只不同的宠物',
      category: 'special', reward: { coins: 500, diamonds: 10 },
      condition: (state) => state.inventory.pets.length >= 3
    }
  },

  // 小游戏数据定义
  MINI_GAMES: {
    memory: {
      id: 'memory',
      name: '记忆翻牌',
      desc: '翻开卡片找到配对，考验记忆力！',
      icon: '🃏',
      difficulty: {
        easy: { pairs: 4, gridSize: 4, timeLimit: 60, reward: { coins: 15, exp: 20 } },
        normal: { pairs: 6, gridSize: 4, timeLimit: 90, reward: { coins: 30, exp: 40 } },
        hard: { pairs: 8, gridSize: 4, timeLimit: 120, reward: { coins: 50, exp: 70 } }
      }
    },
    math: {
      id: 'math',
      name: '速算挑战',
      desc: '快速计算数学题，越快奖励越多！',
      icon: '🧮',
      difficulty: {
        easy: { count: 5, timePerQuestion: 15, maxNum: 20, ops: ['+', '-'], reward: { coins: 15, exp: 20 } },
        normal: { count: 8, timePerQuestion: 12, maxNum: 50, ops: ['+', '-', '×'], reward: { coins: 30, exp: 40 } },
        hard: { count: 10, timePerQuestion: 10, maxNum: 100, ops: ['+', '-', '×', '÷'], reward: { coins: 50, exp: 70 } }
      }
    }
  },
  // 小游戏卡片图标池（用于记忆翻牌）
  MEMORY_CARD_ICONS: ['🍎', '🍊', '🍋', '🍇', '🍓', '🍒', '🍑', '🥝', '🍌', '🥭', '🍍', '🥥', '🍈', '🍈', '🫐', '🥥'],
  // 小游戏相关成就
  MINI_GAME_ACHIEVEMENTS: {
    mini_game_first: {
      id: 'mini_game_first', name: '游戏达人', desc: '完成第一次小游戏',
      category: 'mini_game', reward: { coins: 50, exp: 80 },
      condition: (state) => (state.miniGameStats?.totalPlayed || 0) >= 1
    },
    mini_game_10: {
      id: 'mini_game_10', name: '游戏高手', desc: '完成10次小游戏',
      category: 'mini_game', reward: { coins: 200, exp: 300 },
      condition: (state) => (state.miniGameStats?.totalPlayed || 0) >= 10
    },
    mini_game_50: {
      id: 'mini_game_50', name: '游戏宗师', desc: '完成50次小游戏',
      category: 'mini_game', reward: { coins: 500, exp: 800, diamonds: 5 },
      condition: (state) => (state.miniGameStats?.totalPlayed || 0) >= 50
    },
    memory_first: {
      id: 'memory_first', name: '翻牌新手', desc: '第一次完成记忆翻牌',
      category: 'mini_game', reward: { coins: 30, exp: 50 },
      condition: (state) => (state.miniGameStats?.memoryPlayed || 0) >= 1
    },
    memory_perfect: {
      id: 'memory_perfect', name: '记忆大师', desc: '记忆翻牌零失误通关',
      category: 'mini_game', reward: { coins: 300, exp: 400, diamonds: 3 },
      condition: (state) => (state.miniGameStats?.memoryPerfect || 0) >= 1
    },
    memory_hard_win: {
      id: 'memory_hard_win', name: '记忆传说', desc: '困难模式通关记忆翻牌',
      category: 'mini_game', reward: { coins: 200, exp: 300, diamonds: 2 },
      condition: (state) => (state.miniGameStats?.memoryHardWin || 0) >= 1
    },
    math_first: {
      id: 'math_first', name: '速算新手', desc: '第一次完成速算挑战',
      category: 'mini_game', reward: { coins: 30, exp: 50 },
      condition: (state) => (state.miniGameStats?.mathPlayed || 0) >= 1
    },
    math_speed: {
      id: 'math_speed', name: '速算之王', desc: '速算挑战全部答对',
      category: 'mini_game', reward: { coins: 300, exp: 400, diamonds: 3 },
      condition: (state) => (state.miniGameStats?.mathPerfect || 0) >= 1
    },
    math_hard_win: {
      id: 'math_hard_win', name: '速算传说', desc: '困难模式通关速算挑战',
      category: 'mini_game', reward: { coins: 200, exp: 300, diamonds: 2 },
      condition: (state) => (state.miniGameStats?.mathHardWin || 0) >= 1
    },
    minigame_rich: {
      id: 'minigame_rich', name: '游戏富翁', desc: '从小游戏累计赚取1000金币',
      category: 'mini_game', reward: { coins: 400, exp: 500, diamonds: 3 },
      condition: (state) => (state.miniGameStats?.totalCoinsEarned || 0) >= 1000
    }
  },
  // 宠物日记模板
  DIARY_TEMPLATES: {
    // 学习相关
    study_complete: [
      '今天主人陪我学习了{subject}，学了{duration}分钟！{mood}',
      '主人今天很认真呢，一起学了{subject}，我好开心！{mood}',
      '和主人一起学习{subject}的感觉真好，{duration}分钟很快就过去了~{mood}'
    ],
    study_multiple: [
      '今天主人超级勤奋！一共完成了{count}个学习任务，太厉害了！{mood}',
      '今天学习了好多东西呢，完成了{count}个任务，主人真是学霸！{mood}'
    ],
    // 互动相关
    fed: [
      '主人给我吃了好吃的，肚子饱饱的~{mood}',
      '今天的饭好好吃！主人最疼我了~{mood}'
    ],
    played: [
      '今天和主人一起玩了，好开心！{mood}',
      '主人陪我玩耍了，感觉精力充沛！{mood}'
    ],
    petted: [
      '主人摸摸我的头，好舒服~{mood}',
      '被主人抚摸的感觉真好，好感度+1！{mood}'
    ],
    trained: [
      '今天训练了好辛苦，但是感觉变强了！{mood}',
      '训练虽然累，但是为了保护主人，我会加油的！{mood}'
    ],
    // 对战相关
    battle_win: [
      '今天和主人一起打赢了对战！我越来越强了！{mood}',
      '对战胜利！主人的战术真棒，配合默契！{mood}'
    ],
    battle_lose: [
      '今天对战输了...但是没关系，下次一定会赢！{mood}',
      '虽然输了，但我会更加努力训练的！{mood}'
    ],
    // 升级相关
    level_up: [
      '我升级了！现在的等级是Lv.{level}，主人一定很骄傲吧！{mood}',
      '升级啦！感觉浑身充满力量！Lv.{level}！{mood}'
    ],
    evolution: [
      '我进化了！变成了{stage}！主人快看看我的新样子！{mood}',
      '进化成功！感谢主人一直以来的陪伴，我会变得更强！{mood}'
    ],
    // 小游戏相关
    minigame: [
      '今天和主人玩了{game}，{result}！{mood}',
      '和主人一起玩{game}真有趣，{result}~{mood}'
    ],
    // 日常相关
    idle: [
      '今天主人好像很忙，没怎么陪我...不过没关系，我会乖乖等主人的！{mood}',
      '今天有点无聊，希望明天主人能多陪陪我~{mood}',
      '一个人在家待了一天，看了看窗外的风景，等主人回来~{mood}'
    ],
    streak: [
      '连续学习{days}天了！主人的毅力真让我佩服！{mood}',
      '已经连续学习{days}天了，主人真是太棒了！我要给主人加油！{mood}'
    ],
    // 特殊
    new_day: [
      '新的一天开始了！今天也要元气满满地陪主人学习！{mood}'
    ]
  },
  // 白噪音类型定义
  WHITE_NOISE_TYPES: {
    rain: { name: '雨声', icon: '🌧️', desc: '淅淅沥沥的雨声' },
    forest: { name: '森林', icon: '🌲', desc: '鸟鸣和风声' },
    ocean: { name: '海浪', icon: '🌊', desc: '海浪拍打沙滩' },
    coffee: { name: '咖啡厅', icon: '☕', desc: '轻柔的环境音' },
    fire: { name: '壁炉', icon: '🔥', desc: '温暖的火焰声' },
    wind: { name: '微风', icon: '🍃', desc: '轻柔的风声' },
    night: { name: '夜晚', icon: '🌙', desc: '虫鸣和蛙声' },
    train: { name: '火车', icon: '🚂', desc: '有节奏的铁轨声' }
  },

  // 稀有宠物定义
  RARE_PETS: {
    rainbow_dragon: {
      id: 'rainbow_dragon', name: '彩虹龙', rarity: 'legendary',
      element: '光', emoji: '🌈',
      baseStats: { attack: 18, defense: 14, speed: 16, hp: 150 },
      trait: '七彩之力', desc: '所有属性均衡且强大',
      unlockCondition: '累计学习100小时',
      checkCondition: (state) => state.study.totalMinutes >= 6000
    },
    phantom_cat: {
      id: 'phantom_cat', name: '幻影猫', rarity: 'epic',
      element: '暗', emoji: '👻',
      baseStats: { attack: 16, defense: 10, speed: 22, hp: 100 },
      trait: '幻影闪避', desc: '速度极快，擅长闪避',
      unlockCondition: '完美完成20个任务',
      checkCondition: (state) => state.study.perfectTasks >= 20
    },
    mech_dog: {
      id: 'mech_dog', name: '机械犬', rarity: 'epic',
      element: '金', emoji: '🤖',
      baseStats: { attack: 14, defense: 20, speed: 12, hp: 160 },
      trait: '钢铁之躯', desc: '防御力极高，坚不可摧',
      unlockCondition: '宠物达到60级',
      checkCondition: (state) => state.pet.level >= 60
    },
    elemental_spirit: {
      id: 'elemental_spirit', name: '元素精灵', rarity: 'rare',
      element: '全', emoji: '🌟',
      baseStats: { attack: 15, defense: 12, speed: 18, hp: 110 },
      trait: '元素亲和', desc: '与所有元素和谐共处',
      unlockCondition: '完成200个学习任务',
      checkCondition: (state) => state.study.tasksCompleted >= 200
    },
    ancient_beast: {
      id: 'ancient_beast', name: '远古神兽', rarity: 'legendary',
      element: '混沌', emoji: '🐲',
      baseStats: { attack: 22, defense: 18, speed: 20, hp: 180 },
      trait: '远古之力', desc: '传说中的远古神兽，力量无穷',
      unlockCondition: '连续签到60天且对战获胜50次',
      checkCondition: (state) => state.player.dailyStreak >= 60 && state.battle.wins >= 50
    }
  },

  // 装饰定义
  DECORATIONS: {
    // 头饰类
    crown: { id: 'crown', name: '皇冠', price: 100, currency: 'diamonds', rarity: 'legendary', type: 'head', icon: '👑' },
    ribbon: { id: 'ribbon', name: '蝴蝶结', price: 50, currency: 'coins', rarity: 'common', type: 'head', icon: '🎀' },
    hat: { id: 'hat', name: '魔法帽', price: 200, currency: 'coins', rarity: 'rare', type: 'head', icon: '🧙' },
    halo: { id: 'halo', name: '天使光环', price: 80, currency: 'diamonds', rarity: 'epic', type: 'head', icon: '😇' },
    flower: { id: 'flower', name: '小花', price: 20, currency: 'coins', rarity: 'common', type: 'head', icon: '🌸' },
    // 身体类
    cape: { id: 'cape', name: '英雄披风', price: 150, currency: 'coins', rarity: 'rare', type: 'body', icon: '🦸' },
    armor: { id: 'armor', name: '骑士铠甲', price: 300, currency: 'coins', rarity: 'epic', type: 'body', icon: '🛡️' },
    scarf: { id: 'scarf', name: '围巾', price: 30, currency: 'coins', rarity: 'common', type: 'body', icon: '🧣' },
    suit: { id: 'suit', name: '燕尾服', price: 200, currency: 'coins', rarity: 'rare', type: 'body', icon: '🤵' },
    robe: { id: 'robe', name: '魔法长袍', price: 120, currency: 'diamonds', rarity: 'epic', type: 'body', icon: '🧙‍♂️' },
    // 配饰类
    glasses: { id: 'glasses', name: '学者眼镜', price: 40, currency: 'coins', rarity: 'common', type: 'accessory', icon: '👓' },
    necklace: { id: 'necklace', name: '宝石项链', price: 60, currency: 'diamonds', rarity: 'rare', type: 'accessory', icon: '📿' },
    wings: { id: 'wings', name: '天使之翼', price: 150, currency: 'diamonds', rarity: 'legendary', type: 'accessory', icon: '🪽' },
    bell: { id: 'bell', name: '铃铛', price: 25, currency: 'coins', rarity: 'common', type: 'accessory', icon: '🔔' },
    badge: { id: 'badge', name: '荣誉勋章', price: 80, currency: 'coins', rarity: 'rare', type: 'accessory', icon: '🏅' },
    // 背景类
    forest_bg: { id: 'forest_bg', name: '森林背景', price: 50, currency: 'coins', rarity: 'common', type: 'background', icon: '🌲' },
    ocean_bg: { id: 'ocean_bg', name: '海洋背景', price: 60, currency: 'coins', rarity: 'common', type: 'background', icon: '🌊' },
    space_bg: { id: 'space_bg', name: '星空背景', price: 100, currency: 'diamonds', rarity: 'epic', type: 'background', icon: '🌌' },
    castle_bg: { id: 'castle_bg', name: '城堡背景', price: 200, currency: 'coins', rarity: 'rare', type: 'background', icon: '🏰' },
    rainbow_bg: { id: 'rainbow_bg', name: '彩虹背景', price: 150, currency: 'diamonds', rarity: 'legendary', type: 'background', icon: '🌈' }
  },

  // 每日签到奖励（7天一个周期）
  DAILY_CHECKIN_REWARDS: [
    { day: 1, coins: 10, diamonds: 0, exp: 20, items: [] },
    { day: 2, coins: 15, diamonds: 0, exp: 25, items: [] },
    { day: 3, coins: 20, diamonds: 1, exp: 30, items: ['normal_food'] },
    { day: 4, coins: 25, diamonds: 0, exp: 35, items: [] },
    { day: 5, coins: 30, diamonds: 1, exp: 40, items: ['happy_toy'] },
    { day: 6, coins: 40, diamonds: 2, exp: 50, items: ['energy_drink'] },
    { day: 7, coins: 60, diamonds: 3, exp: 80, items: ['exp_potion'] }
  ],

  // 升级经验表
  getExpForLevel(level) {
    // 每级所需经验递增公式：50 + level * 30 + level^2 * 5
    return Math.floor(50 + level * 30 + Math.pow(level, 2) * 5);
  },

  // 获取宠物所有技能ID
  getPetSkillIds(petType) {
    const studySkills = ['focus_boost', 'knowledge_rain', 'wisdom_light'];
    const buffSkills = ['energy_shield', 'happy_aura'];
    const petSkills = {
      dragon: ['dragon_breath', 'fire_shield', 'inferno'],
      cat: ['wind_blade', 'shadow_step', 'storm_dance'],
      dog: ['earth_slam', 'iron_fortress', 'terra_force']
    };
    return [...studySkills, ...buffSkills, ...(petSkills[petType] || [])];
  },

  // 稀有度颜色映射
  RARITY_COLORS: {
    common: '#AAAAAA',
    rare: '#5555FF',
    epic: '#AA00FF',
    legendary: '#FF8C00'
  },

  // 稀有度中文名
  RARITY_NAMES: {
    common: '普通',
    rare: '稀有',
    epic: '史诗',
    legendary: '传说'
  }
};


// ============================================================
// 第2部分：游戏状态管理类 (GameState)
// ============================================================

class GameState {
  constructor() {
    // 初始化默认状态
    this.state = this._createDefaultState();
  }

  // 创建默认状态数据结构
  _createDefaultState() {
    return {
      player: {
        name: '玩家',
        coins: 100,
        diamonds: 5,
        points: 0,
        createdAt: Date.now(),
        lastLogin: Date.now(),
        dailyStreak: 0,
        maxStreak: 0
      },
      pet: {
        type: 'dragon',
        name: '小火龙',
        nickname: '',
        level: 1,
        exp: 0,
        hunger: 80,
        happiness: 80,
        energy: 100,
        health: 100,
        intimacy: 0,
        evolution: 0,
        skills: [],
        decorations: {
          head: null,
          body: null,
          accessory: null,
          background: null
        },
        stats: {
          attack: 12,
          defense: 8,
          speed: 10,
          hp: 100
        },
        // 技能冷却时间记录 { skillId: timestamp }
        skillCooldowns: {},
        // 互动冷却时间记录
        interactionCooldowns: {
          play: 0,
          pet: 0,
          rest: 0
        }
      },
      study: {
        totalMinutes: 0,
        tasksCompleted: 0,
        subjectStats: {
          chinese: { minutes: 0, tasks: 0 },
          math: { minutes: 0, tasks: 0 },
          english: { minutes: 0, tasks: 0 },
          science: { minutes: 0, tasks: 0 },
          art: { minutes: 0, tasks: 0 },
          custom: { minutes: 0, tasks: 0 }
        },
        todayMinutes: 0,
        todayTasks: 0,
        currentStreak: 0,
        maxStreak: 0,
        perfectTasks: 0,
        pomodorosCompleted: 0,
        lastStudyDate: null
      },
      inventory: {
        items: [],
        decorations: [],
        pets: []
      },
      achievements: {
        unlocked: [],
        progress: {}
      },
      daily: {
        lastCheckin: null,
        checkinDay: 0,
        completedTasks: 0,
        interactedPet: false,
        challengeCompleted: false,
        challengeType: null,
        challengeProgress: 0,
        challengeTarget: 0
      },
      battle: {
        rank: '青铜',
        rankPoints: 0,
        wins: 0,
        losses: 0,
        winStreak: 0,
        maxWinStreak: 0,
        season: 1
      },
      settings: {
        soundEnabled: true,
        notificationsEnabled: true
      },
      // 小游戏统计
      miniGameStats: {
        totalPlayed: 0,
        memoryPlayed: 0,
        memoryPerfect: 0,
        mathPlayed: 0,
        mathPerfect: 0,
        totalCoinsEarned: 0,
        totalExpEarned: 0,
        lastPlayDate: null
      },
      // 宠物日记
      petDiary: {
        entries: [],        // 日记条目列表
        lastEntryDate: null // 最后写日记的日期
      },
      // 当前活跃任务
      activeTask: null,
      // 自定义任务时长（秒）
      customTaskSeconds: 60,
      // 最后更新时间
      lastUpdate: Date.now()
    };
  }

  // 初始化新游戏
  initNewGame(petType, petName) {
    this.state = this._createDefaultState();
    const petConfig = GameData.PET_TYPES[petType] || GameData.PET_TYPES.dragon;
    this.state.pet.type = petType;
    this.state.pet.name = petConfig.name;
    this.state.pet.nickname = petName || petConfig.name;
    this.state.pet.stats = { ...petConfig.baseStats };
    this.state.player.createdAt = Date.now();
    this.state.player.lastLogin = Date.now();
    this.state.lastUpdate = Date.now();
    // 初始宠物加入拥有列表
    this.state.inventory.pets.push({
      id: petType,
      type: petType,
      name: petConfig.name,
      nickname: petName || petConfig.name,
      obtainedAt: Date.now()
    });
    this.save();
    return this.state;
  }

  // 保存到localStorage
  save() {
    try {
      this.state.lastUpdate = Date.now();
      const jsonStr = JSON.stringify(this.state);
      localStorage.setItem('virtual_pet_save', jsonStr);
      return true;
    } catch (e) {
      console.error('保存失败:', e);
      return false;
    }
  }

  // 从localStorage加载
  load() {
    try {
      const jsonStr = localStorage.getItem('virtual_pet_save');
      if (jsonStr) {
        this.state = JSON.parse(jsonStr);
        // 确保新版本的字段存在（向后兼容）
        this._ensureFields();
        return true;
      }
      return false;
    } catch (e) {
      console.error('加载失败:', e);
      return false;
    }
  }

  // 确保状态数据结构完整性
  _ensureFields() {
    const defaults = this._createDefaultState();
    // 深度合并缺失字段
    this._mergeDefaults(this.state, defaults);
  }

  // 递归合并默认值
  _mergeDefaults(target, defaults) {
    for (const key in defaults) {
      if (!(key in target)) {
        target[key] = defaults[key];
      } else if (typeof defaults[key] === 'object' && defaults[key] !== null && !Array.isArray(defaults[key])) {
        if (typeof target[key] === 'object' && target[key] !== null && !Array.isArray(target[key])) {
          this._mergeDefaults(target[key], defaults[key]);
        } else {
          target[key] = defaults[key];
        }
      }
    }
  }

  // 重置游戏
  reset() {
    this.state = this._createDefaultState();
    localStorage.removeItem('virtual_pet_save');
    return this.state;
  }

  // 导出存档字符串（base64编码）
  exportSave() {
    try {
      const jsonStr = JSON.stringify(this.state);
      return btoa(unescape(encodeURIComponent(jsonStr)));
    } catch (e) {
      console.error('导出失败:', e);
      return null;
    }
  }

  // 导入存档（base64解码）
  importSave(str) {
    try {
      const jsonStr = decodeURIComponent(escape(atob(str)));
      const data = JSON.parse(jsonStr);
      this.state = data;
      this._ensureFields();
      this.save();
      return true;
    } catch (e) {
      console.error('导入失败:', e);
      return false;
    }
  }

  // 获取状态引用
  getState() {
    return this.state;
  }
}


// ============================================================
// 第3部分：宠物管理类 (PetManager)
// ============================================================

class PetManager {
  constructor(gameState) {
    this.gameState = gameState;
  }

  // 获取宠物状态引用
  get pet() {
    return this.gameState.state.pet;
  }

  // 获取玩家状态引用
  get player() {
    return this.gameState.state.player;
  }

  // 根据时间流逝更新状态
  updateStatus(deltaMinutes) {
    if (deltaMinutes <= 0) return;

    // 检查是否有能量护盾技能激活（减少衰减）
    const shieldSkill = this.pet.skills.find(s => s.id === 'energy_shield');
    let decayReduction = 0;
    if (shieldSkill) {
      const skillDef = GameData.SKILLS.energy_shield;
      decayReduction = skillDef.effect.decayReduction + (shieldSkill.level - 1) * (skillDef.levelBonus.decayReduction || 0);
    }

    const effectiveDelta = deltaMinutes * (1 - decayReduction);

    // 饥饿值：每小时减少2点
    this.pet.hunger = Math.max(0, this.pet.hunger - (effectiveDelta / 60) * 2);
    // 快乐值：每小时减少1点
    this.pet.happiness = Math.max(0, this.pet.happiness - (effectiveDelta / 60) * 1);
    // 精力值：每小时减少0.5点（自然衰减，学习时额外消耗）
    this.pet.energy = Math.max(0, this.pet.energy - (effectiveDelta / 60) * 0.5);

    // 检查快乐光环技能（自动恢复快乐值）
    const auraSkill = this.pet.skills.find(s => s.id === 'happy_aura');
    if (auraSkill) {
      const auraDef = GameData.SKILLS.happy_aura;
      const regenAmount = auraDef.effect.happinessRegen + (auraSkill.level - 1) * (auraDef.levelBonus.happinessRegen || 0);
      this.pet.happiness = Math.min(100, this.pet.happiness + (effectiveDelta / 60) * regenAmount);
    }

    // 健康值：如果饥饿或快乐为0，健康下降
    if (this.pet.hunger <= 0 || this.pet.happiness <= 0) {
      this.pet.health = Math.max(0, this.pet.health - (effectiveDelta / 60) * 3);
    }

    // 亲密度：长时间不互动会缓慢下降
    if (this.pet.intimacy > 0) {
      this.pet.intimacy = Math.max(0, this.pet.intimacy - (effectiveDelta / 60) * 0.2);
    }
  }

  // 返回当前状态对学习的影响
  getStatusEffects() {
    const effects = {
      efficiency: 1.0, // 效率倍率
      expMultiplier: 1.0, // 经验倍率
      canStudy: true, // 是否可以学习
      warnings: [] // 警告信息
    };

    // 饥饿值过低影响效率
    if (this.pet.hunger < 30) {
      effects.efficiency -= 0.2;
      effects.warnings.push('宠物很饿了，学习效率降低20%');
    }
    if (this.pet.hunger <= 0) {
      effects.efficiency -= 0.3;
      effects.warnings.push('宠物已经饿坏了，学习效率再降低30%');
    }

    // 快乐值过低影响经验
    if (this.pet.happiness < 30) {
      effects.expMultiplier -= 0.3;
      effects.warnings.push('宠物不开心，获得经验减少30%');
    }

    // 精力值过低无法学习
    if (this.pet.energy < 20) {
      effects.canStudy = false;
      effects.warnings.push('宠物精力不足，需要休息');
    }

    // 健康值过低影响所有方面
    if (this.pet.health < 20) {
      effects.efficiency -= 0.3;
      effects.expMultiplier -= 0.2;
      effects.warnings.push('宠物健康状况不佳，各项能力下降');
    }

    // 确保倍率不低于0.1
    effects.efficiency = Math.max(0.1, effects.efficiency);
    effects.expMultiplier = Math.max(0.1, effects.expMultiplier);

    return effects;
  }

  // 喂食
  feed(foodId) {
    const itemDef = GameData.SHOP_ITEMS[foodId];
    if (!itemDef || itemDef.category !== 'food') {
      return { success: false, message: '无效的食物' };
    }

    // 检查背包中是否有该道具
    const itemIndex = this.gameState.state.inventory.items.findIndex(i => i.id === foodId);
    if (itemIndex === -1) {
      return { success: false, message: '背包中没有该道具' };
    }

    // 使用道具
    const item = this.gameState.state.inventory.items[itemIndex];
    this.gameState.state.inventory.items.splice(itemIndex, 1);

    // 应用效果
    if (itemDef.effect.hunger) {
      this.pet.hunger = Math.min(100, this.pet.hunger + itemDef.effect.hunger);
    }
    if (itemDef.effect.happiness) {
      this.pet.happiness = Math.min(100, this.pet.happiness + itemDef.effect.happiness);
    }
    if (itemDef.effect.energy) {
      this.pet.energy = Math.min(100, this.pet.energy + itemDef.effect.energy);
    }
    if (itemDef.effect.health) {
      this.pet.health = Math.min(100, this.pet.health + itemDef.effect.health);
    }

    return { success: true, message: `${itemDef.name}使用成功` };
  }

  // 玩耍
  play() {
    const now = Date.now();
    const cooldownTime = 2 * 60 * 60 * 1000; // 2小时冷却

    // 检查冷却
    if (this.pet.interactionCooldowns.play && now - this.pet.interactionCooldowns.play < cooldownTime) {
      const remaining = cooldownTime - (now - this.pet.interactionCooldowns.play);
      return { success: false, message: `玩耍冷却中，还需${Math.ceil(remaining / 60000)}分钟` };
    }

    // 检查精力
    if (this.pet.energy < 10) {
      return { success: false, message: '宠物精力不足，无法玩耍' };
    }

    this.pet.happiness = Math.min(100, this.pet.happiness + 25);
    this.pet.energy = Math.max(0, this.pet.energy - 10);
    this.pet.intimacy = Math.min(100, this.pet.intimacy + 3);
    this.pet.interactionCooldowns.play = now;

    return { success: true, message: '玩耍成功！快乐+25，精力-10' };
  }

  // 抚摸
  pet_interact() {
    const now = Date.now();
    const cooldownTime = 30 * 60 * 1000; // 30分钟冷却

    // 检查冷却
    if (this.pet.interactionCooldowns.pet && now - this.pet.interactionCooldowns.pet < cooldownTime) {
      const remaining = cooldownTime - (now - this.pet.interactionCooldowns.pet);
      return { success: false, message: `抚摸冷却中，还需${Math.ceil(remaining / 60000)}分钟` };
    }

    this.pet.happiness = Math.min(100, this.pet.happiness + 10);
    this.pet.intimacy = Math.min(100, this.pet.intimacy + 5);
    this.pet.interactionCooldowns.pet = now;

    return { success: true, message: '抚摸成功！快乐+10，亲密度+5' };
  }

  // 休息
  rest() {
    const now = Date.now();
    const cooldownTime = 4 * 60 * 60 * 1000; // 4小时冷却

    // 检查冷却
    if (this.pet.interactionCooldowns.rest && now - this.pet.interactionCooldowns.rest < cooldownTime) {
      const remaining = cooldownTime - (now - this.pet.interactionCooldowns.rest);
      return { success: false, message: `休息冷却中，还需${Math.ceil(remaining / 60000)}分钟` };
    }

    this.pet.energy = Math.min(100, this.pet.energy + 50);
    this.pet.health = Math.min(100, this.pet.health + 10);
    this.pet.interactionCooldowns.rest = now;

    return { success: true, message: '休息成功！精力+50，健康+10' };
  }

  // 训练
  train() {
    if (this.pet.energy < 20) {
      return { success: false, message: '精力不足，无法训练' };
    }

    this.pet.energy = Math.max(0, this.pet.energy - 20);

    // 随机提升一项属性
    const stats = ['attack', 'defense', 'speed', 'hp'];
    const randomStat = stats[Math.floor(Math.random() * stats.length)];
    const boost = Math.floor(Math.random() * 3) + 1; // 1-3点
    this.pet.stats[randomStat] += boost;

    return {
      success: true,
      message: `训练成功！${randomStat === 'attack' ? '攻击' : randomStat === 'defense' ? '防御' : randomStat === 'speed' ? '速度' : '生命'}+${boost}`,
      stat: randomStat,
      boost: boost
    };
  }

  // 增加经验
  addExp(amount) {
    this.pet.exp += amount;
    const leveledUp = this.checkLevelUp();
    return { expGained: amount, leveledUp, newLevel: this.pet.level };
  }

  // 检查是否升级
  checkLevelUp() {
    let leveledUp = false;
    while (true) {
      const expNeeded = GameData.getExpForLevel(this.pet.level);
      if (this.pet.exp >= expNeeded) {
        this.pet.exp -= expNeeded;
        this.pet.level++;
        leveledUp = true;
        // 升级时恢复部分状态
        this.pet.health = Math.min(100, this.pet.health + 10);
        this.pet.energy = Math.min(100, this.pet.energy + 10);
        // 提升基础属性
        const petConfig = GameData.PET_TYPES[this.pet.type];
        if (petConfig) {
          this.pet.stats.attack += Math.floor(petConfig.baseStats.attack * 0.05) + 1;
          this.pet.stats.defense += Math.floor(petConfig.baseStats.defense * 0.05) + 1;
          this.pet.stats.speed += Math.floor(petConfig.baseStats.speed * 0.05) + 1;
          this.pet.stats.hp += Math.floor(petConfig.baseStats.hp * 0.05) + 2;
        }
      } else {
        break;
      }
    }
    return leveledUp;
  }

  // 检查是否可以进化
  checkEvolution() {
    const currentStage = this.pet.evolution;
    const nextStage = currentStage + 1;
    if (nextStage >= GameData.EVOLUTION_STAGES.length) {
      return null; // 已经是最高阶段
    }
    const stageDef = GameData.EVOLUTION_STAGES[nextStage];
    if (this.pet.level >= stageDef.levelReq) {
      return stageDef;
    }
    return null;
  }

  // 执行进化
  evolve() {
    const nextStage = this.checkEvolution();
    if (!nextStage) {
      return { success: false, message: '当前无法进化' };
    }

    this.pet.evolution++;
    // 进化恢复全部状态
    this.pet.hunger = 100;
    this.pet.happiness = 100;
    this.pet.energy = 100;
    this.pet.health = 100;

    return {
      success: true,
      message: `恭喜！${this.pet.name}进化为${nextStage.name}！`,
      stage: nextStage
    };
  }

  // 获取升级所需经验
  getExpToNextLevel() {
    return GameData.getExpForLevel(this.pet.level);
  }

  // 解锁技能
  unlockSkill(skillId) {
    const skillDef = GameData.SKILLS[skillId];
    if (!skillDef) {
      return { success: false, message: '技能不存在' };
    }

    // 检查等级是否满足
    if (this.pet.level < skillDef.unlockLevel) {
      return { success: false, message: `需要宠物达到${skillDef.unlockLevel}级才能解锁` };
    }

    // 检查是否已解锁
    if (this.pet.skills.find(s => s.id === skillId)) {
      return { success: false, message: '技能已经解锁' };
    }

    this.pet.skills.push({
      id: skillId,
      level: 1,
      unlockedAt: Date.now()
    });

    return { success: true, message: `技能「${skillDef.name}」解锁成功！` };
  }

  // 使用技能
  useSkill(skillId) {
    const skillEntry = this.pet.skills.find(s => s.id === skillId);
    if (!skillEntry) {
      return { success: false, message: '技能未解锁' };
    }

    const skillDef = GameData.SKILLS[skillId];
    if (!skillDef) {
      return { success: false, message: '技能定义不存在' };
    }

    // 检查冷却
    const now = Date.now();
    const lastUsed = this.pet.skillCooldowns[skillId] || 0;
    if (now - lastUsed < skillDef.cooldown) {
      const remaining = skillDef.cooldown - (now - lastUsed);
      return { success: false, message: `技能冷却中，还需${Math.ceil(remaining / 1000)}秒` };
    }

    // 设置冷却
    this.pet.skillCooldowns[skillId] = now;

    // 计算技能效果（包含等级加成）
    const effect = { ...skillDef.effect };
    if (skillDef.levelBonus) {
      for (const key in skillDef.levelBonus) {
        if (effect[key] !== undefined) {
          effect[key] += (skillEntry.level - 1) * skillDef.levelBonus[key];
        }
      }
    }

    return {
      success: true,
      message: `使用了「${skillDef.name}」`,
      effect: effect,
      skillLevel: skillEntry.level
    };
  }

  // 升级技能
  upgradeSkill(skillId) {
    const skillEntry = this.pet.skills.find(s => s.id === skillId);
    if (!skillEntry) {
      return { success: false, message: '技能未解锁' };
    }

    const skillDef = GameData.SKILLS[skillId];
    if (!skillDef) {
      return { success: false, message: '技能定义不存在' };
    }

    if (skillEntry.level >= skillDef.maxLevel) {
      return { success: false, message: '技能已达到最高等级' };
    }

    // 升级消耗金币
    const cost = 50 * skillEntry.level;
    if (this.player.coins < cost) {
      return { success: false, message: `金币不足，需要${cost}金币` };
    }

    this.player.coins -= cost;
    skillEntry.level++;

    return {
      success: true,
      message: `「${skillDef.name}」升级到${skillEntry.level}级！`,
      newLevel: skillEntry.level
    };
  }

  // 获取当前属性（基础 x 进化倍率）
  getStats() {
    const stage = GameData.EVOLUTION_STAGES[this.pet.evolution] || GameData.EVOLUTION_STAGES[0];
    const multiplier = stage.statMultiplier;
    return {
      attack: Math.floor(this.pet.stats.attack * multiplier),
      defense: Math.floor(this.pet.stats.defense * multiplier),
      speed: Math.floor(this.pet.stats.speed * multiplier),
      hp: Math.floor(this.pet.stats.hp * multiplier)
    };
  }

  // 获取当前进化阶段
  getEvolutionStage() {
    return GameData.EVOLUTION_STAGES[this.pet.evolution] || GameData.EVOLUTION_STAGES[0];
  }

  // 获取可解锁的技能列表
  getAvailableSkills() {
    const allSkillIds = GameData.getPetSkillIds(this.pet.type);
    const unlockedIds = this.pet.skills.map(s => s.id);
    return allSkillIds
      .filter(id => !unlockedIds.includes(id))
      .map(id => {
        const def = GameData.SKILLS[id];
        return {
          ...def,
          canUnlock: this.pet.level >= def.unlockLevel
        };
      });
  }

  // 获取宠物心情
  getMood() {
    const avg = (this.pet.hunger + this.pet.happiness + this.pet.energy + this.pet.health) / 4;
    if (avg >= 80) return { mood: '非常开心', emoji: '😄', color: '#4CAF50' };
    if (avg >= 60) return { mood: '心情不错', emoji: '🙂', color: '#8BC34A' };
    if (avg >= 40) return { mood: '一般般', emoji: '😐', color: '#FFC107' };
    if (avg >= 20) return { mood: '不太开心', emoji: '😟', color: '#FF9800' };
    return { mood: '很难过', emoji: '😢', color: '#F44336' };
  }

  // 获取宠物表情符号
  getPetEmoji() {
    const petConfig = GameData.PET_TYPES[this.pet.type];
    if (petConfig) {
      return petConfig.emoji;
    }
    return '🐾';
  }
}


// ============================================================
// 第4部分：学习任务管理类 (TaskManager)
// ============================================================

class TaskManager {
  constructor(gameState, petManager) {
    this.gameState = gameState;
    this.petManager = petManager;
    this.tasks = {}; // 活跃任务列表
  }

  // 获取学习状态引用
  get study() {
    return this.gameState.state.study;
  }

  // 获取宠物状态引用
  get pet() {
    return this.gameState.state.pet;
  }

  // 获取玩家状态引用
  get player() {
    return this.gameState.state.player;
  }

  // 开始任务
  startTask(subject, duration) {
    // 检查是否有正在进行的任务
    if (this.gameState.state.activeTask) {
      return { success: false, message: '已有任务正在进行中' };
    }

    // 检查宠物状态
    const statusEffects = this.petManager.getStatusEffects();
    if (!statusEffects.canStudy) {
      return { success: false, message: statusEffects.warnings[0] || '宠物状态不佳，无法开始学习' };
    }

    // 检查精力
    if (this.pet.energy < 20) {
      return { success: false, message: '宠物精力不足，请先让宠物休息' };
    }

    const durationDef = GameData.TASK_DURATIONS[duration];
    if (!durationDef) {
      return { success: false, message: '无效的任务时长' };
    }

    // 处理自定义时长
    let taskDurationMinutes = durationDef.minutes;
    let taskDurationSeconds = null;
    let actualDurationMs = durationDef.minutes * 60 * 1000;
    let customSeconds = null;
    
    // 从state中获取自定义时长（如果有）
    if (durationDef.isCustom) {
      customSeconds = this.gameState.state.customTaskSeconds;
      const minSeconds = durationDef.minSeconds || 40;
      const seconds = Math.max(minSeconds, Math.floor(customSeconds || minSeconds));
      taskDurationSeconds = seconds;
      actualDurationMs = seconds * 1000;
      taskDurationMinutes = seconds / 60;
    }

    const taskId = 'task_' + Date.now();
    const startTime = Date.now();
    const endTime = startTime + actualDurationMs;

    const task = {
      id: taskId,
      subject: subject,
      duration: duration,
      durationMinutes: taskDurationMinutes,
      durationSeconds: taskDurationSeconds,
      isCustom: durationDef.isCustom || false,
      startTime: startTime,
      endTime: endTime,
      completed: false,
      cancelled: false,
      completionRate: 0,
      paused: false,
      pausedTime: 0,
      startPetEnergy: this.pet.energy,
      startPetHunger: this.pet.hunger,
      startPetHappiness: this.pet.happiness
    };

    this.tasks[taskId] = task;
    this.gameState.state.activeTask = task;

    const timeDisplay = durationDef.isCustom 
      ? `${taskDurationSeconds}秒` 
      : `${durationDef.name}（${durationDef.minutes}分钟）`;
    return { success: true, message: `开始${timeDisplay}学习任务！`, taskId: task };
  }

  // 完成任务
  completeTask(taskId) {
    const task = this.tasks[taskId] || this.gameState.state.activeTask;
    if (!task) {
      return { success: false, message: '任务不存在' };
    }

    const now = Date.now();
    const elapsed = now - task.startTime;
    const totalDuration = task.durationMinutes * 60 * 1000;
    const completionRate = Math.min(1, elapsed / totalDuration);

    // 至少完成50%才算完成
    if (completionRate < 0.5) {
      return { success: false, message: '学习时间不足，任务未完成（需至少完成50%）' };
    }

    task.completed = true;
    task.completionRate = completionRate;

    // 计算奖励（传入自定义时长参数）
    const rewards = this.calculateRewards(
      task.subject, 
      task.duration, 
      completionRate,
      task.isCustom,
      task.durationMinutes
    );

    // 发放奖励
    this.player.coins += rewards.coins;
    this.petManager.addExp(rewards.exp);
    this.pet.intimacy = Math.min(100, this.pet.intimacy + rewards.intimacy);

    // 更新学习统计
    const actualMinutes = Math.floor(elapsed / 60000);
    this.study.totalMinutes += actualMinutes;
    this.study.tasksCompleted++;
    this.study.todayMinutes += actualMinutes;
    this.study.todayTasks++;

    // 更新学科统计
    if (this.study.subjectStats[task.subject]) {
      this.study.subjectStats[task.subject].minutes += actualMinutes;
      this.study.subjectStats[task.subject].tasks++;
    }

    // 更新连续学习天数
    const today = new Date().toDateString();
    if (this.study.lastStudyDate !== today) {
      if (this.study.lastStudyDate) {
        const lastDate = new Date(this.study.lastStudyDate);
        const todayDate = new Date(today);
        const diffDays = Math.floor((todayDate - lastDate) / (1000 * 60 * 60 * 24));
        if (diffDays === 1) {
          this.study.currentStreak++;
        } else if (diffDays > 1) {
          this.study.currentStreak = 1;
        }
      } else {
        this.study.currentStreak = 1;
      }
      this.study.lastStudyDate = today;
    }
    this.study.maxStreak = Math.max(this.study.maxStreak, this.study.currentStreak);

    // 检查完美完成（完成率>=95%）
    const isPerfect = completionRate >= 0.95;
    if (isPerfect) {
      this.study.perfectTasks++;
      rewards.coins += 10; // 完美完成额外奖励
    }

    // 学习时消耗精力
    const energyCost = actualMinutes * (5 / 60); // 每小时消耗5点精力
    this.pet.energy = Math.max(0, this.pet.energy - energyCost);

    // 学习时饥饿和快乐轻微下降
    this.pet.hunger = Math.max(0, this.pet.hunger - actualMinutes * (1 / 60));
    this.pet.happiness = Math.max(0, this.pet.happiness - actualMinutes * (0.5 / 60));

    // 清除活跃任务
    delete this.tasks[taskId];
    this.gameState.state.activeTask = null;

    // 更新每日任务进度
    this.gameState.state.daily.completedTasks++;

    return {
      success: true,
      message: `任务完成！获得 ${rewards.coins}金币, ${rewards.exp}经验`,
      rewards: rewards,
      isPerfect: isPerfect,
      completionRate: completionRate
    };
  }

  // 取消任务
  cancelTask(taskId) {
    const task = this.tasks[taskId] || this.gameState.state.activeTask;
    if (!task) {
      return { success: false, message: '任务不存在' };
    }

    task.cancelled = true;
    delete this.tasks[taskId];
    this.gameState.state.activeTask = null;

    return { success: true, message: '任务已取消' };
  }

  // 获取当前进行中的任务
  getActiveTask() {
    return this.gameState.state.activeTask;
  }

  // 每秒更新，返回剩余时间
  tick(taskId) {
    const task = this.tasks[taskId] || this.gameState.state.activeTask;
    if (!task || task.completed || task.cancelled) {
      return null;
    }

    const now = Date.now();
    const remaining = task.endTime - now;

    if (remaining <= 0) {
      // 任务时间到，自动完成
      return { remaining: 0, finished: true, taskId: task.id };
    }

    return {
      remaining: remaining,
      remainingMinutes: Math.ceil(remaining / 60000),
      remainingSeconds: Math.ceil(remaining / 1000),
      finished: false,
      taskId: task.id,
      progress: 1 - (remaining / (task.durationMinutes * 60 * 1000))
    };
  }

  // 计算奖励
  calculateRewards(subject, duration, completionRate, isCustom = false, durationMinutes = 0) {
    const durationDef = GameData.TASK_DURATIONS[duration];
    const subjectDef = GameData.SUBJECTS[subject];

    let coins, exp;

    // 自定义时长奖励计算
    if (isCustom || durationDef?.isCustom) {
      const minutes = durationMinutes || 1;
      const perMin = GameData.CUSTOM_REWARD_PER_MINUTE || { coins: 1.5, exp: 2.5 };
      coins = Math.floor(minutes * perMin.coins * completionRate);
      exp = Math.floor(minutes * perMin.exp * completionRate);
    } else {
      // 固定时长基础奖励
      coins = Math.floor(durationDef.baseCoins * completionRate);
      exp = Math.floor(durationDef.baseExp * completionRate);
    }

    // 学科加成
    if (subjectDef) {
      exp = Math.floor(exp * subjectDef.expBonus);
    }

    // 宠物状态影响
    const statusEffects = this.petManager.getStatusEffects();
    exp = Math.floor(exp * statusEffects.expMultiplier);

    // 连击倍率
    const streakMultiplier = this.getStreakMultiplier();
    coins = Math.floor(coins * streakMultiplier.coins);
    exp = Math.floor(exp * streakMultiplier.exp);

    // 宠物类型特殊效果
    const petConfig = GameData.PET_TYPES[this.pet.type];
    if (petConfig) {
      if (this.pet.type === 'cat') {
        // 灵巧学习：任务完成速度+15%（额外经验奖励）
        exp = Math.floor(exp * 1.15);
      }
    }

    // 亲密度奖励
    const intimacy = Math.floor(5 * completionRate);

    return {
      coins: Math.max(1, coins),
      exp: Math.max(1, exp),
      intimacy: intimacy
    };
  }

  // 获取连击倍率
  getStreakMultiplier() {
    const streak = this.study.currentStreak;
    let coinsMultiplier = 1.0;
    let expMultiplier = 1.0;

    if (streak >= 30) {
      coinsMultiplier = 2.0;
      expMultiplier = 2.0;
    } else if (streak >= 14) {
      coinsMultiplier = 1.5;
      expMultiplier = 1.5;
    } else if (streak >= 7) {
      coinsMultiplier = 1.3;
      expMultiplier = 1.3;
    } else if (streak >= 3) {
      coinsMultiplier = 1.1;
      expMultiplier = 1.1;
    }

    // 小奶狗特殊效果：连续学习奖励翻倍
    if (this.pet.type === 'dog' && streak >= 3) {
      coinsMultiplier *= 2;
    }

    return { coins: coinsMultiplier, exp: expMultiplier };
  }

  // 检查是否完美完成
  checkPerfectCompletion(taskId) {
    const task = this.tasks[taskId] || this.gameState.state.activeTask;
    if (!task) return false;
    return task.completionRate >= 0.95;
  }

  // 获取学习统计
  getStudyStats() {
    return {
      totalMinutes: this.study.totalMinutes,
      totalHours: Math.floor(this.study.totalMinutes / 60),
      tasksCompleted: this.study.tasksCompleted,
      currentStreak: this.study.currentStreak,
      maxStreak: this.study.maxStreak,
      perfectTasks: this.study.perfectTasks,
      pomodorosCompleted: this.study.pomodorosCompleted,
      subjectStats: { ...this.study.subjectStats }
    };
  }

  // 获取学科分布
  getSubjectDistribution() {
    const total = this.study.totalMinutes || 1;
    const distribution = {};
    for (const key in this.study.subjectStats) {
      const stat = this.study.subjectStats[key];
      distribution[key] = {
        ...GameData.SUBJECTS[key],
        minutes: stat.minutes,
        tasks: stat.tasks,
        percentage: Math.round((stat.minutes / total) * 100)
      };
    }
    return distribution;
  }

  // 获取今日进度
  getTodayProgress() {
    return {
      minutes: this.study.todayMinutes,
      tasks: this.study.todayTasks,
      hours: Math.floor(this.study.todayMinutes / 60)
    };
  }
}


// ============================================================
// 第5部分：商店管理类 (ShopManager)
// ============================================================

class ShopManager {
  constructor(gameState) {
    this.gameState = gameState;
  }

  // 获取玩家状态引用
  get player() {
    return this.gameState.state.player;
  }

  // 获取背包引用
  get inventory() {
    return this.gameState.state.inventory;
  }

  // 购买道具
  buyItem(itemId) {
    const itemDef = GameData.SHOP_ITEMS[itemId];
    if (!itemDef) {
      return { success: false, message: '道具不存在' };
    }

    // 检查是否买得起
    if (!this.canAfford(itemDef.price, itemDef.currency)) {
      const currencyName = itemDef.currency === 'diamonds' ? '钻石' : '金币';
      return { success: false, message: `${currencyName}不足` };
    }

    // 扣除货币
    if (itemDef.currency === 'diamonds') {
      this.player.diamonds -= itemDef.price;
    } else {
      this.player.coins -= itemDef.price;
    }

    // 添加到背包
    this.inventory.items.push({
      id: itemId,
      name: itemDef.name,
      obtainedAt: Date.now()
    });

    return {
      success: true,
      message: `购买成功！获得「${itemDef.name}」`,
      item: itemDef
    };
  }

  // 购买装饰
  buyDecoration(decoId) {
    const decoDef = GameData.DECORATIONS[decoId];
    if (!decoDef) {
      return { success: false, message: '装饰不存在' };
    }

    // 检查是否已拥有
    if (this.inventory.decorations.find(d => d.id === decoId)) {
      return { success: false, message: '已经拥有该装饰' };
    }

    // 检查是否买得起
    if (!this.canAfford(decoDef.price, decoDef.currency)) {
      const currencyName = decoDef.currency === 'diamonds' ? '钻石' : '金币';
      return { success: false, message: `${currencyName}不足` };
    }

    // 扣除货币
    if (decoDef.currency === 'diamonds') {
      this.player.diamonds -= decoDef.price;
    } else {
      this.player.coins -= decoDef.price;
    }

    // 添加到装饰列表
    this.inventory.decorations.push({
      id: decoId,
      name: decoDef.name,
      obtainedAt: Date.now()
    });

    return {
      success: true,
      message: `购买成功！获得装饰「${decoDef.name}」`,
      decoration: decoDef
    };
  }

  // 使用道具
  useItem(itemId) {
    const itemDef = GameData.SHOP_ITEMS[itemId];
    if (!itemDef) {
      return { success: false, message: '道具不存在' };
    }

    // 检查背包中是否有该道具
    const itemIndex = this.inventory.items.findIndex(i => i.id === itemId);
    if (itemIndex === -1) {
      return { success: false, message: '背包中没有该道具' };
    }

    // 从背包中移除
    this.inventory.items.splice(itemIndex, 1);

    // 应用效果
    const pet = this.gameState.state.pet;
    if (itemDef.effect.hunger) {
      pet.hunger = Math.min(100, pet.hunger + itemDef.effect.hunger);
    }
    if (itemDef.effect.happiness) {
      pet.happiness = Math.min(100, pet.happiness + itemDef.effect.happiness);
    }
    if (itemDef.effect.energy) {
      pet.energy = Math.min(100, pet.energy + itemDef.effect.energy);
    }
    if (itemDef.effect.health) {
      pet.health = Math.min(100, pet.health + itemDef.effect.health);
    }
    if (itemDef.effect.exp) {
      // 经验药水直接给宠物加经验
      pet.exp += itemDef.effect.exp;
    }

    return {
      success: true,
      message: `使用了「${itemDef.name}」`,
      effects: itemDef.effect
    };
  }

  // 装备装饰
  equipDecoration(decoId) {
    const decoDef = GameData.DECORATIONS[decoId];
    if (!decoDef) {
      return { success: false, message: '装饰不存在' };
    }

    // 检查是否拥有
    if (!this.inventory.decorations.find(d => d.id === decoId)) {
      return { success: false, message: '还没有购买该装饰' };
    }

    // 装备到对应槽位
    const slot = decoDef.type;
    this.gameState.state.pet.decorations[slot] = decoId;

    return {
      success: true,
      message: `装备了「${decoDef.name}」`,
      slot: slot
    };
  }

  // 卸下装饰
  unequipDecoration(slot) {
    if (!this.gameState.state.pet.decorations[slot]) {
      return { success: false, message: '该槽位没有装备装饰' };
    }

    const unequippedId = this.gameState.state.pet.decorations[slot];
    this.gameState.state.pet.decorations[slot] = null;

    const decoDef = GameData.DECORATIONS[unequippedId];
    return {
      success: true,
      message: `卸下了「${decoDef ? decoDef.name : '装饰'}」`,
      slot: slot
    };
  }

  // 获取商店道具列表
  getShopItems() {
    return Object.values(GameData.SHOP_ITEMS).map(item => ({
      ...item,
      canAfford: this.canAfford(item.price, item.currency)
    }));
  }

  // 获取玩家背包
  getPlayerInventory() {
    return {
      items: this.inventory.items.map(item => {
        const def = GameData.SHOP_ITEMS[item.id];
        return { ...item, ...def };
      }),
      decorations: this.inventory.decorations.map(deco => {
        const def = GameData.DECORATIONS[deco.id];
        return { ...deco, ...def };
      })
    };
  }

  // 检查是否买得起
  canAfford(price, currency) {
    if (currency === 'diamonds') {
      return this.player.diamonds >= price;
    }
    return this.player.coins >= price;
  }
}


// ============================================================
// 第6部分：成就管理类 (AchievementManager)
// ============================================================

class AchievementManager {
  constructor(gameState) {
    this.gameState = gameState;
  }

  // 获取成就状态引用
  get achievements() {
    return this.gameState.state.achievements;
  }

  // 检查所有成就条件
  checkAchievements() {
    const newlyUnlocked = [];
    // 检查主成就
    for (const id in GameData.ACHIEVEMENTS) {
      const achievement = GameData.ACHIEVEMENTS[id];
      if (!this.achievements.unlocked.includes(id)) {
        if (achievement.condition(this.gameState.state)) {
          this.unlockAchievement(id);
          newlyUnlocked.push(achievement);
        }
      }
    }
    // 检查小游戏成就
    for (const id in GameData.MINI_GAME_ACHIEVEMENTS) {
      const achievement = GameData.MINI_GAME_ACHIEVEMENTS[id];
      if (!this.achievements.unlocked.includes(id)) {
        if (achievement.condition(this.gameState.state)) {
          this.unlockAchievement(id);
          newlyUnlocked.push(achievement);
        }
      }
    }
    return newlyUnlocked;
  }

  // 解锁成就
  unlockAchievement(achievementId) {
    if (this.achievements.unlocked.includes(achievementId)) {
      return { success: false, message: '成就已经解锁' };
    }

    const achievement = GameData.ACHIEVEMENTS[achievementId] || GameData.MINI_GAME_ACHIEVEMENTS[achievementId];
    if (!achievement) {
      return { success: false, message: '成就不存在' };
    }

    this.achievements.unlocked.push(achievementId);

    // 发放奖励
    const player = this.gameState.state.player;
    const pet = this.gameState.state.pet;
    if (achievement.reward.coins) {
      player.coins += achievement.reward.coins;
    }
    if (achievement.reward.diamonds) {
      player.diamonds += achievement.reward.diamonds;
    }
    if (achievement.reward.exp) {
      pet.exp += achievement.reward.exp;
    }

    return {
      success: true,
      message: `成就解锁：「${achievement.name}」`,
      achievement: achievement
    };
  }

  // 获取成就进度
  getAchievementProgress(achievementId) {
    const achievement = GameData.ACHIEVEMENTS[achievementId];
    if (!achievement) return null;

    const isUnlocked = this.achievements.unlocked.includes(achievementId);

    // 根据成就类型返回进度信息
    let progress = {};
    const state = this.gameState.state;

    switch (achievementId) {
      case 'first_task':
        progress = { current: state.study.tasksCompleted, target: 1 };
        break;
      case 'study_10':
        progress = { current: state.study.tasksCompleted, target: 10 };
        break;
      case 'study_50':
        progress = { current: state.study.tasksCompleted, target: 50 };
        break;
      case 'study_hours':
        progress = { current: state.study.totalMinutes, target: 600, unit: '分钟' };
        break;
      case 'perfect_5':
        progress = { current: state.study.perfectTasks, target: 5 };
        break;
      case 'first_evolution':
        progress = { current: state.pet.evolution, target: 1 };
        break;
      case 'max_intimacy':
        progress = { current: Math.floor(state.pet.intimacy), target: 100 };
        break;
      case 'level_30':
        progress = { current: state.pet.level, target: 30 };
        break;
      case 'level_50':
        progress = { current: state.pet.level, target: 50 };
        break;
      case 'all_skills':
        const petType = state.pet.type;
        const typeSkills = Object.values(GameData.SKILLS).filter(
          s => s.type === petType || s.type === 'study' || s.type === 'buff'
        );
        const unlockedCount = state.pet.skills.filter(
          sk => typeSkills.some(ts => ts.id === sk.id)
        ).length;
        progress = { current: unlockedCount, target: typeSkills.length };
        break;
      case 'streak_7':
        progress = { current: state.player.dailyStreak, target: 7 };
        break;
      case 'streak_30':
        progress = { current: state.player.dailyStreak, target: 30 };
        break;
      case 'battle_win_10':
        progress = { current: state.battle.wins, target: 10 };
        break;
      case 'collector':
        progress = { current: state.inventory.pets.length, target: 3 };
        break;
      default:
        progress = { current: isUnlocked ? 1 : 0, target: 1 };
    }

    return {
      ...achievement,
      unlocked: isUnlocked,
      progress: progress,
      percentage: Math.min(100, Math.floor((progress.current / progress.target) * 100))
    };
  }

  // 获取所有成就列表
  getAllAchievements() {
    const result = [];
    for (const id in GameData.ACHIEVEMENTS) {
      result.push(this.getAchievementProgress(id));
    }
    return result;
  }

  // 获取已解锁数量
  getUnlockedCount() {
    return this.achievements.unlocked.length;
  }
}


// ============================================================
// 第7部分：每日管理类 (DailyManager)
// ============================================================

class DailyManager {
  constructor(gameState) {
    this.gameState = gameState;
  }

  // 获取每日状态引用
  get daily() {
    return this.gameState.state.daily;
  }

  // 获取玩家状态引用
  get player() {
    return this.gameState.state.player;
  }

  // 获取宠物状态引用
  get pet() {
    return this.gameState.state.pet;
  }

  // 每日签到
  checkin() {
    // 检查是否新的一天
    this.checkNewDay();

    const today = new Date().toDateString();
    if (this.daily.lastCheckin === today) {
      return { success: false, message: '今天已经签到过了' };
    }

    // 更新签到天数
    this.daily.checkinDay = (this.daily.checkinDay % 7) + 1;
    this.daily.lastCheckin = today;

    // 更新连续签到天数
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    if (this.player.lastLogin) {
      const lastLoginDate = new Date(this.player.lastLogin).toDateString();
      if (lastLoginDate === yesterday) {
        this.player.dailyStreak++;
      } else if (lastLoginDate !== today) {
        this.player.dailyStreak = 1;
      }
    } else {
      this.player.dailyStreak = 1;
    }
    this.player.maxStreak = Math.max(this.player.maxStreak, this.player.dailyStreak);
    this.player.lastLogin = Date.now();

    // 获取签到奖励
    const reward = this.getCheckinReward(this.daily.checkinDay);

    // 发放奖励
    if (reward.coins) this.player.coins += reward.coins;
    if (reward.diamonds) this.player.diamonds += reward.diamonds;
    if (reward.exp) this.pet.exp += reward.exp;

    // 发放签到道具
    if (reward.items && reward.items.length > 0) {
      for (const itemId of reward.items) {
        this.gameState.state.inventory.items.push({
          id: itemId,
          name: GameData.SHOP_ITEMS[itemId] ? GameData.SHOP_ITEMS[itemId].name : itemId,
          obtainedAt: Date.now()
        });
      }
    }

    return {
      success: true,
      message: `签到成功！第${this.daily.checkinDay}天`,
      day: this.daily.checkinDay,
      reward: reward,
      streak: this.player.dailyStreak
    };
  }

  // 获取签到奖励
  getCheckinReward(day) {
    const dayIndex = ((day - 1) % 7);
    return GameData.DAILY_CHECKIN_REWARDS[dayIndex] || GameData.DAILY_CHECKIN_REWARDS[0];
  }

  // 重置每日任务（新的一天）
  resetDaily() {
    this.daily.completedTasks = 0;
    this.daily.interactedPet = false;
    this.daily.challengeCompleted = false;
    this.daily.challengeProgress = 0;
    this.daily.challengeTarget = 0;

    // 重置今日学习统计
    this.gameState.state.study.todayMinutes = 0;
    this.gameState.state.study.todayTasks = 0;

    // 生成新的每日挑战
    this.generateDailyChallenge();
  }

  // 检查是否新的一天
  checkNewDay() {
    const today = new Date().toDateString();
    const lastCheckin = this.daily.lastCheckin;

    if (lastCheckin !== today) {
      this.resetDaily();
      return true;
    }
    return false;
  }

  // 生成每日挑战
  generateDailyChallenge() {
    const challenges = [
      { type: 'study_time', name: '学习达人', desc: '今日学习30分钟', target: 30, unit: '分钟' },
      { type: 'tasks', name: '任务高手', desc: '今日完成3个任务', target: 3, unit: '个' },
      { type: 'pet_care', name: '宠物护理', desc: '与宠物互动5次', target: 5, unit: '次' },
      { type: 'coins', name: '金币猎手', desc: '今日获得100金币', target: 100, unit: '金币' }
    ];

    // 随机选择一个挑战
    const challenge = challenges[Math.floor(Math.random() * challenges.length)];
    this.daily.challengeType = challenge.type;
    this.daily.challengeTarget = challenge.target;
    this.daily.challengeProgress = 0;
    this.daily.challengeCompleted = false;

    return challenge;
  }

  // 完成每日挑战
  completeDailyChallenge() {
    if (this.daily.challengeCompleted) {
      return { success: false, message: '今日挑战已完成' };
    }

    this.daily.challengeCompleted = true;

    // 奖励
    const reward = { coins: 50, diamonds: 2, exp: 80 };
    this.player.coins += reward.coins;
    this.player.diamonds += reward.diamonds;
    this.pet.exp += reward.exp;

    return {
      success: true,
      message: '每日挑战完成！',
      reward: reward
    };
  }

  // 更新每日挑战进度
  updateChallengeProgress(type, amount) {
    if (this.daily.challengeCompleted) return;
    if (this.daily.challengeType === type) {
      this.daily.challengeProgress = Math.min(
        this.daily.challengeTarget,
        this.daily.challengeProgress + amount
      );
      // 检查是否完成挑战
      if (this.daily.challengeProgress >= this.daily.challengeTarget) {
        this.completeDailyChallenge();
        return true; // 挑战完成
      }
    }
    return false;
  }

  // 获取每日任务列表
  getDailyTasks() {
    return [
      {
        id: 'checkin',
        name: '每日签到',
        desc: '每天签到领取奖励',
        completed: this.daily.lastCheckin === new Date().toDateString(),
        reward: '金币+经验'
      },
      {
        id: 'study',
        name: '学习任务',
        desc: '完成至少1个学习任务',
        completed: this.daily.completedTasks >= 1,
        reward: '金币+20'
      },
      {
        id: 'pet_interact',
        name: '宠物互动',
        desc: '与宠物互动至少1次',
        completed: this.daily.interactedPet,
        reward: '亲密度+10'
      },
      {
        id: 'challenge',
        name: '每日挑战',
        desc: this._getChallengeDesc(),
        completed: this.daily.challengeCompleted,
        reward: '金币+50, 钻石+2'
      }
    ];
  }

  // 获取挑战描述
  _getChallengeDesc() {
    const challenges = {
      study_time: `今日学习${this.daily.challengeTarget}分钟`,
      tasks: `今日完成${this.daily.challengeTarget}个任务`,
      pet_care: `与宠物互动${this.daily.challengeTarget}次`,
      coins: `今日获得${this.daily.challengeTarget}金币`
    };
    return challenges[this.daily.challengeType] || '完成每日挑战';
  }

  // 获取每日任务完成进度
  getDailyProgress() {
    const tasks = this.getDailyTasks();
    const completed = tasks.filter(t => t.completed).length;
    return {
      total: tasks.length,
      completed: completed,
      percentage: Math.floor((completed / tasks.length) * 100),
      tasks: tasks
    };
  }
}


// ============================================================
// 第8部分：对战管理类 (BattleManager)
// ============================================================

class BattleManager {
  constructor(gameState, petManager) {
    this.gameState = gameState;
    this.petManager = petManager;
    this.battleState = null; // 当前对战状态
  }

  // 获取对战数据引用
  get battle() {
    return this.gameState.state.battle;
  }

  // 获取宠物状态引用
  get pet() {
    return this.gameState.state.pet;
  }

  // 获取玩家状态引用
  get player() {
    return this.gameState.state.player;
  }

  // 段位定义（静态属性）
  static RANKS = [
    { name: '青铜', minPoints: 0 },
    { name: '白银', minPoints: 100 },
    { name: '黄金', minPoints: 300 },
    { name: '铂金', minPoints: 600 },
    { name: '钻石', minPoints: 1000 },
    { name: '大师', minPoints: 1500 },
    { name: '王者', minPoints: 2500 }
  ];

  // 开始对战
  startBattle(opponent) {
    if (this.battleState && this.battleState.active) {
      return { success: false, message: '已有对战正在进行' };
    }

    // 检查宠物精力
    if (this.pet.energy < 10) {
      return { success: false, message: '宠物精力不足，无法对战' };
    }

    const opp = opponent || this.generateOpponent();

    // 初始化对战状态
    this.battleState = {
      active: true,
      turn: 1,
      player: {
        name: this.pet.nickname || this.pet.name,
        currentHp: this.petManager.getStats().hp,
        maxHp: this.petManager.getStats().hp,
        attack: this.petManager.getStats().attack,
        defense: this.petManager.getStats().defense,
        speed: this.petManager.getStats().speed,
        buffs: [], // 增益/减益效果
        skills: this.pet.skills.map(s => ({ ...s, def: GameData.SKILLS[s.id] }))
      },
      enemy: {
        name: opp.name,
        currentHp: opp.stats.hp,
        maxHp: opp.stats.hp,
        attack: opp.stats.attack,
        defense: opp.stats.defense,
        speed: opp.stats.speed,
        buffs: [],
        skills: opp.skills || []
      },
      log: [],
      result: null
    };

    // 消耗精力
    this.pet.energy = Math.max(0, this.pet.energy - 10);

    return {
      success: true,
      message: `对战开始！对手：${opp.name}`,
      battleState: this.battleState
    };
  }

  // 玩家行动
  playerAction(action) {
    if (!this.battleState || !this.battleState.active) {
      return { success: false, message: '没有正在进行的对战' };
    }

    const result = { actions: [], turnEnd: false };

    // 判断先手（速度高先手）
    const playerFirst = this.battleState.player.speed >= this.battleState.enemy.speed;

    if (playerFirst) {
      // 玩家先手
      result.actions.push(this._executeAction(this.battleState.player, this.battleState.enemy, action, 'player'));
      // 检查敌方是否被击败
      if (this.battleState.enemy.currentHp <= 0) {
        return this._endBattle('win', result);
      }
      // 敌方回合
      result.actions.push(this.enemyTurn());
      // 检查玩家是否被击败
      if (this.battleState.player.currentHp <= 0) {
        return this._endBattle('lose', result);
      }
    } else {
      // 敌方先手
      result.actions.push(this.enemyTurn());
      if (this.battleState.player.currentHp <= 0) {
        return this._endBattle('lose', result);
      }
      result.actions.push(this._executeAction(this.battleState.player, this.battleState.enemy, action, 'player'));
      if (this.battleState.enemy.currentHp <= 0) {
        return this._endBattle('win', result);
      }
    }

    // 处理回合结束效果
    this._processTurnEnd();

    this.battleState.turn++;
    result.turn = this.battleState.turn;

    return { success: true, ...result };
  }

  // 执行行动
  _executeAction(attacker, defender, action, who) {
    const actionEntry = { who: who, type: action };

    switch (action) {
      case 'attack': {
        // 普通攻击
        const damage = this.calculateDamage(attacker, defender, null);
        defender.currentHp = Math.max(0, defender.currentHp - damage.damage);
        actionEntry.damage = damage.damage;
        actionEntry.message = `${attacker.name}发动攻击，造成${damage.damage}点伤害`;
        break;
      }
      case 'defend': {
        // 防御：本回合防御力翻倍
        attacker.buffs.push({ type: 'defend', value: 1.0, duration: 1 });
        actionEntry.message = `${attacker.name}进入防御姿态`;
        break;
      }
      case 'heal': {
        // 恢复：恢复最大HP的15%
        const healAmount = Math.floor(attacker.maxHp * 0.15);
        attacker.currentHp = Math.min(attacker.maxHp, attacker.currentHp + healAmount);
        actionEntry.healAmount = healAmount;
        actionEntry.message = `${attacker.name}恢复了${healAmount}点HP`;
        // 如果是敌方回血，增加计数
        if (who === 'enemy' && this.battleState) {
          if (!this.battleState.enemyHealCount) this.battleState.enemyHealCount = 0;
          this.battleState.enemyHealCount++;
        }
        break;
      }
      default: {
        // 使用技能
        if (who === 'player') {
          const skillEntry = attacker.skills.find(s => s.id === action);
          if (skillEntry && skillEntry.def) {
            const damage = this.calculateDamage(attacker, defender, skillEntry);
            defender.currentHp = Math.max(0, defender.currentHp - damage.damage);
            actionEntry.damage = damage.damage;
            actionEntry.skill = skillEntry.def.name;
            actionEntry.message = `${attacker.name}使用了「${skillEntry.def.name}」，造成${damage.damage}点伤害`;

            // 处理技能附加效果
            if (skillEntry.def.effect.defenseBoost) {
              attacker.buffs.push({
                type: 'defense',
                value: skillEntry.def.effect.defenseBoost,
                duration: skillEntry.def.effect.duration || 2
              });
              actionEntry.message += '，防御力提升';
            }
            if (skillEntry.def.effect.healPercent) {
              const heal = Math.floor(attacker.maxHp * skillEntry.def.effect.healPercent);
              attacker.currentHp = Math.min(attacker.maxHp, attacker.currentHp + heal);
              actionEntry.message += `，恢复${heal}点HP`;
            }
            if (skillEntry.def.effect.burn) {
              defender.buffs.push({ type: 'burn', value: 0.05, duration: 3 });
              actionEntry.message += '，敌方被灼烧';
            }
            if (skillEntry.def.effect.stunChance && Math.random() < skillEntry.def.effect.stunChance) {
              defender.buffs.push({ type: 'stun', duration: 1 });
              actionEntry.message += '，敌方被眩晕';
            }
          }
        }
        break;
      }
    }

    return actionEntry;
  }

  // 敌方回合
  enemyTurn() {
    if (!this.battleState || !this.battleState.active) return null;

    const enemy = this.battleState.enemy;
    const player = this.battleState.player;

    // 检查是否被眩晕
    const stunBuff = enemy.buffs.find(b => b.type === 'stun');
    if (stunBuff) {
      stunBuff.duration--;
      if (stunBuff.duration <= 0) {
        enemy.buffs = enemy.buffs.filter(b => b !== stunBuff);
      }
      return { who: 'enemy', type: 'stunned', message: `${enemy.name}被眩晕，无法行动` };
    }

    // AI决策逻辑
    const hpPercent = enemy.currentHp / enemy.maxHp;
    let action;

    // 限制敌方回血：每场战斗最多回血2次
    if (!this.battleState.enemyHealCount) this.battleState.enemyHealCount = 0;
    const canHeal = this.battleState.enemyHealCount < 2;

    if (hpPercent < 0.25 && canHeal && Math.random() < 0.35) {
      action = 'heal'; // 低血量时小概率恢复，最多2次
    } else if (enemy.skills && enemy.skills.length > 0 && Math.random() < 0.4) {
      // 随机使用技能
      const randomSkill = enemy.skills[Math.floor(Math.random() * enemy.skills.length)];
      action = randomSkill.id || 'attack';
    } else if (hpPercent < 0.5 && Math.random() < 0.3) {
      action = 'defend'; // 中等血量时偶尔防御
    } else {
      action = 'attack'; // 默认攻击
    }

    return this._executeAction(enemy, player, action, 'enemy');
  }

  // 计算伤害
  calculateDamage(attacker, defender, skill) {
    let baseAttack = attacker.attack;
    let baseDefense = defender.defense;

    // 应用buff
    const defendBuff = defender.buffs.find(b => b.type === 'defend');
    if (defendBuff) {
      baseDefense *= 2;
    }
    const defenseBuff = defender.buffs.find(b => b.type === 'defense');
    if (defenseBuff) {
      baseDefense *= (1 + defenseBuff.value);
    }

    // 基础伤害公式
    let damageMultiplier = 1.0;
    if (skill && skill.def) {
      damageMultiplier = skill.def.effect.damageMultiplier || 1.0;
      // 加上等级加成
      if (skill.def.levelBonus && skill.def.levelBonus.damageMultiplier) {
        damageMultiplier += (skill.level - 1) * skill.def.levelBonus.damageMultiplier;
      }
    }

    // 伤害 = (攻击力 * 倍率 - 防御力 * 0.5) * 随机浮动
    let damage = (baseAttack * damageMultiplier) - (baseDefense * 0.5);
    damage = Math.max(1, damage); // 最低1点伤害

    // 随机浮动 85%~115%
    const randomFactor = 0.85 + Math.random() * 0.3;
    damage = Math.floor(damage * randomFactor);

    // 暴击判定（10%暴击率，1.5倍暴击伤害）
    const isCrit = Math.random() < 0.1;
    if (isCrit) {
      damage = Math.floor(damage * 1.5);
    }

    return { damage: Math.max(1, damage), isCrit: isCrit };
  }

  // 检查对战是否结束
  checkBattleEnd() {
    if (!this.battleState) return null;
    if (this.battleState.player.currentHp <= 0) return 'lose';
    if (this.battleState.enemy.currentHp <= 0) return 'win';
    return null;
  }

  // 结束对战
  _endBattle(result, actionResult) {
    this.battleState.active = false;
    this.battleState.result = result;

    const rewards = { coins: 0, exp: 0, rankPoints: 0 };

    if (result === 'win') {
      // 胜利奖励
      rewards.coins = 20 + Math.floor(Math.random() * 20);
      rewards.exp = 30 + Math.floor(Math.random() * 30);
      rewards.rankPoints = 15 + Math.floor(Math.random() * 10);

      this.battle.wins++;
      this.battle.winStreak++;
      this.battle.maxWinStreak = Math.max(this.battle.maxWinStreak, this.battle.winStreak);
      this.battle.rankPoints += rewards.rankPoints;

      // 检查段位提升
      this._updateRank();
    } else {
      // 失败
      rewards.coins = 5;
      rewards.exp = 10;
      rewards.rankPoints = -5;

      this.battle.losses++;
      this.battle.winStreak = 0;
      this.battle.rankPoints = Math.max(0, this.battle.rankPoints + rewards.rankPoints);
      this._updateRank();
    }

    // 发放奖励
    this.player.coins += rewards.coins;
    this.pet.exp += rewards.exp;

    // 亲密度变化
    if (result === 'win') {
      this.pet.intimacy = Math.min(100, this.pet.intimacy + 3);
    } else {
      this.pet.intimacy = Math.max(0, this.pet.intimacy - 1);
    }

    actionResult.result = result;
    actionResult.rewards = rewards;
    actionResult.battleState = this.battleState;

    return { success: true, ...actionResult };
  }

  // 更新段位
  _updateRank() {
    const ranks = [
      { name: '青铜', minPoints: 0 },
      { name: '白银', minPoints: 100 },
      { name: '黄金', minPoints: 300 },
      { name: '铂金', minPoints: 600 },
      { name: '钻石', minPoints: 1000 },
      { name: '大师', minPoints: 1500 },
      { name: '王者', minPoints: 2500 }
    ];

    let currentRank = ranks[0].name;
    for (const rank of ranks) {
      if (this.battle.rankPoints >= rank.minPoints) {
        currentRank = rank.name;
      }
    }
    this.battle.rank = currentRank;
  }

  // 处理回合结束效果
  _processTurnEnd() {
    // 处理灼烧效果
    for (const side of [this.battleState.player, this.battleState.enemy]) {
      const burnBuff = side.buffs.find(b => b.type === 'burn');
      if (burnBuff) {
        const burnDamage = Math.floor(side.maxHp * burnBuff.value);
        side.currentHp = Math.max(0, side.currentHp - burnDamage);
        burnBuff.duration--;
        if (burnBuff.duration <= 0) {
          side.buffs = side.buffs.filter(b => b !== burnBuff);
        }
      }

      // 减少其他buff持续时间
      side.buffs = side.buffs.filter(b => {
        if (b.duration !== undefined && b.type !== 'burn') {
          b.duration--;
          return b.duration > 0;
        }
        return true;
      });
    }
  }

  // 获取当前排名
  getRank() {
    return {
      rank: this.battle.rank,
      rankPoints: this.battle.rankPoints,
      wins: this.battle.wins,
      losses: this.battle.losses,
      winRate: this.battle.wins + this.battle.losses > 0
        ? Math.floor((this.battle.wins / (this.battle.wins + this.battle.losses)) * 100)
        : 0,
      winStreak: this.battle.winStreak,
      maxWinStreak: this.battle.maxWinStreak
    };
  }

  // 生成AI对手
  generateOpponent() {
    const petTypes = ['dragon', 'cat', 'dog'];
    const type = petTypes[Math.floor(Math.random() * petTypes.length)];
    const petConfig = GameData.PET_TYPES[type];

    // 根据玩家等级生成对手（在玩家等级上下浮动5级）
    const playerLevel = this.pet.level;
    const opponentLevel = Math.max(1, playerLevel + Math.floor(Math.random() * 11) - 5);

    // 根据等级计算属性
    const levelMultiplier = 1 + (opponentLevel - 1) * 0.1;
    const stats = {
      attack: Math.floor(petConfig.baseStats.attack * levelMultiplier),
      defense: Math.floor(petConfig.baseStats.defense * levelMultiplier),
      speed: Math.floor(petConfig.baseStats.speed * levelMultiplier),
      hp: Math.floor(petConfig.baseStats.hp * levelMultiplier)
    };

    // 生成对手技能
    const allSkills = Object.values(GameData.SKILLS).filter(s => s.type === type);
    const numSkills = Math.min(allSkills.length, Math.floor(opponentLevel / 10) + 1);
    const shuffled = [...allSkills].sort(() => Math.random() - 0.5);
    const skills = shuffled.slice(0, numSkills).map(s => ({
      id: s.id,
      level: Math.min(s.maxLevel, Math.floor(opponentLevel / 10) + 1),
      def: s
    }));

    // 随机名称前缀
    const prefixes = ['野生的', '强大的', '敏捷的', '凶猛的', '神秘的', '勇猛的'];
    const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];

    return {
      name: prefix + petConfig.name,
      type: type,
      level: opponentLevel,
      stats: stats,
      skills: skills
    };
  }

  // 获取对战状态
  getBattleState() {
    return this.battleState;
  }
}


// ============================================================
// 第9部分：装饰管理类 (DecorationManager)
// ============================================================

class DecorationManager {
  constructor(gameState) {
    this.gameState = gameState;
  }

  // 获取拥有的装饰
  getOwnedDecorations() {
    return this.gameState.state.inventory.decorations.map(deco => {
      const def = GameData.DECORATIONS[deco.id];
      return {
        ...deco,
        ...(def || {}),
        rarityName: def ? GameData.RARITY_NAMES[def.rarity] : '未知',
        rarityColor: def ? GameData.RARITY_COLORS[def.rarity] : '#AAAAAA'
      };
    });
  }

  // 获取已装备的装饰
  getEquippedDecorations() {
    const equipped = this.gameState.state.pet.decorations;
    const result = {};
    for (const slot in equipped) {
      if (equipped[slot]) {
        const def = GameData.DECORATIONS[equipped[slot]];
        result[slot] = {
          id: equipped[slot],
          ...(def || {}),
          rarityName: def ? GameData.RARITY_NAMES[def.rarity] : '未知',
          rarityColor: def ? GameData.RARITY_COLORS[def.rarity] : '#AAAAAA'
        };
      } else {
        result[slot] = null;
      }
    }
    return result;
  }

  // 装备装饰到指定槽位
  equipDecoration(decoId, slot) {
    const decoDef = GameData.DECORATIONS[decoId];
    if (!decoDef) {
      return { success: false, message: '装饰不存在' };
    }

    // 检查是否拥有
    if (!this.gameState.state.inventory.decorations.find(d => d.id === decoId)) {
      return { success: false, message: '还没有购买该装饰' };
    }

    // 检查槽位是否匹配
    if (decoDef.type !== slot) {
      return { success: false, message: `该装饰不能装备到${slot}槽位` };
    }

    // 装备
    this.gameState.state.pet.decorations[slot] = decoId;

    return {
      success: true,
      message: `装备了「${decoDef.name}」到${slot}槽位`,
      slot: slot,
      decoration: decoDef
    };
  }

  // 卸下装饰
  unequipDecoration(slot) {
    const validSlots = ['head', 'body', 'accessory', 'background'];
    if (!validSlots.includes(slot)) {
      return { success: false, message: '无效的槽位' };
    }

    if (!this.gameState.state.pet.decorations[slot]) {
      return { success: false, message: '该槽位没有装备装饰' };
    }

    const unequippedId = this.gameState.state.pet.decorations[slot];
    this.gameState.state.pet.decorations[slot] = null;

    const decoDef = GameData.DECORATIONS[unequippedId];
    return {
      success: true,
      message: `卸下了「${decoDef ? decoDef.name : '装饰'}」`,
      slot: slot
    };
  }

  // 获取可用槽位
  getAvailableSlots() {
    return [
      { id: 'head', name: '头饰', icon: '🎩' },
      { id: 'body', name: '身体', icon: '👔' },
      { id: 'accessory', name: '配饰', icon: '💍' },
      { id: 'background', name: '背景', icon: '🖼️' }
    ];
  }
}


// ============================================================
// 第10部分：稀有宠物管理类 (RarePetManager)
// ============================================================

class RarePetManager {
  constructor(gameState) {
    this.gameState = gameState;
  }

  // 获取拥有的宠物列表
  getOwnedPets() {
    return this.gameState.state.inventory.pets.map(pet => {
      const baseDef = GameData.PET_TYPES[pet.type] || GameData.RARE_PETS[pet.type];
      return {
        ...pet,
        ...(baseDef || {}),
        isRare: !!GameData.RARE_PETS[pet.type],
        rarity: baseDef ? (GameData.RARE_PETS[pet.type] ? GameData.RARE_PETS[pet.type].rarity : 'common') : 'unknown'
      };
    });
  }

  // 获取当前使用的宠物
  getActivePet() {
    return {
      type: this.gameState.state.pet.type,
      name: this.gameState.state.pet.name,
      nickname: this.gameState.state.pet.nickname,
      level: this.gameState.state.pet.level,
      evolution: this.gameState.state.pet.evolution
    };
  }

  // 切换使用的宠物
  switchPet(petId) {
    const petEntry = this.gameState.state.inventory.pets.find(p => p.id === petId || p.type === petId);
    if (!petEntry) {
      return { success: false, message: '没有找到该宠物' };
    }

    // 获取宠物配置
    const petConfig = GameData.PET_TYPES[petEntry.type] || GameData.RARE_PETS[petEntry.type];
    if (!petConfig) {
      return { success: false, message: '宠物配置不存在' };
    }

    // 保存当前宠物状态（简化处理：切换时重置为新宠物的初始状态）
    // 在实际游戏中，这里应该保存每只宠物的独立状态
    const oldPet = this.gameState.state.pet;

    // 初始化新宠物状态
    this.gameState.state.pet = {
      type: petEntry.type,
      name: petConfig.name,
      nickname: petEntry.nickname || petConfig.name,
      level: 1,
      exp: 0,
      hunger: 80,
      happiness: 80,
      energy: 100,
      health: 100,
      intimacy: 0,
      evolution: 0,
      skills: [],
      decorations: { head: null, body: null, accessory: null, background: null },
      stats: { ...petConfig.baseStats },
      skillCooldowns: {},
      interactionCooldowns: { play: 0, pet: 0, rest: 0 }
    };

    return {
      success: true,
      message: `切换到「${petConfig.name}」`,
      pet: this.gameState.state.pet
    };
  }

  // 检查稀有宠物解锁条件
  checkUnlockCondition(petId) {
    const rarePet = GameData.RARE_PETS[petId];
    if (!rarePet) {
      return { success: false, message: '稀有宠物不存在' };
    }

    // 检查是否已拥有
    if (this.gameState.state.inventory.pets.find(p => p.type === petId)) {
      return { success: false, message: '已经拥有该宠物', alreadyOwned: true };
    }

    const canUnlock = rarePet.checkCondition(this.gameState.state);
    return {
      success: true,
      canUnlock: canUnlock,
      pet: rarePet,
      condition: rarePet.unlockCondition
    };
  }

  // 解锁稀有宠物
  unlockPet(petId) {
    const rarePet = GameData.RARE_PETS[petId];
    if (!rarePet) {
      return { success: false, message: '稀有宠物不存在' };
    }

    // 检查是否已拥有
    if (this.gameState.state.inventory.pets.find(p => p.type === petId)) {
      return { success: false, message: '已经拥有该宠物' };
    }

    // 检查解锁条件
    if (!rarePet.checkCondition(this.gameState.state)) {
      return { success: false, message: `解锁条件未满足：${rarePet.unlockCondition}` };
    }

    // 解锁
    this.gameState.state.inventory.pets.push({
      id: petId,
      type: petId,
      name: rarePet.name,
      nickname: rarePet.name,
      obtainedAt: Date.now()
    });

    return {
      success: true,
      message: `恭喜解锁稀有宠物「${rarePet.name}」！`,
      pet: rarePet
    };
  }

  // 获取收集进度
  getCollectionProgress() {
    const totalPets = Object.keys(GameData.PET_TYPES).length + Object.keys(GameData.RARE_PETS).length;
    const ownedPets = this.gameState.state.inventory.pets.length;
    const ownedTypes = this.gameState.state.inventory.pets.map(p => p.type);

    const rareProgress = {};
    for (const id in GameData.RARE_PETS) {
      const rarePet = GameData.RARE_PETS[id];
      rareProgress[id] = {
        ...rarePet,
        owned: ownedTypes.includes(id),
        canUnlock: rarePet.checkCondition(this.gameState.state)
      };
    }

    return {
      total: totalPets,
      owned: ownedPets,
      percentage: Math.floor((ownedPets / totalPets) * 100),
      rarePets: rareProgress
    };
  }
}


// ============================================================
// 第11部分：小游戏管理类 (MiniGameManager)
// ============================================================

class MiniGameManager {
  constructor(gameState) {
    this.gameState = gameState;
  }

  get stats() {
    return this.gameState.state.miniGameStats;
  }

  get player() {
    return this.gameState.state.player;
  }

  get pet() {
    return this.gameState.state.pet;
  }

  // 初始化记忆翻牌游戏
  initMemoryGame(difficulty) {
    const gameDef = GameData.MINI_GAMES.memory;
    const diffDef = gameDef.difficulty[difficulty] || gameDef.difficulty.easy;
    
    // 从图标池中随机选择
    const icons = [...GameData.MEMORY_CARD_ICONS];
    const selected = [];
    for (let i = 0; i < diffDef.pairs; i++) {
      const idx = Math.floor(Math.random() * icons.length);
      selected.push(icons.splice(idx, 1)[0] || '⭐');
    }
    
    // 创建卡片对
    let cards = [];
    selected.forEach((icon, index) => {
      cards.push({ id: index * 2, pairId: index, icon: icon, flipped: false, matched: false });
      cards.push({ id: index * 2 + 1, pairId: index, icon: icon, flipped: false, matched: false });
    });
    
    // 洗牌
    for (let i = cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cards[i], cards[j]] = [cards[j], cards[i]];
    }
    
    return {
      type: 'memory',
      difficulty: difficulty,
      cards: cards,
      flippedCards: [],
      matchedPairs: 0,
      totalPairs: diffDef.pairs,
      moves: 0,
      mistakes: 0,
      startTime: Date.now(),
      timeLimit: diffDef.timeLimit * 1000,
      finished: false,
      won: false
    };
  }

  // 翻牌
  flipCard(gameState, cardId) {
    if (gameState.finished) return { finished: false };
    if (gameState.flippedCards.length >= 2) return { finished: false };
    
    const card = gameState.cards.find(c => c.id === cardId);
    if (!card || card.flipped || card.matched) return { finished: false };
    
    card.flipped = true;
    gameState.flippedCards.push(card);
    gameState.moves++;
    
    // 检查是否翻了两张
    if (gameState.flippedCards.length === 2) {
      const [first, second] = gameState.flippedCards;
      
      if (first.pairId === second.pairId) {
        // 配对成功
        first.matched = true;
        second.matched = true;
        gameState.matchedPairs++;
        gameState.flippedCards = [];
        
        // 检查是否全部完成
        if (gameState.matchedPairs >= gameState.totalPairs) {
          gameState.finished = true;
          gameState.won = true;
          return { matched: true, finished: true, won: true, allMatched: true };
        }
        return { matched: true, finished: false };
      } else {
        // 配对失败
        gameState.mistakes++;
        // 延迟翻回（由UI处理）
        return { matched: false, finished: false, flipBack: true, cards: [first.id, second.id] };
      }
    }
    
    return { flipped: true, finished: false };
  }

  // 翻回不匹配的卡片
  flipBackCards(gameState, cardIds) {
    cardIds.forEach(id => {
      const card = gameState.cards.find(c => c.id === id);
      if (card) card.flipped = false;
    });
    gameState.flippedCards = [];
  }

  // 检查记忆游戏超时
  checkMemoryTimeout(gameState) {
    if (gameState.finished) return null;
    const elapsed = Date.now() - gameState.startTime;
    if (elapsed >= gameState.timeLimit) {
      gameState.finished = true;
      gameState.won = false;
      return { timeout: true };
    }
    return null;
  }

  // 完成记忆游戏结算
  settleMemoryGame(gameState) {
    const diffDef = GameData.MINI_GAMES.memory.difficulty[gameState.difficulty];
    let reward = { coins: 0, exp: 0 };
    let isPerfect = false;
    
    if (gameState.won) {
      // 根据失误次数计算奖励倍率
      const maxMistakes = gameState.totalPairs * 2;
      const mistakeRate = gameState.mistakes / maxMistakes;
      let multiplier = 1.0;
      if (mistakeRate === 0) {
        multiplier = 1.5; // 零失误
        isPerfect = true;
      } else if (mistakeRate < 0.2) {
        multiplier = 1.2;
      } else if (mistakeRate < 0.5) {
        multiplier = 1.0;
      } else {
        multiplier = 0.7;
      }
      
      reward.coins = Math.floor(diffDef.reward.coins * multiplier);
      reward.exp = Math.floor(diffDef.reward.exp * multiplier);
    }
    
    // 更新统计
    this.stats.totalPlayed++;
    this.stats.memoryPlayed++;
    if (isPerfect) this.stats.memoryPerfect++;
    if (gameState.won && gameState.difficulty === 'hard') {
      if (!this.stats.memoryHardWin) this.stats.memoryHardWin = 0;
      this.stats.memoryHardWin++;
    }
    this.stats.totalCoinsEarned += reward.coins;
    this.stats.totalExpEarned += reward.exp;
    this.stats.lastPlayDate = new Date().toDateString();
    
    // 发放奖励
    if (reward.coins > 0) this.player.coins += reward.coins;
    // 经验通过petManager的addExp添加（这里直接加到pet）
    this.pet.exp += reward.exp;
    
    return {
      won: gameState.won,
      reward: reward,
      isPerfect: isPerfect,
      moves: gameState.moves,
      mistakes: gameState.mistakes,
      time: Math.floor((Date.now() - gameState.startTime) / 1000)
    };
  }

  // 生成速算题目
  generateMathQuestion(difficulty) {
    const diffDef = GameData.MINI_GAMES.math.difficulty[difficulty] || GameData.MINI_GAMES.math.difficulty.easy;
    const ops = diffDef.ops;
    const op = ops[Math.floor(Math.random() * ops.length)];
    
    let a, b, answer;
    switch (op) {
      case '+':
        a = Math.floor(Math.random() * diffDef.maxNum) + 1;
        b = Math.floor(Math.random() * diffDef.maxNum) + 1;
        answer = a + b;
        break;
      case '-':
        a = Math.floor(Math.random() * diffDef.maxNum) + 1;
        b = Math.floor(Math.random() * a) + 1; // 确保结果非负
        answer = a - b;
        break;
      case '×':
        a = Math.floor(Math.random() * 12) + 1;
        b = Math.floor(Math.random() * 12) + 1;
        answer = a * b;
        break;
      case '÷':
        b = Math.floor(Math.random() * 12) + 1;
        answer = Math.floor(Math.random() * 12) + 1;
        a = b * answer; // 确保整除
        break;
      default:
        a = 1; b = 1; answer = 2;
    }
    
    return { a, b, op, answer, question: `${a} ${op} ${b} = ?` };
  }

  // 初始化速算游戏
  initMathGame(difficulty) {
    const diffDef = GameData.MINI_GAMES.math.difficulty[difficulty] || GameData.MINI_GAMES.math.difficulty.easy;
    const questions = [];
    for (let i = 0; i < diffDef.count; i++) {
      questions.push(this.generateMathQuestion(difficulty));
    }
    
    return {
      type: 'math',
      difficulty: difficulty,
      questions: questions,
      currentIndex: 0,
      correctCount: 0,
      wrongCount: 0,
      answers: [], // 记录每题是否正确
      startTime: Date.now(),
      timePerQuestion: diffDef.timePerQuestion * 1000,
      finished: false,
      won: false,
      currentQuestionStart: Date.now()
    };
  }

  // 提交速算答案
  submitMathAnswer(gameState, userAnswer) {
    if (gameState.finished) return { finished: false };
    
    const currentQ = gameState.questions[gameState.currentIndex];
    const isCorrect = parseInt(userAnswer) === currentQ.answer;
    
    gameState.answers.push(isCorrect);
    if (isCorrect) {
      gameState.correctCount++;
    } else {
      gameState.wrongCount++;
    }
    
    gameState.currentIndex++;
    
    // 检查是否全部完成
    if (gameState.currentIndex >= gameState.questions.length) {
      gameState.finished = true;
      gameState.won = gameState.correctCount >= Math.ceil(gameState.questions.length * 0.6); // 60%正确率算赢
      return { correct: isCorrect, finished: true, won: gameState.won, allDone: true };
    }
    
    // 下一题
    gameState.currentQuestionStart = Date.now();
    return { correct: isCorrect, finished: false, nextQuestion: gameState.questions[gameState.currentIndex] };
  }

  // 检查速算超时（当前题目）
  checkMathTimeout(gameState) {
    if (gameState.finished) return null;
    const elapsed = Date.now() - gameState.currentQuestionStart;
    if (elapsed >= gameState.timePerQuestion) {
      // 当前题算错
      gameState.answers.push(false);
      gameState.wrongCount++;
      gameState.currentIndex++;
      
      if (gameState.currentIndex >= gameState.questions.length) {
        gameState.finished = true;
        gameState.won = gameState.correctCount >= Math.ceil(gameState.questions.length * 0.6);
        return { timeout: true, finished: true, won: gameState.won };
      }
      
      gameState.currentQuestionStart = Date.now();
      return { timeout: true, finished: false, nextQuestion: gameState.questions[gameState.currentIndex] };
    }
    return null;
  }

  // 完成速算游戏结算
  settleMathGame(gameState) {
    const diffDef = GameData.MINI_GAMES.math.difficulty[gameState.difficulty];
    let reward = { coins: 0, exp: 0 };
    let isPerfect = false;
    
    if (gameState.won) {
      const accuracy = gameState.correctCount / gameState.questions.length;
      let multiplier = 1.0;
      if (accuracy === 1.0) {
        multiplier = 1.5;
        isPerfect = true;
      } else if (accuracy >= 0.8) {
        multiplier = 1.2;
      }
      
      reward.coins = Math.floor(diffDef.reward.coins * multiplier);
      reward.exp = Math.floor(diffDef.reward.exp * multiplier);
    }
    
    // 更新统计
    this.stats.totalPlayed++;
    this.stats.mathPlayed++;
    if (isPerfect) this.stats.mathPerfect++;
    if (gameState.won && gameState.difficulty === 'hard') {
      if (!this.stats.mathHardWin) this.stats.mathHardWin = 0;
      this.stats.mathHardWin++;
    }
    this.stats.totalCoinsEarned += reward.coins;
    this.stats.totalExpEarned += reward.exp;
    this.stats.lastPlayDate = new Date().toDateString();
    
    // 发放奖励
    if (reward.coins > 0) this.player.coins += reward.coins;
    this.pet.exp += reward.exp;
    
    return {
      won: gameState.won,
      reward: reward,
      isPerfect: isPerfect,
      correct: gameState.correctCount,
      wrong: gameState.wrongCount,
      total: gameState.questions.length,
      accuracy: Math.round((gameState.correctCount / gameState.questions.length) * 100),
      time: Math.floor((Date.now() - gameState.startTime) / 1000)
    };
  }

  // 获取小游戏统计
  getStats() {
    return {
      totalPlayed: this.stats.totalPlayed,
      memoryPlayed: this.stats.memoryPlayed,
      memoryPerfect: this.stats.memoryPerfect,
      mathPlayed: this.stats.mathPlayed,
      mathPerfect: this.stats.mathPerfect,
      totalCoinsEarned: this.stats.totalCoinsEarned,
      totalExpEarned: this.stats.totalExpEarned
    };
  }
}


// ============================================================
// 第12部分：宠物日记管理类 (DiaryManager)
// ============================================================

class DiaryManager {
  constructor(gameState) {
    this.gameState = gameState;
  }

  get diary() {
    return this.gameState.state.petDiary;
  }

  get pet() {
    return this.gameState.state.pet;
  }

  // 获取宠物当前心情描述
  _getMoodText() {
    const pet = this.pet;
    const avg = (pet.hunger + pet.happiness + pet.energy + pet.health) / 4;
    if (avg >= 80) return ['😊', '心情超好！'];
    if (avg >= 60) return ['🙂', '心情不错~'];
    if (avg >= 40) return ['😐', '心情一般...'];
    if (avg >= 20) return ['😟', '有点不开心'];
    return ['😢', '心情很差...'];
  }

  // 从模板数组中随机选择
  _pickTemplate(templates) {
    return templates[Math.floor(Math.random() * templates.length)];
  }

  // 替换模板中的变量
  _fillTemplate(template, data) {
    return template.replace(/\{(\w+)\}/g, (match, key) => {
      return data[key] !== undefined ? data[key] : match;
    });
  }

  // 写日记
  writeEntry(type, data = {}) {
    const templates = GameData.DIARY_TEMPLATES[type];
    if (!templates) return null;

    const [moodEmoji, moodText] = this._getMoodText();
    const template = this._pickTemplate(templates);
    
    const defaultData = {
      mood: moodEmoji,
      petName: this.pet.nickname || this.pet.name,
      level: this.pet.level
    };
    
    const filledData = { ...defaultData, ...data };
    const content = this._fillTemplate(template, filledData);

    const entry = {
      id: 'diary_' + Date.now(),
      type: type,
      date: new Date().toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' }),
      timestamp: Date.now(),
      content: content,
      mood: moodEmoji,
      moodText: moodText,
      petName: this.pet.nickname || this.pet.name,
      petLevel: this.pet.level,
      evolution: this.pet.evolution
    };

    this.diary.entries.unshift(entry);
    
    // 最多保留100条日记
    if (this.diary.entries.length > 100) {
      this.diary.entries = this.diary.entries.slice(0, 100);
    }
    
    this.diary.lastEntryDate = new Date().toDateString();
    return entry;
  }

  // 生成每日日记（在每天结束时或打开游戏时调用）
  generateDailyDiary() {
    const today = new Date().toDateString();
    if (this.diary.lastEntryDate === today) return null;

    const state = this.gameState.state;
    const study = state.study;
    const entries = [];

    // 新的一天
    entries.push(this.writeEntry('new_day'));

    // 检查连击
    if (study.currentStreak > 0 && study.currentStreak % 3 === 0) {
      entries.push(this.writeEntry('streak', { days: study.currentStreak }));
    }

    // 检查今天的学习情况
    const todayTasks = study.todayTasks || 0;
    if (todayTasks > 0) {
      if (todayTasks >= 3) {
        entries.push(this.writeEntry('study_multiple', { count: todayTasks }));
      } else {
        const subjectNames = { chinese: '语文', math: '数学', english: '英语', science: '科学', art: '艺术', custom: '自定义' };
        const subjects = Object.keys(study.subjectStats || {});
        const mainSubject = subjects.length > 0 ? (subjectNames[subjects[0]] || '学习') : '学习';
        entries.push(this.writeEntry('study_complete', { 
          subject: mainSubject, 
          duration: study.todayMinutes || 30 
        }));
      }
    }

    // 如果今天没有任何活动，写一条idle日记
    if (todayTasks === 0 && entries.length <= 1) {
      entries.push(this.writeEntry('idle'));
    }

    return entries;
  }

  // 获取日记列表
  getEntries(limit = 50) {
    return this.diary.entries.slice(0, limit);
  }

  // 获取今天的日记
  getTodayEntries() {
    const today = new Date().toDateString();
    return this.diary.entries.filter(e => {
      return new Date(e.timestamp).toDateString() === today;
    });
  }

  // 获取日记统计
  getStats() {
    return {
      totalEntries: this.diary.entries.length,
      types: this.diary.entries.reduce((acc, e) => {
        acc[e.type] = (acc[e.type] || 0) + 1;
        return acc;
      }, {})
    };
  }
}

// ============================================================
// 第13部分：白噪音管理类 (WhiteNoiseManager)
// ============================================================

class WhiteNoiseManager {
  constructor() {
    this.audioContext = null;
    this.currentType = null;
    this.isPlaying = false;
    this.volume = 0.3;
    this.nodes = [];
    this.gainNode = null;
    this.masterGain = null;
  }

  // 初始化AudioContext
  _initAudio() {
    if (!this.audioContext) {
      try {
        this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
      } catch (e) {
        console.warn('Web Audio API 不可用');
        return false;
      }
    }
    if (this.audioContext.state === 'suspended') {
      this.audioContext.resume();
    }
    return true;
  }

  // 创建白噪音节点（实时生成，更自然）
  _createWhiteNoise() {
    const bufferSize = 2 * this.audioContext.sampleRate;
    const buffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const source = this.audioContext.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    return source;
  }

  // 创建粉红噪音（更柔和的自然噪音）
  _createPinkNoise() {
    const bufferSize = 2 * this.audioContext.sampleRate;
    const buffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
      b6 = white * 0.115926;
    }
    const source = this.audioContext.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    return source;
  }

  // 创建LFO（低频振荡器，用于调制）
  _createLFO(freq, depth) {
    const osc = this.audioContext.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = freq;
    const gain = this.audioContext.createGain();
    gain.gain.value = depth;
    osc.connect(gain);
    osc.start();
    return gain;
  }

  // 创建带通滤波器
  _createBandpass(freq, Q) {
    const filter = this.audioContext.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = freq;
    filter.Q.value = Q;
    return filter;
  }

  // 创建低通滤波器
  _createLowpass(freq) {
    const filter = this.audioContext.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = freq;
    return filter;
  }

  // 创建高通滤波器
  _createHighpass(freq) {
    const filter = this.audioContext.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = freq;
    return filter;
  }

  // ========== 各种白噪音生成器 ==========

  // 雨声：粉红噪音 + 低通滤波 + 轻微调制
  _buildRain() {
    const noise = this._createPinkNoise();
    const filter = this._createLowpass(800);
    const lfo = this._createLFO(0.5, 200);
    lfo.connect(filter.frequency);
    noise.connect(filter);
    return { source: noise, output: filter, gain: 0.4 };
  }

  // 森林：粉红噪音(低频风声) + 带通滤波(树叶) + 间歇鸟鸣
  _buildForest() {
    const master = this.audioContext.createGain();
    master.gain.value = 1;

    // 风声底噪
    const windNoise = this._createPinkNoise();
    const windFilter = this._createLowpass(300);
    const windLFO = this._createLFO(0.2, 100);
    windLFO.connect(windFilter.frequency);
    windNoise.connect(windFilter);
    windFilter.connect(master);

    // 树叶沙沙声
    const leafNoise = this._createWhiteNoise();
    const leafFilter = this._createBandpass(2000, 1);
    const leafLFO = this._createLFO(2, 500);
    leafLFO.connect(leafFilter.frequency);
    leafNoise.connect(leafFilter);
    const leafGain = this.audioContext.createGain();
    leafGain.gain.value = 0.15;
    leafFilter.connect(leafGain);
    leafGain.connect(master);

    // 鸟鸣（用高频正弦波模拟，偶尔触发）
    const birdGain = this.audioContext.createGain();
    birdGain.gain.value = 0;
    master.connect(birdGain);

    const birdInterval = setInterval(() => {
      if (Math.random() > 0.7) {
        const birdOsc = this.audioContext.createOscillator();
        birdOsc.type = 'sine';
        birdOsc.frequency.setValueAtTime(3000 + Math.random() * 1000, this.audioContext.currentTime);
        birdOsc.frequency.exponentialRampToValueAtTime(3500, this.audioContext.currentTime + 0.1);
        const birdG = this.audioContext.createGain();
        birdG.gain.setValueAtTime(0.03, this.audioContext.currentTime);
        birdG.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 0.3);
        birdOsc.connect(birdG);
        birdG.connect(master);
        birdOsc.start();
        birdOsc.stop(this.audioContext.currentTime + 0.3);
      }
    }, 3000);
    this._birdInterval = birdInterval;

    return { source: null, output: master, gain: 0.5 };
  }

  // 海浪：粉红噪音 + 慢速振幅调制（模拟海浪周期）
  _buildOcean() {
    const noise = this._createPinkNoise();
    const filter = this._createLowpass(400);
    noise.connect(filter);

    // 海浪周期调制（约10秒一个周期）
    const lfo = this.audioContext.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.1; // 10秒周期
    const lfoGain = this.audioContext.createGain();
    lfoGain.gain.value = 0.5;
    lfo.connect(lfoGain);

    // 用LFO控制主音量
    const ampGain = this.audioContext.createGain();
    ampGain.gain.value = 0.3;
    lfoGain.connect(ampGain.gain);
    filter.connect(ampGain);
    lfo.start();

    return { source: noise, output: ampGain, gain: 0.6, extraNodes: [lfo] };
  }

  // 咖啡厅：粉红噪音 + 中频带通(人声嗡嗡) + 偶尔高频(杯子声)
  _buildCoffee() {
    const master = this.audioContext.createGain();

    // 背景底噪
    const noise = this._createPinkNoise();
    const filter = this._createBandpass(400, 0.5);
    noise.connect(filter);
    filter.connect(master);

    // 偶尔的高频声音（杯子碰撞等）
    const clickInterval = setInterval(() => {
      if (Math.random() > 0.8) {
        const click = this.audioContext.createOscillator();
        click.type = 'sine';
        click.frequency.setValueAtTime(2000, this.audioContext.currentTime);
        click.frequency.exponentialRampToValueAtTime(1000, this.audioContext.currentTime + 0.05);
        const clickG = this.audioContext.createGain();
        clickG.gain.setValueAtTime(0.02, this.audioContext.currentTime);
        clickG.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 0.1);
        click.connect(clickG);
        clickG.connect(master);
        click.start();
        click.stop(this.audioContext.currentTime + 0.1);
      }
    }, 4000);
    this._clickInterval = clickInterval;

    return { source: noise, output: master, gain: 0.35 };
  }

  // 壁炉：粉红噪音(低频隆隆) + 白噪音(火焰嘶嘶) + 随机噼啪声
  _buildFire() {
    const master = this.audioContext.createGain();

    // 火焰底噪
    const fireNoise = this._createPinkNoise();
    const fireFilter = this._createBandpass(800, 2);
    const fireLFO = this._createLFO(3, 300);
    fireLFO.connect(fireFilter.frequency);
    fireNoise.connect(fireFilter);
    const fireGain = this.audioContext.createGain();
    fireGain.gain.value = 0.3;
    fireFilter.connect(fireGain);
    fireGain.connect(master);

    // 低频隆隆声
    const rumble = this._createPinkNoise();
    const rumbleFilter = this._createLowpass(100);
    rumble.connect(rumbleFilter);
    const rumbleGain = this.audioContext.createGain();
    rumbleGain.gain.value = 0.4;
    rumbleFilter.connect(rumbleGain);
    rumbleGain.connect(master);

    // 随机噼啪声
    const crackleInterval = setInterval(() => {
      if (Math.random() > 0.85) {
        const crackle = this._createWhiteNoise();
        const crackleFilter = this._createBandpass(3000, 3);
        crackle.connect(crackleFilter);
        const crackleG = this.audioContext.createGain();
        crackleG.gain.setValueAtTime(0.1, this.audioContext.currentTime);
        crackleG.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 0.08);
        crackleFilter.connect(crackleG);
        crackleG.connect(master);
        crackle.start();
        crackle.stop(this.audioContext.currentTime + 0.08);
      }
    }, 2000);
    this._crackleInterval = crackleInterval;

    return { source: fireNoise, output: master, gain: 0.5 };
  }

  // 微风：粉红噪音 + 低通滤波 + 缓慢频率调制
  _buildWind() {
    const noise = this._createPinkNoise();
    const filter = this._createLowpass(600);
    const lfo = this._createLFO(0.15, 400);
    lfo.connect(filter.frequency);
    noise.connect(filter);
    return { source: noise, output: filter, gain: 0.4 };
  }

  // 夜晚：低频粉红噪音 + 间歇虫鸣 + 偶尔蛙声
  _buildNight() {
    const master = this.audioContext.createGain();

    // 安静背景
    const bg = this._createPinkNoise();
    const bgFilter = this._createLowpass(200);
    bg.connect(bgFilter);
    const bgGain = this.audioContext.createGain();
    bgGain.gain.value = 0.2;
    bgFilter.connect(bgGain);
    bgGain.connect(master);

    // 虫鸣（高频脉冲）
    const cricketInterval = setInterval(() => {
      const cricket = this.audioContext.createOscillator();
      cricket.type = 'sine';
      cricket.frequency.value = 4500 + Math.random() * 500;
      const cricketG = this.audioContext.createGain();
      // 脉冲效果
      const now = this.audioContext.currentTime;
      cricketG.gain.setValueAtTime(0, now);
      cricketG.gain.setValueAtTime(0.03, now + 0.01);
      cricketG.gain.setValueAtTime(0, now + 0.02);
      cricketG.gain.setValueAtTime(0.03, now + 0.03);
      cricketG.gain.setValueAtTime(0, now + 0.04);
      cricketG.gain.setValueAtTime(0.03, now + 0.05);
      cricketG.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      cricket.connect(cricketG);
      cricketG.connect(master);
      cricket.start();
      cricket.stop(now + 0.2);
    }, 1500);
    this._cricketInterval = cricketInterval;

    return { source: bg, output: master, gain: 0.5 };
  }

  // 火车：粉红噪音 + 低频节奏(铁轨) + 持续低频(车轮)
  _buildTrain() {
    const master = this.audioContext.createGain();

    // 车轮滚动声
    const wheel = this._createPinkNoise();
    const wheelFilter = this._createLowpass(150);
    wheel.connect(wheelFilter);
    const wheelGain = this.audioContext.createGain();
    wheelGain.gain.value = 0.3;
    wheelFilter.connect(wheelGain);
    wheelGain.connect(master);

    // 铁轨节奏
    const trackInterval = setInterval(() => {
      const track = this.audioContext.createOscillator();
      track.type = 'sine';
      track.frequency.setValueAtTime(80, this.audioContext.currentTime);
      track.frequency.exponentialRampToValueAtTime(40, this.audioContext.currentTime + 0.1);
      const trackG = this.audioContext.createGain();
      trackG.gain.setValueAtTime(0.15, this.audioContext.currentTime);
      trackG.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 0.15);
      track.connect(trackG);
      trackG.connect(master);
      track.start();
      track.stop(this.audioContext.currentTime + 0.15);
    }, 800);
    this._trackInterval = trackInterval;

    return { source: wheel, output: master, gain: 0.45 };
  }

  // ========== 播放控制 ==========

  play(type) {
    this.stop();

    if (!this._initAudio()) {
      return { success: false, message: '音频功能不可用' };
    }

    const noiseDef = GameData.WHITE_NOISE_TYPES[type];
    if (!noiseDef) {
      return { success: false, message: '未知的白噪音类型' };
    }

    try {
      // 主音量控制
      this.masterGain = this.audioContext.createGain();
      this.masterGain.gain.value = this.volume;
      this.masterGain.connect(this.audioContext.destination);

      // 根据类型构建音频链
      let chain;
      switch (type) {
        case 'rain': chain = this._buildRain(); break;
        case 'forest': chain = this._buildForest(); break;
        case 'ocean': chain = this._buildOcean(); break;
        case 'coffee': chain = this._buildCoffee(); break;
        case 'fire': chain = this._buildFire(); break;
        case 'wind': chain = this._buildWind(); break;
        case 'night': chain = this._buildNight(); break;
        case 'train': chain = this._buildTrain(); break;
        default: chain = this._buildRain();
      }

      // 连接输出
      const typeGain = this.audioContext.createGain();
      typeGain.gain.value = chain.gain;
      chain.output.connect(typeGain);
      typeGain.connect(this.masterGain);

      // 启动音源
      if (chain.source) {
        chain.source.start();
        this.nodes.push(chain.source);
      }
      if (chain.extraNodes) {
        chain.extraNodes.forEach(n => this.nodes.push(n));
      }

      this.currentType = type;
      this.isPlaying = true;

      return { success: true, message: `正在播放：${noiseDef.name}` };
    } catch (e) {
      console.warn('播放白噪音失败:', e);
      return { success: false, message: '播放失败' };
    }
  }

  stop() {
    // 清除定时器
    if (this._birdInterval) { clearInterval(this._birdInterval); this._birdInterval = null; }
    if (this._clickInterval) { clearInterval(this._clickInterval); this._clickInterval = null; }
    if (this._crackleInterval) { clearInterval(this._crackleInterval); this._crackleInterval = null; }
    if (this._cricketInterval) { clearInterval(this._cricketInterval); this._cricketInterval = null; }
    if (this._trackInterval) { clearInterval(this._trackInterval); this._trackInterval = null; }

    this.nodes.forEach(node => {
      try { node.stop(); } catch (e) {}
    });
    this.nodes = [];
    this.currentType = null;
    this.isPlaying = false;
  }

  setVolume(vol) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain) {
      this.masterGain.gain.value = this.volume;
    }
  }

  getState() {
    return {
      isPlaying: this.isPlaying,
      currentType: this.currentType,
      volume: this.volume
    };
  }

  getAvailableTypes() {
    return GameData.WHITE_NOISE_TYPES;
  }
}

// ============================================================
// 第14部分：音效管理类 (SoundManager)
// ============================================================

class SoundManager {
  constructor() {
    this.audioContext = null;
    this.enabled = true;
    this.volume = 0.5;
  }

  // 初始化AudioContext
  _init() {
    if (!this.audioContext) {
      try {
        this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
      } catch (e) {
        return false;
      }
    }
    if (this.audioContext.state === 'suspended') {
      this.audioContext.resume();
    }
    return true;
  }

  // 播放一个音调
  _playTone(freq, duration, type = 'sine', volumeMul = 1) {
    if (!this.enabled || !this._init()) return;
    const ctx = this.audioContext;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(this.volume * volumeMul, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + duration);
  }

  // 播放多个音调序列（旋律）
  _playMelody(notes, interval = 0.12) {
    if (!this.enabled || !this._init()) return;
    notes.forEach((note, i) => {
      setTimeout(() => {
        if (note.freq) {
          this._playTone(note.freq, note.dur || 0.15, note.type || 'sine', note.vol || 0.5);
        } else {
          // 休止符
          setTimeout(() => {}, (note.dur || 0.15) * 1000);
        }
      }, i * interval * 1000);
    });
  }

  // ========== 各种音效 ==========

  // 按钮点击：短促清脆
  click() {
    this._playTone(800, 0.08, 'sine', 0.3);
  }

  // 成功/确认：上升双音
  success() {
    this._playMelody([
      { freq: 523, dur: 0.12 }, // C5
      { freq: 659, dur: 0.15 }, // E5
    ], 0.1);
  }

  // 错误/失败：下降双音
  error() {
    this._playMelody([
      { freq: 400, dur: 0.12 },
      { freq: 300, dur: 0.2 },
    ], 0.12);
  }

  // 警告
  warning() {
    this._playTone(440, 0.2, 'triangle', 0.4);
    setTimeout(() => this._playTone(440, 0.2, 'triangle', 0.4), 250);
  }

  // 金币获得：清脆金属声
  coins() {
    this._playMelody([
      { freq: 1200, dur: 0.06, type: 'square', vol: 0.15 },
      { freq: 1600, dur: 0.08, type: 'square', vol: 0.12 },
    ], 0.06);
  }

  // 经验获得
  exp() {
    this._playTone(600, 0.1, 'sine', 0.3);
    setTimeout(() => this._playTone(800, 0.1, 'sine', 0.25), 80);
  }

  // 升级：欢快上升旋律
  levelUp() {
    this._playMelody([
      { freq: 523, dur: 0.1 },  // C
      { freq: 587, dur: 0.1 },  // D
      { freq: 659, dur: 0.1 },  // E
      { freq: 784, dur: 0.1 },  // G
      { freq: 1047, dur: 0.25 }, // 高C
    ], 0.1);
  }

  // 进化：华丽上升+和弦
  evolution() {
    this._playMelody([
      { freq: 440, dur: 0.15, vol: 0.4 },
      { freq: 554, dur: 0.15, vol: 0.4 },
      { freq: 659, dur: 0.15, vol: 0.4 },
      { freq: 880, dur: 0.3, vol: 0.5 },
      { freq: 1109, dur: 0.15, vol: 0.3 },
      { freq: 1319, dur: 0.4, vol: 0.4 },
    ], 0.12);
  }

  // 成就解锁：闪光音效
  achievement() {
    this._playMelody([
      { freq: 784, dur: 0.08, vol: 0.4 },
      { freq: 988, dur: 0.08, vol: 0.4 },
      { freq: 1175, dur: 0.08, vol: 0.4 },
      { freq: 0, dur: 0.05 }, // 休止
      { freq: 1175, dur: 0.3, vol: 0.5 },
    ], 0.08);
  }

  // 喂食：可爱的短音
  feed() {
    this._playTone(500, 0.08, 'sine', 0.3);
    setTimeout(() => this._playTone(700, 0.1, 'sine', 0.25), 100);
  }

  // 抚摸：柔和
  pet() {
    this._playTone(400, 0.15, 'sine', 0.2);
    setTimeout(() => this._playTone(500, 0.15, 'sine', 0.2), 150);
  }

  // 训练：有力
  train() {
    this._playTone(200, 0.1, 'sawtooth', 0.2);
    setTimeout(() => this._playTone(300, 0.1, 'sawtooth', 0.25), 120);
    setTimeout(() => this._playTone(400, 0.15, 'sawtooth', 0.2), 240);
  }

  // 休息：柔和下降
  rest() {
    this._playTone(600, 0.2, 'sine', 0.2);
    setTimeout(() => this._playTone(400, 0.3, 'sine', 0.15), 200);
  }

  // 玩耍：跳跃感
  play() {
    this._playMelody([
      { freq: 500, dur: 0.08, vol: 0.3 },
      { freq: 700, dur: 0.08, vol: 0.3 },
      { freq: 500, dur: 0.08, vol: 0.3 },
      { freq: 900, dur: 0.12, vol: 0.35 },
    ], 0.08);
  }

  // 任务开始
  taskStart() {
    this._playMelody([
      { freq: 440, dur: 0.1, vol: 0.3 },
      { freq: 554, dur: 0.1, vol: 0.3 },
      { freq: 659, dur: 0.15, vol: 0.35 },
    ], 0.1);
  }

  // 任务完成
  taskComplete() {
    this._playMelody([
      { freq: 523, dur: 0.1, vol: 0.35 },
      { freq: 659, dur: 0.1, vol: 0.35 },
      { freq: 784, dur: 0.1, vol: 0.35 },
      { freq: 1047, dur: 0.2, vol: 0.4 },
    ], 0.1);
  }

  // 签到
  checkin() {
    this._playTone(800, 0.08, 'sine', 0.3);
    setTimeout(() => this._playTone(1000, 0.12, 'sine', 0.3), 80);
  }

  // 对战攻击
  battleAttack() {
    this._playTone(150, 0.15, 'sawtooth', 0.3);
    this._playTone(200, 0.1, 'square', 0.15);
  }

  // 对战受击
  battleHit() {
    this._playTone(100, 0.1, 'sawtooth', 0.25);
    setTimeout(() => this._playTone(80, 0.15, 'sawtooth', 0.2), 50);
  }

  // 对战胜利
  battleWin() {
    this._playMelody([
      { freq: 523, dur: 0.1, vol: 0.4 },
      { freq: 659, dur: 0.1, vol: 0.4 },
      { freq: 784, dur: 0.1, vol: 0.4 },
      { freq: 1047, dur: 0.1, vol: 0.4 },
      { freq: 1319, dur: 0.3, vol: 0.5 },
    ], 0.1);
  }

  // 对战失败
  battleLose() {
    this._playMelody([
      { freq: 400, dur: 0.15, vol: 0.3 },
      { freq: 350, dur: 0.15, vol: 0.3 },
      { freq: 300, dur: 0.15, vol: 0.3 },
      { freq: 200, dur: 0.3, vol: 0.3 },
    ], 0.15);
  }

  // 翻牌
  cardFlip() {
    this._playTone(600, 0.06, 'sine', 0.25);
  }

  // 配对成功
  cardMatch() {
    this._playMelody([
      { freq: 800, dur: 0.08, vol: 0.3 },
      { freq: 1000, dur: 0.12, vol: 0.35 },
    ], 0.08);
  }

  // 配对失败
  cardMismatch() {
    this._playTone(300, 0.12, 'triangle', 0.25);
  }

  // 速算正确
  mathCorrect() {
    this._playTone(700, 0.08, 'sine', 0.3);
    setTimeout(() => this._playTone(900, 0.1, 'sine', 0.25), 80);
  }

  // 速算错误
  mathWrong() {
    this._playTone(250, 0.15, 'triangle', 0.3);
  }

  // 购买
  buy() {
    this._playMelody([
      { freq: 1000, dur: 0.06, type: 'square', vol: 0.15 },
      { freq: 1200, dur: 0.06, type: 'square', vol: 0.12 },
      { freq: 1400, dur: 0.1, type: 'square', vol: 0.1 },
    ], 0.06);
  }

  // 切换页面
  pageSwitch() {
    this._playTone(600, 0.06, 'sine', 0.15);
  }

  // 设置开关
  setEnabled(enabled) {
    this.enabled = enabled;
  }

  setVolume(vol) {
    this.volume = Math.max(0, Math.min(1, vol));
  }
}


// ============================================================
// 第15部分：游戏主引擎类 (GameEngine)
// ============================================================

class GameEngine {
  constructor() {
    // 游戏状态
    this.gameState = new GameState();

    // 各管理器（延迟初始化）
    this._petManager = null;
    this._taskManager = null;
    this._shopManager = null;
    this._achievementManager = null;
    this._dailyManager = null;
    this._battleManager = null;
    this._decorationManager = null;
    this._rarePetManager = null;
    this._miniGameManager = null;
    this._diaryManager = null;
    this._whiteNoiseManager = null;
    this._soundManager = null;

    // 事件系统
    this._events = {};

    // 主循环定时器
    this._tickInterval = null;
    this._initialized = false;
  }

  // 初始化引擎
  init() {
    if (this._initialized) return;

    // 尝试加载存档
    const loaded = this.gameState.load();
    if (loaded) {
      // 检查是否新的一天
      const dailyManager = this.dailyManager;
      if (dailyManager.checkNewDay()) {
        this.emit('newDay', { date: new Date().toDateString() });
      }

      // 计算离线期间的状态衰减
      this._processOfflineTime();
    }

    // 启动主循环（每秒一次）
    this._tickInterval = setInterval(() => this.tick(), 1000);

    this._initialized = true;
    return this;
  }

  // 开始新游戏
  newGame(petType, petName) {
    const validTypes = Object.keys(GameData.PET_TYPES);
    if (!validTypes.includes(petType)) {
      petType = 'dragon';
    }

    this.gameState.initNewGame(petType, petName);

    // 重置所有管理器
    this._petManager = null;
    this._taskManager = null;
    this._shopManager = null;
    this._achievementManager = null;
    this._dailyManager = null;
    this._battleManager = null;
    this._decorationManager = null;
    this._rarePetManager = null;
    this._miniGameManager = null;
    this._diaryManager = null;
    this._whiteNoiseManager = null;

    // 启动主循环
    if (!this._tickInterval) {
      this._tickInterval = setInterval(() => this.tick(), 1000);
    }

    this._initialized = true;
    this.emit('newGame', { petType, petName });

    return this;
  }

  // 加载游戏
  loadGame() {
    const loaded = this.gameState.load();
    if (!loaded) {
      return false;
    }

    // 重置管理器以使用新状态
    this._petManager = null;
    this._taskManager = null;
    this._shopManager = null;
    this._achievementManager = null;
    this._dailyManager = null;
    this._battleManager = null;
    this._decorationManager = null;
    this._rarePetManager = null;
    this._miniGameManager = null;
    this._diaryManager = null;
    this._whiteNoiseManager = null;

    // 检查新的一天
    const dailyManager = this.dailyManager;
    if (dailyManager.checkNewDay()) {
      this.emit('newDay', { date: new Date().toDateString() });
    }

    // 处理离线时间
    this._processOfflineTime();

    // 启动主循环
    if (!this._tickInterval) {
      this._tickInterval = setInterval(() => this.tick(), 1000);
    }

    this._initialized = true;
    return true;
  }

  // 保存游戏
  saveGame() {
    return this.gameState.save();
  }

  // 处理离线期间的时间流逝
  _processOfflineTime() {
    const now = Date.now();
    const lastUpdate = this.gameState.state.lastUpdate || now;
    const deltaMs = now - lastUpdate;
    const deltaMinutes = deltaMs / 60000;

    if (deltaMinutes > 1) {
      // 更新宠物状态衰减
      this.petManager.updateStatus(deltaMinutes);

      // 检查状态警告
      const pet = this.gameState.state.pet;
      if (pet.hunger < 20 || pet.happiness < 20 || pet.energy < 20 || pet.health < 20) {
        this.emit('statusWarning', {
          hunger: pet.hunger,
          happiness: pet.happiness,
          energy: pet.energy,
          health: pet.health
        });
      }
    }
  }

  // 主循环（每秒执行）
  tick() {
    if (!this._initialized) return;

    const now = Date.now();
    const lastUpdate = this.gameState.state.lastUpdate || now;
    const deltaMinutes = (now - lastUpdate) / 60000;

    // 更新宠物状态衰减
    if (deltaMinutes >= 1) {
      this.petManager.updateStatus(deltaMinutes);
      this.gameState.state.lastUpdate = now;

      // 检查状态警告
      const pet = this.gameState.state.pet;
      if (pet.hunger < 20) {
        this.emit('statusWarning', { type: 'hunger', value: pet.hunger, message: '宠物很饿了！' });
      }
      if (pet.happiness < 20) {
        this.emit('statusWarning', { type: 'happiness', value: pet.happiness, message: '宠物不开心了！' });
      }
      if (pet.health < 20) {
        this.emit('statusWarning', { type: 'health', value: pet.health, message: '宠物健康状况不好！' });
      }
    }

    // 更新活跃任务计时
    const activeTask = this.gameState.state.activeTask;
    if (activeTask) {
      const taskResult = this.taskManager.tick(activeTask.id);
      if (taskResult && taskResult.finished) {
        // 任务时间到
        this.emit('taskComplete', { taskId: activeTask.id, autoCompleted: true });
      }
    }

    // 自动保存（每60秒）
    if (Math.floor(now / 60000) !== Math.floor(lastUpdate / 60000)) {
      this.gameState.save();
    }

    // 检查是否需要生成每日日记
    if (this._diaryManager) {
      const today = new Date().toDateString();
      if (this.gameState.state.petDiary.lastEntryDate !== today) {
        this._diaryManager.generateDailyDiary();
        this.saveGame();
      }
    }
  }

  // 获取宠物管理器
  get petManager() {
    if (!this._petManager) {
      this._petManager = new PetManager(this.gameState);
    }
    return this._petManager;
  }

  // 获取任务管理器
  get taskManager() {
    if (!this._taskManager) {
      this._taskManager = new TaskManager(this.gameState, this.petManager);
    }
    return this._taskManager;
  }

  // 获取商店管理器
  get shopManager() {
    if (!this._shopManager) {
      this._shopManager = new ShopManager(this.gameState);
    }
    return this._shopManager;
  }

  // 获取成就管理器
  get achievementManager() {
    if (!this._achievementManager) {
      this._achievementManager = new AchievementManager(this.gameState);
    }
    return this._achievementManager;
  }

  // 获取每日管理器
  get dailyManager() {
    if (!this._dailyManager) {
      this._dailyManager = new DailyManager(this.gameState);
    }
    return this._dailyManager;
  }

  // 获取对战管理器
  get battleManager() {
    if (!this._battleManager) {
      this._battleManager = new BattleManager(this.gameState, this.petManager);
    }
    return this._battleManager;
  }

  // 获取装饰管理器
  get decorationManager() {
    if (!this._decorationManager) {
      this._decorationManager = new DecorationManager(this.gameState);
    }
    return this._decorationManager;
  }

  // 获取稀有宠物管理器
  get rarePetManager() {
    if (!this._rarePetManager) {
      this._rarePetManager = new RarePetManager(this.gameState);
    }
    return this._rarePetManager;
  }

  // 获取小游戏管理器
  get miniGameManager() {
    if (!this._miniGameManager) {
      this._miniGameManager = new MiniGameManager(this.gameState);
    }
    return this._miniGameManager;
  }

  // 获取日记管理器
  get diaryManager() {
    if (!this._diaryManager) {
      this._diaryManager = new DiaryManager(this.gameState);
    }
    return this._diaryManager;
  }

  // 获取白噪音管理器
  get whiteNoiseManager() {
    if (!this._whiteNoiseManager) {
      this._whiteNoiseManager = new WhiteNoiseManager();
    }
    return this._whiteNoiseManager;
  }

  // 获取音效管理器
  get soundManager() {
    if (!this._soundManager) {
      this._soundManager = new SoundManager();
    }
    return this._soundManager;
  }

  // 注册事件监听
  on(event, callback) {
    if (!this._events[event]) {
      this._events[event] = [];
    }
    this._events[event].push(callback);
    return this;
  }

  // 移除事件监听
  off(event, callback) {
    if (this._events[event]) {
      this._events[event] = this._events[event].filter(cb => cb !== callback);
    }
    return this;
  }

  // 触发事件
  emit(event, data) {
    if (this._events[event]) {
      for (const callback of this._events[event]) {
        try {
          callback(data);
        } catch (e) {
          console.error(`事件处理错误 [${event}]:`, e);
        }
      }
    }
    return this;
  }

  // 销毁引擎
  destroy() {
    if (this._tickInterval) {
      clearInterval(this._tickInterval);
      this._tickInterval = null;
    }
    this._events = {};
    this._initialized = false;
    this.saveGame();
  }
}


// ============================================================
// 导出模块（兼容浏览器和Node.js环境）
// ============================================================

if (typeof module !== 'undefined' && module.exports) {
  // Node.js环境
  module.exports = {
    GameData,
    GameState,
    PetManager,
    TaskManager,
    ShopManager,
    AchievementManager,
    DailyManager,
    BattleManager,
    DecorationManager,
    RarePetManager,
    MiniGameManager,
    DiaryManager,
    WhiteNoiseManager,
    SoundManager,
    GameEngine
  };
}
