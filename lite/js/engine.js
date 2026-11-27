/**
 * 纯文本标签版 · 自动组合 + 规则打分引擎
 *
 * 与上一版的关键区别：没有预设搭配模板。
 * 引擎从用户录入的单品中自动组合候选搭配，再按规则打分排序。
 *
 * 100 分 = 场合 30 + 温度 25 + 体型 15 + 脸型 12 + 肤色 10 + 发型 8
 */
(function () {
  const D = window.LITE_DATA;
  const colorMap = Object.fromEntries(D.COLORS.map(c => [c.name, c]));

  const OCCASION_COMPAT = {
    commute: { commute: 1, casual: 0.55, date: 0.6, street: 0.25, sport: 0.1 },
    casual:  { casual: 1, street: 0.7, commute: 0.6, date: 0.45, sport: 0.4 },
    date:    { date: 1, commute: 0.5, casual: 0.4, street: 0.2, sport: 0.1 },
    street:  { street: 1, casual: 0.75, sport: 0.5, commute: 0.2, date: 0.15 },
    sport:   { sport: 1, casual: 0.4, street: 0.35, commute: 0.05, date: 0.05 }
  };

  function idealWarmth(temp) {
    if (temp <= 0) return 5;
    if (temp <= 8) return 4.5;
    if (temp <= 14) return 4;
    if (temp <= 19) return 3;
    if (temp <= 24) return 2;
    return 1;
  }

  function byCat(items, cat) { return items.filter(i => i.category === cat); }

  function mainItems(outfit) {
    return outfit.items.filter(i => ['top', 'bottom', 'dress', 'outer'].includes(i.category));
  }

  function necklineOf(outfit) {
    const top = outfit.items.find(i => i.category === 'top');
    const dress = outfit.items.find(i => i.category === 'dress');
    const candidate = dress || top;
    return candidate ? candidate.neckline : 'none';
  }

  /** 场合 30 */
  function scoreOccasion(outfit, occasion) {
    const main = mainItems(outfit);
    if (!main.length) return { score: 6, reason: '缺少主要单品' };
    const compat = OCCASION_COMPAT[occasion] || {};
    const total = main.reduce((sum, it) => {
      const best = Math.max(...it.styles.map(s => compat[s] || 0));
      return sum + best;
    }, 0);
    const ratio = total / main.length;
    const score = Math.round(ratio * 30);
    let reason;
    if (ratio >= 0.9) reason = '全部单品都适配当前场合';
    else if (ratio >= 0.6) reason = '主要单品适配当前场合';
    else reason = '多数单品与场合不完全匹配';
    return { score, reason };
  }

  /** 温度 25 */
  function scoreTemperature(outfit, temp) {
    const outer = outfit.items.find(i => i.category === 'outer');
    const top = outfit.items.find(i => i.category === 'top');
    const dress = outfit.items.find(i => i.category === 'dress');
    const bottom = outfit.items.find(i => i.category === 'bottom');
    const acc = outfit.items.find(i => i.category === 'accessory');

    let sum = 0, weight = 0;
    if (outer) { sum += outer.warmth * 1.5; weight += 1.5; }
    if (dress) { sum += dress.warmth * 1.8; weight += 1.8; }
    if (top) { sum += top.warmth; weight += 1; }
    if (bottom) { sum += bottom.warmth * 0.8; weight += 0.8; }
    if (acc) { sum += acc.warmth * 0.3; weight += 0.3; }
    if (!weight) return { score: 12, reason: '厚度信息不足' };

    const eff = sum / weight;
    const ideal = idealWarmth(temp);
    const diff = Math.abs(eff - ideal);
    const score = Math.max(0, Math.round(25 - diff * 9));
    let reason;
    if (diff <= 0.4) reason = `厚度与 ${temp}°C 契合`;
    else if (eff > ideal) reason = `偏厚，${temp}°C 可能偏热`;
    else reason = `偏薄，${temp}°C 可能需要加一件`;
    return { score, reason };
  }

  /** 体型 15 */
  function scoreBody(outfit, body) {
    const top = outfit.items.find(i => i.category === 'top');
    const bottom = outfit.items.find(i => i.category === 'bottom');
    const dress = outfit.items.find(i => i.category === 'dress');
    const outer = outfit.items.find(i => i.category === 'outer');
    let score = 8;
    const hits = [];

    if (body === 'pear') {
      if (bottom && ['wide', 'straight', 'tapered'].includes(bottom.fit)) { score += 3; hits.push('下装廓形包容臀腿'); }
      if (bottom && bottom.rise === 'high') { score += 2; hits.push('高腰提高腰线'); }
      if (dress && ['aline', 'waist'].includes(dress.fit)) { score += 3; hits.push('裙型平衡上下比例'); }
    } else if (body === 'apple') {
      if (top && top.neckline === 'v') { score += 3; hits.push('V领纵向拉长'); }
      if (bottom && bottom.rise === 'high') { score += 2; hits.push('高腰避开腰腹'); }
      if (outer && outer.category === 'outer') { score += 2; hits.push('外套遮挡腰腹'); }
      if (top && top.fit === 'crop') score -= 3;
    } else if (body === 'hourglass') {
      if (bottom && bottom.rise === 'high') { score += 3; hits.push('高腰突出腰线'); }
      if (dress && dress.fit === 'waist') { score += 4; hits.push('收腰剪裁贴合曲线'); }
      if (top && top.fit === 'slim') { score += 2; hits.push('修身版型显曲线'); }
    } else if (body === 'rectangle') {
      if (dress && dress.fit === 'waist') { score += 4; hits.push('腰线设计制造曲线'); }
      if (bottom && bottom.rise === 'high') { score += 2; hits.push('高腰重塑比例'); }
      if (top && top.fit === 'crop') { score += 2; hits.push('短款上装切分比例'); }
      if (outer && outer.fit === 'oversize') score -= 2;
    } else if (body === 'inverted') {
      if (top && top.neckline === 'v') { score += 3; hits.push('V领削弱肩宽'); }
      if (bottom && ['wide', 'straight', 'tapered'].includes(bottom.fit)) { score += 3; hits.push('下装平衡肩线'); }
      if (top && top.fit === 'crop') score -= 2;
    }

    score = Math.max(0, Math.min(15, score));
    return { score, reason: hits[0] || '常规版型，无特别修饰', hits };
  }

  /** 脸型 12 */
  function scoreFace(outfit, face) {
    const neckline = necklineOf(outfit);
    if (neckline === 'none') return { score: 8, reason: '领口被外套遮挡，影响较小' };

    const GOOD = {
      round: ['v', 'square', 'henley'],
      square: ['crew', 'v', 'cowl'],
      long: ['crew', 'turtleneck', 'square'],
      heart: ['crew', 'square', 'henley'],
      oval: ['v', 'crew', 'henley', 'square', 'cowl', 'turtleneck', 'strap']
    };
    const OK = {
      round: ['crew', 'cowl', 'strap'],
      square: ['square', 'turtleneck'],
      long: ['v', 'henley'],
      heart: ['v', 'cowl'],
      oval: []
    };
    const label = D.NECKLINES.find(n => n.value === neckline)?.label || neckline;
    let score, reason;
    if (GOOD[face].includes(neckline)) {
      score = 12;
      const explain = {
        round: 'V/方领拉长脸部线条', square: '圆领柔化下颌',
        long: '高领/圆领横向扩展', heart: '圆领平衡上宽下窄', oval: '领口百搭'
      };
      reason = `${label}：${explain[face]}`;
    } else if ((OK[face] || []).includes(neckline)) {
      score = 8; reason = `${label}：中规中矩`;
    } else {
      score = 4; reason = `${label}：对脸型修饰一般`;
    }
    return { score, reason };
  }

  /** 肤色配色 10 */
  function scoreSkin(outfit, skin) {
    const main = mainItems(outfit);
    if (!main.length) return { score: 6, reason: '配色信息不足' };
    let good = 0;
    main.forEach(i => {
      const c = colorMap[i.color];
      if (!c) { good += 0.5; return; }
      if (skin === 'neutral' || c.temp === skin || c.temp === 'neutral') good += 1;
    });
    const ratio = good / main.length;
    const score = Math.round(ratio * 10);
    const tone = skin === 'cool' ? '冷' : skin === 'warm' ? '暖' : '中性';
    let reason;
    if (ratio >= 0.85) reason = `主色与${tone}调肤色协调`;
    else if (ratio >= 0.6) reason = '配色大体协调';
    else reason = '主色与肤色色调略有冲突';
    return { score, reason };
  }

  /** 发型 8 */
  function scoreHair(outfit, hair) {
    const neckline = necklineOf(outfit);
    const hasAcc = outfit.items.some(i => i.category === 'accessory');
    let score = 6, reason = '无特别冲突';
    if (hair === 'short') {
      if (['crew', 'square', 'v'].includes(neckline)) { score = 8; reason = '简洁领口配短发更利落'; }
    } else if (hair === 'medium') {
      score = 8; reason = '中长发适配度广';
    } else if (hair === 'long') {
      if (['v', 'cowl', 'turtleneck'].includes(neckline)) { score = 8; reason = '长发与领口层次相容'; }
      if (hasAcc) score = Math.min(8, score + 1);
    }
    return { score, reason };
  }

  /** 生成候选搭配 */
  function buildCandidates(wardrobe, occasion, temp) {
    const tops = byCat(wardrobe, 'top');
    const bottoms = byCat(wardrobe, 'bottom');
    const dresses = byCat(wardrobe, 'dress');
    const outers = byCat(wardrobe, 'outer');
    const shoes = byCat(wardrobe, 'shoes');
    const accs = byCat(wardrobe, 'accessory');

    const compat = OCCASION_COMPAT[occasion] || {};
    const ideal = idealWarmth(temp);
    const styleFit = it => Math.max(...it.styles.map(s => compat[s] || 0));
    const warmFit = it => 1 - Math.min(1, Math.abs(it.warmth - ideal) / 4);
    const rank = arr => arr.filter(it => styleFit(it) >= 0.3).slice().sort((a, b) =>
      (styleFit(b) * 2 + warmFit(b)) - (styleFit(a) * 2 + warmFit(a))
    );

    const topList = rank(tops).slice(0, 5);
    const bottomList = rank(bottoms).slice(0, 5);
    const dressList = rank(dresses).slice(0, 4);
    const outerList = [null, ...rank(outers).slice(0, 3)];
    const shoeList = rank(shoes).slice(0, 4);
    const accList = [null, ...rank(accs).slice(0, 2)];

    const bases = [];
    dressList.forEach(d => bases.push([d]));
    topList.forEach(t => bottomList.forEach(b => bases.push([t, b])));

    const candidates = [];
    bases.forEach(base => {
      outerList.forEach(o => {
        shoeList.forEach(s => {
          accList.forEach(a => {
            const items = [...base];
            if (o) items.push(o);
            if (s) items.push(s);
            if (a) items.push(a);
            candidates.push({ items, baseKey: base.map(i => i.id).join('+') });
          });
        });
      });
    });
    return candidates;
  }

  /** 主入口 */
  function recommend(profile, occasion, temp, wardrobe, worn) {
    const candidates = buildCandidates(wardrobe, occasion, temp);
    const scored = candidates.map(c => {
      const outfit = { items: c.items, baseKey: c.baseKey };
      const occ = scoreOccasion(outfit, occasion);
      const tmp = scoreTemperature(outfit, temp);
      const body = scoreBody(outfit, profile.body);
      const face = scoreFace(outfit, profile.face);
      const skin = scoreSkin(outfit, profile.skin);
      const hair = scoreHair(outfit, profile.hair);

      const key = c.items.map(i => i.id).join('-');
      const times = worn[key] || 0;
      const penalty = Math.min(9, times * 3);
      const base = occ.score + tmp.score + body.score + face.score + skin.score + hair.score;
      const total = Math.max(0, base - penalty);

      const parts = [
        { key: 'occasion', label: '场合', score: occ.score, max: 30, reason: occ.reason },
        { key: 'temperature', label: '温度', score: tmp.score, max: 25, reason: tmp.reason },
        { key: 'body', label: '体型', score: body.score, max: 15, reason: body.reason },
        { key: 'face', label: '脸型', score: face.score, max: 12, reason: face.reason },
        { key: 'skin', label: '肤色', score: skin.score, max: 10, reason: skin.reason },
        { key: 'hair', label: '发型', score: hair.score, max: 8, reason: hair.reason }
      ];
      const highlights = [occ, tmp, body, face, skin, hair]
        .filter(p => !p.reason.includes('不完全匹配') && !p.reason.includes('略有冲突') && !p.reason.includes('一般') && !p.reason.includes('无特别冲突'))
        .slice(0, 3).map(p => p.reason);

      return {
        id: key, items: c.items, baseKey: c.baseKey, score: total, baseScore: base, penalty,
        parts, highlights: highlights.length ? highlights : ['基础搭配，无明显短板']
      };
    }).sort((a, b) => b.score - a.score);

    // 去重：同一基础组合（如上装+下装）最多取 1 套，保证结果多样
    const seen = new Set();
    const picked = [];
    for (const o of scored) {
      if (seen.has(o.baseKey)) continue;
      seen.add(o.baseKey);
      picked.push(o);
      if (picked.length >= 6) break;
    }
    if (picked.length < 3) {
      for (const o of scored) {
        if (picked.some(p => p.id === o.id)) continue;
        picked.push(o);
        if (picked.length >= 3) break;
      }
    }
    return picked;
  }

  window.LITE_ENGINE = { recommend, idealWarmth, buildCandidates };
})();
