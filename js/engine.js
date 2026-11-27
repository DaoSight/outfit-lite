/**
 * 穿搭推荐规则引擎
 *
 * 输入：人物档案 + 天气/场合 + 衣柜库存
 * 输出：每套搭配的总分、分项得分、可读理由
 *
 * 100 分 = 场合 30 + 温度 25 + 体型 15 + 脸型 12 + 肤色 10 + 发型 8
 */
(function () {
  const { WARDROBE, OUTFIT_TEMPLATES, STYLE_LABELS } = window.WARDROBE_DATA;

  const ITEM_MAP = Object.fromEntries(WARDROBE.map(i => [i.id, i]));

  const OCCASION_MAP = {
    commute: ['commute', 'casual'],
    casual: ['casual', 'street', 'commute'],
    date: ['date', 'commute'],
    street: ['street', 'casual'],
    sport: ['sport', 'casual']
  };

  function idealWarmth(temp) {
    if (temp <= 0) return 5;
    if (temp <= 8) return 4.5;
    if (temp <= 14) return 4;
    if (temp <= 19) return 3;
    if (temp <= 24) return 2;
    return 1;
  }

  function pick(items, category) {
    const id = items.find(x => ITEM_MAP[x] && ITEM_MAP[x].category === category);
    return id ? ITEM_MAP[id] : null;
  }

  function allItems(items) {
    return items.map(id => ITEM_MAP[id]).filter(Boolean);
  }

  /** 场合匹配 30 分 */
  function scoreOccasion(style, occasion) {
    const accepted = OCCASION_MAP[occasion] || [occasion];
    if (style === occasion) return { score: 30, reason: '场合完全匹配' };
    if (accepted.includes(style)) return { score: 22, reason: `可兼容「${STYLE_LABELS[occasion]}」场合` };
    return { score: 6, reason: '与当前场合不太相符' };
  }

  /** 温度适配 25 分 */
  function scoreTemperature(template, temp) {
    const items = allItems(template.items);
    const outer = pick(template.items, 'outer');
    const top = pick(template.items, 'top');
    const dress = pick(template.items, 'dress');
    const bottom = pick(template.items, 'bottom');
    const acc = pick(template.items, 'accessory');

    let sum = 0;
    let weight = 0;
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
    if (diff <= 0.4) reason = `厚度与 ${temp}°C 很契合`;
    else if (eff > ideal) reason = `偏厚，${temp}°C 可能偏热`;
    else reason = `偏薄，${temp}°C 可能需要加一件`;
    return { score, reason };
  }

  /** 体型修饰 15 分 */
  function scoreBody(template, body) {
    const items = allItems(template.items);
    const top = pick(template.items, 'top');
    const bottom = pick(template.items, 'bottom');
    const dress = pick(template.items, 'dress');
    const outer = pick(template.items, 'outer');
    let score = 8;
    const hits = [];

    if (body === 'pear') {
      if (bottom && ['wide', 'straight', 'tapered', 'barrel'].includes(bottom.fit)) { score += 3; hits.push('下装廓形包容臀腿'); }
      if (bottom && bottom.rise === 'high') { score += 2; hits.push('高腰提高腰线'); }
      if (dress && dress.fit === 'fitflare') { score += 3; hits.push('裙型平衡上下比例'); }
      if (top && top.colorHex !== bottom?.colorHex && top.formality >= 2) { score += 1; }
    } else if (body === 'apple') {
      if (top && top.neckline === 'v') { score += 3; hits.push('V 领纵向拉长'); }
      if (bottom && bottom.rise === 'high') { score += 2; hits.push('高腰避开腰腹'); }
      if (outer && ['long', 'regular'].includes(outer.fit)) { score += 2; hits.push('外套遮住腰腹'); }
      if (top && top.fit === 'crop') { score -= 3; }
    } else if (body === 'hourglass') {
      if (bottom && bottom.rise === 'high') { score += 3; hits.push('高腰突出腰线'); }
      if (dress && ['waisted', 'bias', 'fitflare'].includes(dress.fit)) { score += 4; hits.push('收腰剪裁贴合曲线'); }
      if (top && top.fit === 'slim') { score += 2; hits.push('修身版型显曲线'); }
    } else if (body === 'rectangle') {
      if (dress && ['waisted', 'fitflare'].includes(dress.fit)) { score += 4; hits.push('腰线设计制造曲线'); }
      if (bottom && bottom.rise === 'high') { score += 2; hits.push('高腰重塑比例'); }
      if (top && top.fit === 'crop') { score += 2; hits.push('短款上装切分比例'); }
      if (outer && outer.fit === 'oversize') { score -= 2; }
    } else if (body === 'inverted') {
      if (top && top.neckline === 'v') { score += 3; hits.push('V 领削弱肩宽'); }
      if (bottom && ['wide', 'barrel', 'straight'].includes(bottom.fit)) { score += 3; hits.push('下装有量感，平衡肩线'); }
      if (top && top.fit === 'crop') { score -= 2; }
    }

    score = Math.max(0, Math.min(15, score));
    return {
      score,
      reason: hits.length ? hits[0] : '常规版型，无特别修饰',
      detail: hits
    };
  }

  /** 脸型-领口 12 分 */
  function scoreFace(template, face) {
    const top = pick(template.items, 'top');
    const dress = pick(template.items, 'dress');
    const neckline = (top && top.neckline) || (dress && dress.neckline);
    if (!neckline) return { score: 8, reason: '领口被外套遮挡，影响较小' };

    const GOOD = {
      round: ['v', 'square', 'henley'],
      square: ['round', 'v', 'cowl'],
      long: ['crew', 'turtleneck', 'square'],
      heart: ['round', 'crew', 'square'],
      oval: ['v', 'crew', 'round', 'square', 'henley', 'cowl', 'turtleneck']
    };
    const OK = { round: ['crew', 'cowl'], square: ['square', 'crew'], long: ['v', 'henley'], heart: ['v', 'henley'], oval: [] };

    let score, reason;
    if (GOOD[face].includes(neckline)) { score = 12; reason = `${neckline} 领口适合当前脸型`; }
    else if ((OK[face] || []).includes(neckline)) { score = 8; reason = '领口中规中矩'; }
    else { score = 4; reason = '领口对脸型修饰一般'; }

    if (face === 'round' && GOOD.round.includes(neckline)) reason = 'V/方领拉长脸部线条';
    if (face === 'square' && GOOD.square.includes(neckline)) reason = '圆/垂坠领柔化下颌';
    if (face === 'long' && GOOD.long.includes(neckline)) reason = '高领/圆领横向扩展';
    if (face === 'heart' && GOOD.heart.includes(neckline)) reason = '圆领平衡上宽下窄';
    return { score, reason };
  }

  /** 肤色配色 10 分 */
  function scoreSkin(template, skin) {
    const items = allItems(template.items);
    const main = items.filter(i => ['top', 'bottom', 'dress', 'outer'].includes(i.category));
    if (!main.length) return { score: 6, reason: '配色信息不足' };

    let good = 0;
    main.forEach(i => {
      if (skin === 'neutral') good += 1;
      else if (i.colorTemp === skin || i.colorTemp === 'neutral') good += 1;
    });
    const ratio = good / main.length;
    const score = Math.round(ratio * 10);
    let reason;
    if (ratio >= 0.85) reason = `主色与${skin === 'cool' ? '冷' : skin === 'warm' ? '暖' : '中性'}调肤色协调`;
    else if (ratio >= 0.6) reason = '配色大体协调';
    else reason = '主色与肤色色调略有冲突';
    return { score, reason };
  }

  /** 发型适配 8 分 */
  function scoreHair(template, hair) {
    const top = pick(template.items, 'top');
    const dress = pick(template.items, 'dress');
    const acc = pick(template.items, 'accessory');
    const neckline = (top && top.neckline) || (dress && dress.neckline);
    let score = 6;
    let reason = '无特别冲突';
    if (hair === 'short') {
      if (['crew', 'square', 'v'].includes(neckline)) { score = 8; reason = '简洁领口配短发更利落'; }
      if (acc) { score = Math.min(8, score + 1); }
    } else if (hair === 'medium') {
      score = 8; reason = '中长发适配度广';
    } else if (hair === 'long') {
      if (['v', 'cowl', 'turtleneck'].includes(neckline)) { score = 8; reason = '长发与领口层次相容'; }
      if (acc) { score = Math.min(8, score + 1); }
    }
    return { score, reason };
  }

  /** 主入口 */
  function recommend(profile, occasion, temp, wornMap) {
    return OUTFIT_TEMPLATES.map(tpl => {
      const occ = scoreOccasion(tpl.style, occasion);
      const tmp = scoreTemperature(tpl, temp);
      const body = scoreBody(tpl, profile.body);
      const face = scoreFace(tpl, profile.face);
      const skin = scoreSkin(tpl, profile.skin);
      const hair = scoreHair(tpl, profile.hair);

      const worn = wornMap[tpl.id] || 0;
      const freshPenalty = Math.min(9, worn * 3);
      const base = occ.score + tmp.score + body.score + face.score + skin.score + hair.score;
      const total = Math.max(0, base - freshPenalty);

      const parts = [
        { key: 'occasion', label: '场合', score: occ.score, max: 30, reason: occ.reason },
        { key: 'temperature', label: '温度', score: tmp.score, max: 25, reason: tmp.reason },
        { key: 'body', label: '体型', score: body.score, max: 15, reason: body.reason, detail: body.detail },
        { key: 'face', label: '脸型', score: face.score, max: 12, reason: face.reason },
        { key: 'skin', label: '肤色', score: skin.score, max: 10, reason: skin.reason },
        { key: 'hair', label: '发型', score: hair.score, max: 8, reason: hair.reason }
      ];

      const highlights = [occ, tmp, body, face, skin, hair]
        .filter(p => p.detail || (p.reason && !p.reason.includes('不太相符') && !p.reason.includes('略有冲突') && !p.reason.includes('一般')))
        .slice(0, 3)
        .map(p => p.detail ? p.detail[0] : p.reason);

      return {
        ...tpl,
        score: total,
        baseScore: base,
        freshPenalty,
        worn,
        parts,
        highlights: highlights.length ? highlights : [tpl.note]
      };
    }).sort((a, b) => b.score - a.score);
  }

  window.RECOMMEND_ENGINE = { recommend, ITEM_MAP, idealWarmth };
})();
