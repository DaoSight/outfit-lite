/**
 * 衣装搭配演示 · 参考数据
 *
 * 商品名称与价格：抓取自 ASOS / UNIQLO 公开商品页（2026-11-27）
 * 图片：Unsplash 免费授权街拍 / 平铺图，作为风格参考示意，非对应商品实拍
 * 标签：依据商品名称与图片人工整理，模拟「AI 打标」的输出结果
 */

const IMG = {
  rackWarm: 'assets/photo-1445205170230-053b83016050.jpg',
  burgundyCoat: 'assets/photo-1483985988355-763728e1935b.jpg',
  plaidCoat: 'assets/photo-1485968579580-b6d095142e6e.jpg',
  rackWhite: 'assets/photo-1490481651871-ab68de25d43d.jpg',
  teeJeans: 'assets/photo-1503342217505-b0a15ec3261c.jpg',
  knitRack: 'assets/photo-1509319117193-57bab727e09d.jpg',
  yellowSport: 'assets/photo-1515886657613-9f3515b0c78f.jpg',
  denimJacket: 'assets/photo-1517841905240-472988babdf9.jpg',
  flatLay: 'assets/photo-1525507119028-ed4c629a60a3.jpg',
  streetRed: 'assets/photo-1529139574466-a303027c1d8b.jpg',
  blueCoat: 'assets/photo-1539109136881-3be0616acf4b.jpg',
  redShoe: 'assets/photo-1542291026-7eec264c27ff.jpg'
};

/**
 * category: top / bottom / outer / dress / shoes / accessory
 * warmth:  1 薄  — 5 厚
 * formality: 1 休闲 — 5 正式
 * colorTemp: cool / warm / neutral
 */
const WARDROBE = [
  // ── 上装 ────────────────────────────────────────────────────────────
  {
    id: 't01', name: 'Crew Neck T-Shirt', brand: 'UNIQLO', price: 14.90,
    category: 'top', color: '本白', colorHex: '#F2F0EA', colorTemp: 'neutral',
    styles: ['casual', 'commute'], season: ['spring', 'summer', 'autumn'],
    warmth: 1, formality: 2, neckline: 'crew', pattern: 'solid', fit: 'regular',
    image: IMG.teeJeans, source: 'UNIQLO US · $14.90'
  },
  {
    id: 't02', name: 'Mini T-Shirt', brand: 'UNIQLO', price: 14.90,
    category: 'top', color: '黑色', colorHex: '#242322', colorTemp: 'neutral',
    styles: ['casual', 'street'], season: ['spring', 'summer'],
    warmth: 1, formality: 2, neckline: 'crew', pattern: 'solid', fit: 'slim',
    image: IMG.teeJeans, source: 'UNIQLO US · $14.90'
  },
  {
    id: 't03', name: 'Ribbed Henley Neck T-Shirt', brand: 'UNIQLO', price: 24.90,
    category: 'top', color: '燕麦色', colorHex: '#D8CDBA', colorTemp: 'warm',
    styles: ['casual', 'commute'], season: ['spring', 'autumn'],
    warmth: 2, formality: 3, neckline: 'henley', pattern: 'solid', fit: 'regular',
    image: IMG.knitRack, source: 'UNIQLO US · $24.90'
  },
  {
    id: 't04', name: 'Soft Ribbed T-Shirt · Stripe', brand: 'UNIQLO', price: 24.90,
    category: 'top', color: '藏蓝条纹', colorHex: '#2F3B52', colorTemp: 'cool',
    styles: ['casual', 'commute'], season: ['spring', 'summer', 'autumn'],
    warmth: 2, formality: 3, neckline: 'crew', pattern: 'stripe', fit: 'regular',
    image: IMG.knitRack, source: 'UNIQLO US · $24.90'
  },
  {
    id: 't05', name: 'HEATTECH Cashmere Blend · Extra Warm', brand: 'UNIQLO', price: 24.90,
    category: 'top', color: '米灰', colorHex: '#C9C2B6', colorTemp: 'neutral',
    styles: ['commute', 'casual'], season: ['autumn', 'winter'],
    warmth: 4, formality: 3, neckline: 'turtleneck', pattern: 'solid', fit: 'slim',
    image: IMG.knitRack, source: 'UNIQLO US · $24.90'
  },
  {
    id: 't06', name: 'Ribbed Lace V-Neck Camisole', brand: 'UNIQLO', price: 9.90,
    category: 'top', color: '奶油白', colorHex: '#EDE3D3', colorTemp: 'warm',
    styles: ['date', 'casual'], season: ['spring', 'summer'],
    warmth: 1, formality: 3, neckline: 'v', pattern: 'solid', fit: 'slim',
    image: IMG.rackWhite, source: 'UNIQLO US · $9.90'
  },
  {
    id: 't07', name: 'Cropped Square Neck Sleeveless Top', brand: 'UNIQLO', price: 9.90,
    category: 'top', color: '浅杏', colorHex: '#E8D5C4', colorTemp: 'warm',
    styles: ['date', 'street'], season: ['spring', 'summer'],
    warmth: 1, formality: 3, neckline: 'square', pattern: 'solid', fit: 'crop',
    image: IMG.rackWhite, source: 'UNIQLO US · $9.90'
  },
  {
    id: 't08', name: 'Soft Knitted Fleece T-Shirt · Long Sleeve', brand: 'UNIQLO', price: 19.90,
    category: 'top', color: '浅灰', colorHex: '#BFC0BE', colorTemp: 'neutral',
    styles: ['commute', 'casual'], season: ['spring', 'autumn'],
    warmth: 2, formality: 3, neckline: 'crew', pattern: 'solid', fit: 'regular',
    image: IMG.knitRack, source: 'UNIQLO US · $19.90'
  },

  // ── 下装 ────────────────────────────────────────────────────────────
  {
    id: 'b01', name: 'Brushed Jersey Barrel Pants', brand: 'UNIQLO', price: 39.90,
    category: 'bottom', color: '炭灰', colorHex: '#4A4A48', colorTemp: 'neutral',
    styles: ['commute', 'casual'], season: ['spring', 'autumn', 'winter'],
    warmth: 3, formality: 4, pattern: 'solid', fit: 'barrel', rise: 'high',
    image: IMG.plaidCoat, source: 'UNIQLO US · $39.90'
  },
  {
    id: 'b02', name: '直筒牛仔裤', brand: '参考单品', price: null,
    category: 'bottom', color: '浅蓝牛仔', colorHex: '#8FA6B8', colorTemp: 'cool',
    styles: ['casual', 'street'], season: ['spring', 'summer', 'autumn'],
    warmth: 2, formality: 2, pattern: 'denim', fit: 'straight', rise: 'mid',
    image: IMG.teeJeans, source: '风格参考 · Unsplash'
  },
  {
    id: 'b03', name: '黑色烟管裤', brand: '参考单品', price: null,
    category: 'bottom', color: '黑色', colorHex: '#262524', colorTemp: 'neutral',
    styles: ['commute', 'date'], season: ['spring', 'autumn', 'winter'],
    warmth: 3, formality: 5, pattern: 'solid', fit: 'tapered', rise: 'high',
    image: IMG.plaidCoat, source: '风格参考 · Unsplash'
  },
  {
    id: 'b04', name: '黄色束脚运动裤', brand: '参考单品', price: null,
    category: 'bottom', color: '芥末黄', colorHex: '#E8B84B', colorTemp: 'warm',
    styles: ['sport'], season: ['spring', 'summer'],
    warmth: 2, formality: 1, pattern: 'solid', fit: 'jogger', rise: 'mid',
    image: IMG.yellowSport, source: '风格参考 · Unsplash'
  },
  {
    id: 'b05', name: '米白阔腿裤', brand: '参考单品', price: null,
    category: 'bottom', color: '米白', colorHex: '#E4DED2', colorTemp: 'warm',
    styles: ['commute', 'casual', 'date'], season: ['spring', 'summer'],
    warmth: 1, formality: 4, pattern: 'solid', fit: 'wide', rise: 'high',
    image: IMG.flatLay, source: '风格参考 · Unsplash'
  },

  // ── 外套 ────────────────────────────────────────────────────────────
  {
    id: 'o01', name: 'PUFFTECH Jacket', brand: 'UNIQLO', price: 59.90,
    category: 'outer', color: '雾霾蓝', colorHex: '#8FA9BD', colorTemp: 'cool',
    styles: ['commute', 'casual'], season: ['autumn', 'winter'],
    warmth: 4, formality: 3, pattern: 'solid', fit: 'regular',
    image: IMG.blueCoat, source: 'UNIQLO US · $59.90'
  },
  {
    id: 'o02', name: '墨绿格纹长大衣', brand: '参考单品', price: null,
    category: 'outer', color: '墨绿格纹', colorHex: '#24443E', colorTemp: 'cool',
    styles: ['commute', 'date'], season: ['autumn', 'winter'],
    warmth: 5, formality: 4, pattern: 'check', fit: 'long',
    image: IMG.plaidCoat, source: '风格参考 · Unsplash'
  },
  {
    id: 'o03', name: '酒红羊毛大衣', brand: '参考单品', price: null,
    category: 'outer', color: '酒红', colorHex: '#7B2F3A', colorTemp: 'warm',
    styles: ['date', 'commute'], season: ['autumn', 'winter'],
    warmth: 5, formality: 4, pattern: 'solid', fit: 'long',
    image: IMG.burgundyCoat, source: '风格参考 · Unsplash'
  },
  {
    id: 'o04', name: '水洗牛仔外套', brand: '参考单品', price: null,
    category: 'outer', color: '浅蓝牛仔', colorHex: '#7E9BB4', colorTemp: 'cool',
    styles: ['casual', 'street'], season: ['spring', 'autumn'],
    warmth: 2, formality: 2, pattern: 'denim', fit: 'short',
    image: IMG.denimJacket, source: '风格参考 · Unsplash'
  },
  {
    id: 'o05', name: '黑色廓形夹克', brand: '参考单品', price: null,
    category: 'outer', color: '黑色', colorHex: '#252423', colorTemp: 'neutral',
    styles: ['street', 'casual'], season: ['spring', 'autumn'],
    warmth: 3, formality: 2, pattern: 'solid', fit: 'oversize',
    image: IMG.streetRed, source: '风格参考 · Unsplash'
  },

  // ── 连衣裙 ──────────────────────────────────────────────────────────
  {
    id: 'd01', name: 'Satin Cowl Back Maxi Dress in Chocolate', brand: 'ASOS DESIGN', price: 103.67,
    category: 'dress', color: '巧克力棕', colorHex: '#6B4434', colorTemp: 'warm',
    styles: ['date', 'commute'], season: ['spring', 'autumn'],
    warmth: 2, formality: 5, neckline: 'cowl', pattern: 'solid', fit: 'bias',
    image: IMG.burgundyCoat, source: 'ASOS · SGD $103.67'
  },
  {
    id: 'd02', name: 'Chiffon Shirred Waist Godet Maxi Dress in Yellow', brand: 'ASOS DESIGN', price: 118.12,
    category: 'dress', color: '鹅黄', colorHex: '#E9C86A', colorTemp: 'warm',
    styles: ['date', 'casual'], season: ['spring', 'summer'],
    warmth: 1, formality: 4, neckline: 'square', pattern: 'solid', fit: 'waisted',
    image: IMG.yellowSport, source: 'ASOS · SGD $118.12'
  },
  {
    id: 'd03', name: 'Long Sleeve Midi Dress · Black & Ivory', brand: 'ASOS DESIGN', price: 234.53,
    category: 'dress', color: '黑白拼色', colorHex: '#3B3A38', colorTemp: 'neutral',
    styles: ['commute', 'date'], season: ['spring', 'autumn'],
    warmth: 3, formality: 5, neckline: 'crew', pattern: 'colorblock', fit: 'volumed',
    image: IMG.plaidCoat, source: 'ASOS · SGD $234.53'
  },
  {
    id: 'd04', name: 'Flute Sleeve Mini Dress in Wine', brand: 'ASOS DESIGN', price: 72.75,
    category: 'dress', color: '酒红', colorHex: '#7E3040', colorTemp: 'warm',
    styles: ['date'], season: ['spring', 'autumn'],
    warmth: 2, formality: 4, neckline: 'round', pattern: 'solid', fit: 'fitflare',
    image: IMG.burgundyCoat, source: 'ASOS · SGD $72.75'
  },

  // ── 鞋 ──────────────────────────────────────────────────────────────
  {
    id: 's01', name: '白色短靴', brand: '参考单品', price: null,
    category: 'shoes', color: '白色', colorHex: '#EFEDE7', colorTemp: 'neutral',
    styles: ['commute', 'date'], season: ['autumn', 'winter'],
    warmth: 3, formality: 4, image: IMG.blueCoat, source: '风格参考 · Unsplash'
  },
  {
    id: 's02', name: '红色运动鞋', brand: '参考单品', price: null,
    category: 'shoes', color: '正红', colorHex: '#C33B34', colorTemp: 'warm',
    styles: ['sport', 'street'], season: ['spring', 'summer', 'autumn'],
    warmth: 1, formality: 1, image: IMG.redShoe, source: '风格参考 · Unsplash'
  },
  {
    id: 's03', name: '黑色乐福鞋', brand: '参考单品', price: null,
    category: 'shoes', color: '黑色', colorHex: '#282726', colorTemp: 'neutral',
    styles: ['commute', 'casual'], season: ['spring', 'summer', 'autumn'],
    warmth: 2, formality: 4, image: IMG.plaidCoat, source: '风格参考 · Unsplash'
  },
  {
    id: 's04', name: '白色帆布鞋', brand: '参考单品', price: null,
    category: 'shoes', color: '白色', colorHex: '#F0EEE8', colorTemp: 'neutral',
    styles: ['casual', 'street'], season: ['spring', 'summer', 'autumn'],
    warmth: 1, formality: 2, image: IMG.flatLay, source: '风格参考 · Unsplash'
  },

  // ── 配饰 ────────────────────────────────────────────────────────────
  {
    id: 'a01', name: '粉色皮革挎包', brand: '参考单品', price: null,
    category: 'accessory', color: '藕粉', colorHex: '#D79B96', colorTemp: 'warm',
    styles: ['commute', 'date'], warmth: 1, formality: 3,
    image: IMG.blueCoat, source: '风格参考 · Unsplash'
  },
  {
    id: 'a02', name: '酒红编织手提包', brand: '参考单品', price: null,
    category: 'accessory', color: '酒红', colorHex: '#7A333C', colorTemp: 'warm',
    styles: ['commute', 'date'], warmth: 1, formality: 4,
    image: IMG.plaidCoat, source: '风格参考 · Unsplash'
  },
  {
    id: 'a03', name: '灰色针织围巾', brand: 'Cashmere accessories', price: 39.90,
    category: 'accessory', color: '浅灰', colorHex: '#C4C3BF', colorTemp: 'neutral',
    styles: ['commute', 'casual'], warmth: 3, formality: 3,
    image: IMG.blueCoat, source: 'UNIQLO US · from $39.90'
  }
];

/**
 * 搭配模板：从衣柜单品中选取候选组合，由推荐引擎按条件打分排序
 */
const OUTFIT_TEMPLATES = [
  {
    id: 'look-01', name: '雾蓝通勤', style: 'commute',
    cover: IMG.blueCoat,
    items: ['o01', 't03', 'b01', 's01', 'a01'],
    note: '冷色调上下呼应，灰围巾过渡，适合办公室与日常会面。'
  },
  {
    id: 'look-02', name: '格纹知性', style: 'commute',
    cover: IMG.plaidCoat,
    items: ['o02', 't05', 'b03', 's03', 'a02'],
    note: '高领打底 + 高腰烟管裤拉长比例，墨绿格纹压住气场。'
  },
  {
    id: 'look-03', name: '酒红约会', style: 'date',
    cover: IMG.burgundyCoat,
    items: ['o03', 'd01', 's01', 'a02'],
    note: '缎面裙与酒红外套同属暖色系，协调整体又留出层次。'
  },
  {
    id: 'look-04', name: '街头松弛', style: 'street',
    cover: IMG.denimJacket,
    items: ['o04', 't02', 'b02', 's04'],
    note: '牛仔 + 白 T + 帆布鞋，经典不出错的休闲公式。'
  },
  {
    id: 'look-05', name: '运动活力', style: 'sport',
    cover: IMG.yellowSport,
    items: ['t07', 'b04', 's02'],
    note: '同色套装配小红鞋做点睛，适合运动与周末出行。'
  },
  {
    id: 'look-06', name: '黑白极简', style: 'commute',
    cover: IMG.streetRed,
    items: ['o05', 't01', 'b03', 's03'],
    note: '黑白基础款叠加廓形外套，靠版型而非颜色制造层次。'
  },
  {
    id: 'look-07', name: '奶油日间', style: 'date',
    cover: IMG.flatLay,
    items: ['t06', 'b05', 's04', 'a01'],
    note: '浅色系通透轻盈，V 领与阔腿裤对圆脸和梨形都友好。'
  },
  {
    id: 'look-08', name: '条纹轻通勤', style: 'casual',
    cover: IMG.knitRack,
    items: ['t04', 'b02', 's03'],
    note: '藏蓝条纹配浅色牛仔，轻松但保持整洁感。'
  }
];

const STYLE_LABELS = {
  commute: '通勤', casual: '休闲', date: '约会', street: '街头', sport: '运动'
};

const CATEGORY_LABELS = {
  top: '上装', bottom: '下装', outer: '外套',
  dress: '连衣裙', shoes: '鞋履', accessory: '配饰'
};

const PROFILE_OPTIONS = {
  body: [
    { value: 'hourglass', label: '沙漏型', desc: '腰线明显，上下比例均衡' },
    { value: 'pear', label: '梨型', desc: '臀腿偏宽，上身较窄' },
    { value: 'apple', label: '苹果型', desc: '腰腹集中，四肢较细' },
    { value: 'rectangle', label: '矩形', desc: '腰线不明显，整体匀直' },
    { value: 'inverted', label: '倒三角', desc: '肩宽于臀，上身壮' }
  ],
  face: [
    { value: 'oval', label: '鹅蛋脸', desc: '比例均衡，领口基本百搭' },
    { value: 'round', label: '圆脸', desc: '面颊饱满，适合拉长线条' },
    { value: 'square', label: '方脸', desc: '下颌清晰，适合柔化轮廓' },
    { value: 'long', label: '长脸', desc: '纵向偏长，适合横向扩展' },
    { value: 'heart', label: '心形脸', desc: '额头宽下巴尖，适合平衡上半脸' }
  ],
  hair: [
    { value: 'short', label: '短发', desc: '简洁领口更利落' },
    { value: 'medium', label: '中长发', desc: '领口与配饰空间较大' },
    { value: 'long', label: '长发', desc: '可承载复杂领口与量感' }
  ],
  skin: [
    { value: 'cool', label: '冷调肤色', desc: '适合蓝、紫、黑白灰' },
    { value: 'warm', label: '暖调肤色', desc: '适合米、棕、橘、绿' },
    { value: 'neutral', label: '中性肤色', desc: '冷暖色系都可驾驭' }
  ]
};

const DEFAULT_PROFILE = {
  height: 165,
  weight: 52,
  body: 'pear',
  face: 'round',
  hair: 'long',
  skin: 'cool'
};

window.WARDROBE_DATA = {
  WARDROBE, OUTFIT_TEMPLATES, PROFILE_OPTIONS, DEFAULT_PROFILE,
  STYLE_LABELS, CATEGORY_LABELS, IMG
};
