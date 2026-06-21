export const categories = ['全部', '荤菜', '素菜', '汤类', '主食', '快手菜', '下饭菜', '清淡菜']

function createDishImage(name, color, accent) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
      <defs>
        <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stop-color="${color}" />
          <stop offset="100%" stop-color="${accent}" />
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill="url(#bg)" />
      <circle cx="650" cy="95" r="96" fill="rgba(255,255,255,0.18)" />
      <circle cx="126" cy="352" r="118" fill="rgba(255,255,255,0.14)" />
      <ellipse cx="400" cy="250" rx="210" ry="88" fill="rgba(255,255,255,0.34)" />
      <ellipse cx="400" cy="235" rx="170" ry="56" fill="rgba(255,250,240,0.9)" />
      <text x="400" y="250" text-anchor="middle" dominant-baseline="middle"
        font-family="Microsoft YaHei, PingFang SC, sans-serif" font-size="52"
        font-weight="700" fill="#5b3412">${name}</text>
    </svg>
  `

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`
}

export const dishes = [
  {
    id: 1,
    name: '番茄炒蛋',
    category: '快手菜',
    tags: ['经典', '省时', '孩子爱吃'],
    taste: '酸甜',
    difficulty: '简单',
    cookTime: '10 分钟',
    desc: '家里常备的下饭菜，番茄出汁后裹住鸡蛋，拌饭很合适。',
    ingredients: ['番茄', '鸡蛋', '葱', '盐', '白糖', '食用油'],
    image: createDishImage('番茄炒蛋', '#ffe0a3', '#ff9f6e')
  },
  {
    id: 2,
    name: '青椒肉丝',
    category: '荤菜',
    tags: ['下饭', '家常', '微辣'],
    taste: '咸香',
    difficulty: '中等',
    cookTime: '20 分钟',
    desc: '肉丝滑嫩，青椒清香，是工作日晚餐的稳妥选择。',
    ingredients: ['猪里脊', '青椒', '姜', '蒜', '生抽', '淀粉', '盐', '食用油'],
    image: createDishImage('青椒肉丝', '#d8f3b5', '#f4a261')
  },
  {
    id: 3,
    name: '可乐鸡翅',
    category: '荤菜',
    tags: ['甜咸', '聚餐', '孩子爱吃'],
    taste: '甜咸',
    difficulty: '简单',
    cookTime: '30 分钟',
    desc: '鸡翅裹上浓亮酱汁，做法稳定，适合周末加菜。',
    ingredients: ['鸡翅中', '可乐', '姜', '料酒', '生抽', '老抽', '盐'],
    image: createDishImage('可乐鸡翅', '#f7c873', '#b86b3c')
  },
  {
    id: 4,
    name: '蒜蓉西兰花',
    category: '素菜',
    tags: ['清爽', '蔬菜', '低负担'],
    taste: '清香',
    difficulty: '简单',
    cookTime: '12 分钟',
    desc: '焯水后快炒，保留西兰花的脆嫩和蒜香。',
    ingredients: ['西兰花', '蒜', '盐', '蚝油', '食用油'],
    image: createDishImage('蒜蓉西兰花', '#c8e6a0', '#6fbf73')
  },
  {
    id: 5,
    name: '酸辣土豆丝',
    category: '素菜',
    tags: ['开胃', '快炒', '便宜'],
    taste: '酸辣',
    difficulty: '简单',
    cookTime: '15 分钟',
    desc: '土豆丝爽脆开胃，适合搭配米饭或粥。',
    ingredients: ['土豆', '干辣椒', '蒜', '醋', '盐', '食用油'],
    image: createDishImage('酸辣土豆丝', '#ffe2a8', '#f6b25b')
  },
  {
    id: 6,
    name: '冬瓜排骨汤',
    category: '汤类',
    tags: ['滋润', '家常汤', '清淡'],
    taste: '鲜香',
    difficulty: '中等',
    cookTime: '60 分钟',
    desc: '排骨汤底清鲜，冬瓜软嫩，适合全家一起喝。',
    ingredients: ['排骨', '冬瓜', '姜', '葱', '料酒', '盐'],
    image: createDishImage('冬瓜排骨汤', '#d7f1e7', '#f4d58d')
  },
  {
    id: 7,
    name: '紫菜蛋花汤',
    category: '汤类',
    tags: ['快手汤', '省时', '清淡'],
    taste: '鲜美',
    difficulty: '简单',
    cookTime: '8 分钟',
    desc: '几分钟就能完成的家常汤，适合临时补一道汤。',
    ingredients: ['紫菜', '鸡蛋', '葱', '虾皮', '盐', '香油'],
    image: createDishImage('紫菜蛋花汤', '#dff3ff', '#ffd37a')
  },
  {
    id: 8,
    name: '南瓜小米粥',
    category: '主食',
    tags: ['暖胃', '早餐', '清淡'],
    taste: '香甜',
    difficulty: '简单',
    cookTime: '35 分钟',
    desc: '南瓜自然香甜，小米软糯，适合早餐或晚餐。',
    ingredients: ['南瓜', '小米', '清水'],
    image: createDishImage('南瓜小米粥', '#ffd071', '#fff0a8')
  },
  {
    id: 9,
    name: '扬州炒饭',
    category: '主食',
    tags: ['剩饭利用', '一锅出', '快手'],
    taste: '咸香',
    difficulty: '简单',
    cookTime: '15 分钟',
    desc: '用剩米饭快速做成一餐，配料丰富，省事管饱。',
    ingredients: ['米饭', '鸡蛋', '胡萝卜', '豌豆', '火腿', '葱', '盐', '食用油'],
    image: createDishImage('扬州炒饭', '#ffe39b', '#9ad49a')
  },
  {
    id: 10,
    name: '麻婆豆腐',
    category: '下饭菜',
    tags: ['麻辣', '下饭', '经典'],
    taste: '麻辣',
    difficulty: '中等',
    cookTime: '25 分钟',
    desc: '豆腐入味，汤汁浓郁，适合想吃重口味的时候。',
    ingredients: ['嫩豆腐', '猪肉末', '豆瓣酱', '花椒粉', '蒜', '葱', '生抽', '淀粉', '食用油'],
    image: createDishImage('麻婆豆腐', '#ffb38a', '#d85c45')
  },
  {
    id: 11,
    name: '鱼香茄子',
    category: '下饭菜',
    tags: ['浓香', '米饭搭档', '家常'],
    taste: '鱼香',
    difficulty: '中等',
    cookTime: '25 分钟',
    desc: '茄子软糯吸汁，酸甜咸辣平衡，很适合配白米饭。',
    ingredients: ['茄子', '猪肉末', '蒜', '姜', '豆瓣酱', '醋', '白糖', '生抽', '淀粉', '食用油'],
    image: createDishImage('鱼香茄子', '#d6b1e8', '#f0a35e')
  },
  {
    id: 12,
    name: '清炒荷兰豆',
    category: '清淡菜',
    tags: ['爽脆', '少油', '蔬菜'],
    taste: '清甜',
    difficulty: '简单',
    cookTime: '10 分钟',
    desc: '荷兰豆脆嫩清甜，适合搭配荤菜一起吃。',
    ingredients: ['荷兰豆', '蒜', '盐', '食用油'],
    image: createDishImage('清炒荷兰豆', '#c8efb6', '#7bc67e')
  },
  {
    id: 13,
    name: '香菇青菜',
    category: '清淡菜',
    tags: ['清淡', '素菜', '晚餐'],
    taste: '鲜香',
    difficulty: '简单',
    cookTime: '15 分钟',
    desc: '香菇增鲜，青菜清爽，是家庭餐桌上的温和配菜。',
    ingredients: ['青菜', '香菇', '蒜', '蚝油', '盐', '食用油'],
    image: createDishImage('香菇青菜', '#d8efbd', '#9dc56f')
  },
  {
    id: 14,
    name: '葱油拌面',
    category: '快手菜',
    tags: ['面食', '省时', '香气足'],
    taste: '葱香',
    difficulty: '简单',
    cookTime: '12 分钟',
    desc: '葱油香味浓，拌面简单快速，适合不想复杂做饭的时候。',
    ingredients: ['面条', '小葱', '生抽', '老抽', '白糖', '食用油'],
    image: createDishImage('葱油拌面', '#ffe0a8', '#d4a373')
  },
  {
    id: 15,
    name: '黄瓜炒鸡蛋',
    category: '快手菜',
    tags: ['清爽', '快炒', '家常'],
    taste: '清香',
    difficulty: '简单',
    cookTime: '10 分钟',
    desc: '黄瓜爽口，鸡蛋柔软，做起来轻松不费时间。',
    ingredients: ['黄瓜', '鸡蛋', '蒜', '盐', '食用油'],
    image: createDishImage('黄瓜炒鸡蛋', '#d9f5b7', '#ffd166')
  },
  {
    id: 16,
    name: '红烧肉',
    category: '荤菜',
    tags: ['硬菜', '浓油赤酱', '周末'],
    taste: '咸甜',
    difficulty: '偏难',
    cookTime: '75 分钟',
    desc: '五花肉炖到软糯入味，适合周末慢慢做。',
    ingredients: ['五花肉', '姜', '葱', '冰糖', '生抽', '老抽', '料酒', '八角', '盐'],
    image: createDishImage('红烧肉', '#e9a066', '#8f4a2f')
  },
  {
    id: 17,
    name: '玉米胡萝卜汤',
    category: '汤类',
    tags: ['清甜', '孩子爱喝', '清淡'],
    taste: '清甜',
    difficulty: '简单',
    cookTime: '45 分钟',
    desc: '汤味清甜，食材简单，适合搭配重口味菜。',
    ingredients: ['玉米', '胡萝卜', '排骨', '姜', '盐'],
    image: createDishImage('玉米胡萝卜汤', '#ffe16f', '#f29e4c')
  },
  {
    id: 18,
    name: '白菜豆腐煲',
    category: '清淡菜',
    tags: ['暖和', '省心', '一锅煮'],
    taste: '鲜香',
    difficulty: '简单',
    cookTime: '25 分钟',
    desc: '白菜软甜，豆腐吸汤，适合天气凉时做一锅。',
    ingredients: ['白菜', '豆腐', '香菇', '姜', '葱', '盐', '白胡椒粉'],
    image: createDishImage('白菜豆腐煲', '#e8f3c9', '#f2d7a0')
  }
]
