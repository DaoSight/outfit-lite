/**
 * 纯文本标签版 · 分类体系与种子数据
 * 全部信息都是文本或数值，不含任何图片字段。
 */

const CATEGORIES = [
  { value: 'top', label: '上装' },
  { value: 'bottom', label: '下装' },
  { value: 'dress', label: '连衣裙' },
  { value: 'outer', label: '外套' },
  { value: 'shoes', label: '鞋履' },
  { value: 'accessory', label: '配饰' }
];

const STYLES = [
  { value: 'commute', label: '通勤' },
  { value: 'casual', label: '休闲' },
  { value: 'date', label: '约会' },
  { value: 'street', label: '街头' },
  { value: 'sport', label: '运动' }
];

const NECKLINES = [
  { value: 'crew', label: '圆领' },
  { value: 'v', label: 'V领' },
  { value: 'square', label: '方领' },
  { value: 'turtleneck', label: '高领' },
  { value: 'henley', label: '亨利领' },
  { value: 'cowl', label: '垂坠领' },
  { value: 'strap', label: '吊带' },
  { value: 'none', label: '无领口' }
];

const FITS = [
  { value: 'slim', label: '修身' },
  { value: 'regular', label: '常规' },
  { value: 'loose', label: '宽松' },
  { value: 'high', label: '高腰' },
  { value: 'wide', label: '阔腿' },
  { value: 'straight', label: '直筒' },
  { value: 'tapered', label: '烟管' },
  { value: 'aline', label: 'A字' },
  { value: 'oversize', label: '廓形' },
  { value: 'crop', label: '短款' },
  { value: 'waist', label: '收腰' }
];

const COLORS = [
  { name: '黑色', hex: '#262524', temp: 'neutral' },
  { name: '白色', hex: '#F2F0EA', temp: 'neutral' },
  { name: '米白', hex: '#E4DED2', temp: 'warm' },
  { name: '浅灰', hex: '#C4C3BF', temp: 'neutral' },
  { name: '炭灰', hex: '#4A4A48', temp: 'neutral' },
  { name: '藏蓝', hex: '#2F3B52', temp: 'cool' },
  { name: '浅蓝', hex: '#8FA6B8', temp: 'cool' },
  { name: '墨绿', hex: '#24443E', temp: 'cool' },
  { name: '酒红', hex: '#7B2F3A', temp: 'warm' },
  { name: '巧克力棕', hex: '#6B4434', temp: 'warm' },
  { name: '燕麦色', hex: '#D8CDBA', temp: 'warm' },
  { name: '芥末黄', hex: '#E8B84B', temp: 'warm' },
  { name: '藕粉', hex: '#D79B96', temp: 'warm' },
  { name: '正红', hex: '#C33B34', temp: 'warm' }
];

const BODY_TYPES = [
  { value: 'hourglass', label: '沙漏型', desc: '腰线明显，上下均衡' },
  { value: 'pear', label: '梨型', desc: '臀腿偏宽，上身较窄' },
  { value: 'apple', label: '苹果型', desc: '腰腹集中，四肢较细' },
  { value: 'rectangle', label: '矩形', desc: '腰线不明显，整体匀直' },
  { value: 'inverted', label: '倒三角', desc: '肩宽于臀，上身壮' }
];

const FACE_SHAPES = [
  { value: 'oval', label: '鹅蛋脸', desc: '比例均衡，领口百搭' },
  { value: 'round', label: '圆脸', desc: '面颊饱满，适合拉长' },
  { value: 'square', label: '方脸', desc: '下颌清晰，适合柔化' },
  { value: 'long', label: '长脸', desc: '纵向偏长，适合横扩' },
  { value: 'heart', label: '心形脸', desc: '额宽下巴尖' }
];

const HAIR_TYPES = [
  { value: 'short', label: '短发', desc: '简洁领口更利落' },
  { value: 'medium', label: '中长发', desc: '适配范围广' },
  { value: 'long', label: '长发', desc: '可承载领口层次' }
];

const SKIN_TONES = [
  { value: 'cool', label: '冷调', desc: '适合蓝紫与黑白灰' },
  { value: 'warm', label: '暖调', desc: '适合米棕橘绿' },
  { value: 'neutral', label: '中性', desc: '冷暖都可驾驭' }
];

const DEFAULT_PROFILE = {
  height: 165, weight: 52,
  body: 'pear', face: 'round', hair: 'long', skin: 'cool'
};

/** 种子衣柜：18 件，全部为文本标签，打开即可看到完整输出 */
const SEED_WARDROBE = [
  { id: 'w01', name: '白色圆领棉T', category: 'top', color: '白色', warmth: 1, styles: ['casual', 'commute', 'street'], neckline: 'crew', fit: 'regular', formality: 2 },
  { id: 'w02', name: '黑色短款T', category: 'top', color: '黑色', warmth: 1, styles: ['casual', 'street'], neckline: 'crew', fit: 'crop', formality: 2 },
  { id: 'w03', name: '燕麦色亨利领针织', category: 'top', color: '燕麦色', warmth: 2, styles: ['commute', 'casual'], neckline: 'henley', fit: 'regular', formality: 3 },
  { id: 'w04', name: '藏蓝条纹衫', category: 'top', color: '藏蓝', warmth: 2, styles: ['commute', 'casual'], neckline: 'crew', fit: 'regular', formality: 3 },
  { id: 'w05', name: '米白色高领打底', category: 'top', color: '米白', warmth: 4, styles: ['commute', 'date'], neckline: 'turtleneck', fit: 'slim', formality: 3 },
  { id: 'w06', name: '奶油白V领吊带', category: 'top', color: '米白', warmth: 1, styles: ['date', 'casual'], neckline: 'v', fit: 'slim', formality: 3 },

  { id: 'w07', name: '炭灰锥形长裤', category: 'bottom', color: '炭灰', warmth: 3, styles: ['commute', 'casual'], neckline: 'none', fit: 'tapered', formality: 4, rise: 'high' },
  { id: 'w08', name: '浅蓝直筒牛仔裤', category: 'bottom', color: '浅蓝', warmth: 2, styles: ['casual', 'street'], neckline: 'none', fit: 'straight', formality: 2, rise: 'mid' },
  { id: 'w09', name: '黑色高腰烟管裤', category: 'bottom', color: '黑色', warmth: 3, styles: ['commute', 'date'], neckline: 'none', fit: 'tapered', formality: 5, rise: 'high' },
  { id: 'w10', name: '米白阔腿裤', category: 'bottom', color: '米白', warmth: 2, styles: ['commute', 'date', 'casual'], neckline: 'none', fit: 'wide', formality: 4, rise: 'high' },
  { id: 'w11', name: '芥末黄束脚运动裤', category: 'bottom', color: '芥末黄', warmth: 2, styles: ['sport'], neckline: 'none', fit: 'regular', formality: 1, rise: 'mid' },

  { id: 'w12', name: '雾蓝轻薄夹克', category: 'outer', color: '浅蓝', warmth: 4, styles: ['commute', 'casual'], neckline: 'none', fit: 'regular', formality: 3 },
  { id: 'w13', name: '墨绿格纹长大衣', category: 'outer', color: '墨绿', warmth: 5, styles: ['commute', 'date'], neckline: 'none', fit: 'regular', formality: 4 },
  { id: 'w14', name: '酒红羊毛大衣', category: 'outer', color: '酒红', warmth: 5, styles: ['date', 'commute'], neckline: 'none', fit: 'regular', formality: 4 },
  { id: 'w15', name: '浅蓝牛仔外套', category: 'outer', color: '浅蓝', warmth: 2, styles: ['casual', 'street'], neckline: 'none', fit: 'regular', formality: 2 },
  { id: 'w16', name: '黑色廓形夹克', category: 'outer', color: '黑色', warmth: 3, styles: ['street', 'casual'], neckline: 'none', fit: 'oversize', formality: 2 },

  { id: 'w17', name: '巧克力缎面垂坠长裙', category: 'dress', color: '巧克力棕', warmth: 2, styles: ['date', 'commute'], neckline: 'cowl', fit: 'waist', formality: 5, rise: 'high' },
  { id: 'w18', name: '黑白拼接中长裙', category: 'dress', color: '黑色', warmth: 3, styles: ['commute', 'date'], neckline: 'crew', fit: 'waist', formality: 5, rise: 'high' },
  { id: 'w19', name: '白色短靴', category: 'shoes', color: '白色', warmth: 3, styles: ['commute', 'date'], neckline: 'none', fit: 'regular', formality: 4 },
  { id: 'w20', name: '黑色乐福鞋', category: 'shoes', color: '黑色', warmth: 2, styles: ['commute', 'casual'], neckline: 'none', fit: 'regular', formality: 4 },
  { id: 'w21', name: '红色运动鞋', category: 'shoes', color: '正红', warmth: 1, styles: ['sport', 'street'], neckline: 'none', fit: 'regular', formality: 1 },
  { id: 'w22', name: '白色帆布鞋', category: 'shoes', color: '白色', warmth: 1, styles: ['casual', 'street'], neckline: 'none', fit: 'regular', formality: 2 },
  { id: 'w23', name: '藕粉皮革挎包', category: 'accessory', color: '藕粉', warmth: 1, styles: ['commute', 'date'], neckline: 'none', fit: 'regular', formality: 3 },
  { id: 'w24', name: '浅灰针织围巾', category: 'accessory', color: '浅灰', warmth: 3, styles: ['commute', 'casual'], neckline: 'none', fit: 'regular', formality: 3 }
];

window.LITE_DATA = {
  CATEGORIES, STYLES, NECKLINES, FITS, COLORS,
  BODY_TYPES, FACE_SHAPES, HAIR_TYPES, SKIN_TONES,
  DEFAULT_PROFILE, SEED_WARDROBE
};
