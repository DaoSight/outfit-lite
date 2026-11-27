(function () {
  const D = window.WARDROBE_DATA;
  const { WARDROBE, OUTFIT_TEMPLATES, PROFILE_OPTIONS, DEFAULT_PROFILE,
          STYLE_LABELS, CATEGORY_LABELS, IMG } = D;
  const ITEM_MAP = Object.fromEntries(WARDROBE.map(i => [i.id, i]));

  const state = {
    view: 'today',
    occasion: 'commute',
    temp: 12,
    profile: loadProfile(),
    category: 'all',
    worn: loadWorn(),
    seed: 0,
    expanded: new Set()
  };

  function loadProfile() {
    try {
      const raw = localStorage.getItem('wardrobe_profile');
      return raw ? { ...DEFAULT_PROFILE, ...JSON.parse(raw) } : { ...DEFAULT_PROFILE };
    } catch { return { ...DEFAULT_PROFILE }; }
  }
  function saveProfileLocal() {
    try { localStorage.setItem('wardrobe_profile', JSON.stringify(state.profile)); } catch {}
  }
  function loadWorn() {
    try {
      const raw = localStorage.getItem('wardrobe_worn');
      return raw ? JSON.parse(raw) : {};
    } catch { return {}; }
  }
  function saveWorn() {
    try { localStorage.setItem('wardrobe_worn', JSON.stringify(state.worn)); } catch {}
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  /* ---------------- 视图切换 ---------------- */
  function switchView(view, updateHash) {
    if (!['today', 'closet', 'profile'].includes(view)) view = 'today';
    document.querySelectorAll('.tab').forEach(b => b.classList.toggle('active', b.dataset.view === view));
    state.view = view;
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById('view-' + view).classList.add('active');
    if (view === 'closet') renderCloset();
    if (view === 'profile') renderProfile();
    if (updateHash && location.hash !== '#' + view) history.replaceState(null, '', '#' + view);
  }

  document.querySelectorAll('.tab').forEach(btn => {
    btn.addEventListener('click', () => switchView(btn.dataset.view, true));
  });

  /* ---------------- 今日搭配 ---------------- */
  document.querySelectorAll('#occasionChips .chip').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#occasionChips .chip').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.occasion = btn.dataset.value;
      renderToday();
    });
  });

  const tempSlider = document.getElementById('tempSlider');
  tempSlider.addEventListener('input', () => {
    state.temp = Number(tempSlider.value);
    document.getElementById('tempValue').textContent = state.temp + '°C';
    renderToday();
  });

  document.getElementById('reroll').addEventListener('click', () => {
    state.seed += 1;
    renderToday();
  });

  function renderProfileSummary() {
    const p = state.profile;
    const label = (key, value) => {
      const item = PROFILE_OPTIONS[key].find(o => o.value === value);
      return item ? item.label : value;
    };
    const bmi = (p.weight / Math.pow(p.height / 100, 2)).toFixed(1);
    document.getElementById('profileSummary').innerHTML = `
      <label>当前档案</label>
      <div class="summary-tags">
        <span>${p.height}cm / ${p.weight}kg</span>
        <span>${label('body', p.body)}</span>
        <span>${label('face', p.face)}</span>
        <span>${label('skin', p.skin)}</span>
        <span class="bmi-tag">BMI ${bmi}</span>
      </div>`;
  }

  function itemLine(id) {
    const it = ITEM_MAP[id];
    if (!it) return '';
    const price = it.price ? `<span class="item-price">$${it.price.toFixed(2)}</span>` : '';
    return `<div class="item-line">
      <span class="color-dot" style="background:${it.colorHex}"></span>
      <span class="item-cat">${CATEGORY_LABELS[it.category]}</span>
      <span class="item-name">${esc(it.name)}</span>
      ${price}
    </div>`;
  }

  function renderToday() {
    renderProfileSummary();
    const results = window.RECOMMEND_ENGINE.recommend(state.profile, state.occasion, state.temp, state.worn);

    // 轻微的展示轮换：把同分区间内的搭配顺序错开，模拟热更新
    const rotated = results.slice();
    if (state.seed % 3 === 1 && rotated.length > 3) {
      const x = rotated.splice(2, 1)[0];
      rotated.splice(5, 0, x);
    }
    if (state.seed % 3 === 2 && rotated.length > 4) {
      const x = rotated.splice(1, 1)[0];
      rotated.splice(4, 0, x);
    }
    const top = rotated.slice(0, 3);

    document.getElementById('outfitGrid').innerHTML = top.map((o, idx) => {
      const expanded = state.expanded.has(o.id);
      const rankClass = idx === 0 ? 'rank-first' : idx === 1 ? 'rank-second' : 'rank-third';
      return `<article class="outfit-card ${rankClass}">
        <div class="outfit-cover">
          <img src="${o.cover}" alt="${esc(o.name)}" loading="lazy">
          <div class="rank-badge">${idx === 0 ? '首选' : '备选 ' + idx}</div>
          <div class="score-badge"><b>${o.score}</b><span>/100</span></div>
        </div>
        <div class="outfit-body">
          <div class="outfit-title-row">
            <h3>${esc(o.name)}</h3>
            <span class="style-tag">${STYLE_LABELS[o.style]}</span>
          </div>
          <p class="outfit-note">${esc(o.note)}</p>
          <div class="item-list">${o.items.map(itemLine).join('')}</div>
          <div class="highlight-row">
            ${o.highlights.slice(0, 2).map(h => `<span class="highlight">${esc(h)}</span>`).join('')}
          </div>
          <button class="detail-toggle" data-id="${o.id}">
            ${expanded ? '收起评分依据 ↑' : '查看评分依据 ↓'}
          </button>
          ${expanded ? renderParts(o) : ''}
          <div class="feedback-row">
            <button class="fb-btn like ${state.worn[o.id + '_like'] ? 'on' : ''}" data-id="${o.id}" data-kind="like">喜欢</button>
            <button class="fb-btn pass" data-id="${o.id}" data-kind="pass">今天不穿</button>
            ${o.worn ? `<span class="worn-note">近 ${o.worn} 次推荐中已选</span>` : ''}
          </div>
        </div>
      </article>`;
    }).join('');

    document.querySelectorAll('.detail-toggle').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        if (state.expanded.has(id)) state.expanded.delete(id);
        else state.expanded.add(id);
        renderToday();
      });
    });
    document.querySelectorAll('.fb-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        if (btn.dataset.kind === 'like') {
          state.worn[id] = (state.worn[id] || 0) + 1;
          state.worn[id + '_like'] = true;
          saveWorn();
        } else {
          state.worn[id] = (state.worn[id] || 0) + 1;
          saveWorn();
        }
        renderToday();
      });
    });
  }

  function renderParts(o) {
    return `<div class="score-breakdown">
      ${o.parts.map(p => {
        const pct = Math.round(p.score / p.max * 100);
        return `<div class="breakdown-row">
          <span class="bd-label">${p.label}</span>
          <div class="bd-bar"><i style="width:${pct}%"></i></div>
          <span class="bd-num">${p.score}/${p.max}</span>
          <span class="bd-reason">${esc(p.reason)}</span>
        </div>`;
      }).join('')}
      ${o.freshPenalty ? `<div class="breakdown-row penalty">
        <span class="bd-label">新鲜度</span><div class="bd-bar"></div>
        <span class="bd-num">-${o.freshPenalty}</span>
        <span class="bd-reason">近期推荐过，已降权</span>
      </div>` : ''}
    </div>`;
  }

  /* ---------------- 衣柜 ---------------- */
  document.querySelectorAll('#categoryChips .chip').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#categoryChips .chip').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.category = btn.dataset.value;
      renderCloset();
    });
  });

  function renderCloset() {
    const cats = [...new Set(WARDROBE.map(i => i.category))];
    document.getElementById('closetStats').innerHTML = cats.map(c => {
      const n = WARDROBE.filter(i => i.category === c).length;
      return `<div class="stat-card">
        <span class="stat-num">${n}</span>
        <span class="stat-label">${CATEGORY_LABELS[c]}</span>
      </div>`;
    }).join('') + `<div class="stat-card total">
      <span class="stat-num">${WARDROBE.length}</span>
      <span class="stat-label">单品合计</span>
    </div>`;

    const filtered = state.category === 'all'
      ? WARDROBE
      : WARDROBE.filter(i => i.category === state.category);
    document.getElementById('filterCount').textContent = `显示 ${filtered.length} 件`;

    document.getElementById('closetGrid').innerHTML = filtered.map(it => `
      <article class="closet-card">
        <div class="closet-img"><img src="${it.image}" alt="${esc(it.name)}" loading="lazy"></div>
        <div class="closet-info">
          <div class="closet-cat">${CATEGORY_LABELS[it.category]} · ${esc(it.brand)}</div>
          <h3>${esc(it.name)}</h3>
          <div class="closet-tags">
            <span class="tag color-tag"><i style="background:${it.colorHex}"></i>${esc(it.color)}</span>
            <span class="tag">${it.styles.map(s => STYLE_LABELS[s]).join(' / ')}</span>
            <span class="tag">保暖 ${it.warmth}/5</span>
          </div>
          <div class="closet-foot">
            <span>${it.price ? '$' + it.price.toFixed(2) : '—'}</span>
            <span class="source">${esc(it.source)}</span>
          </div>
        </div>
      </article>`).join('');
  }

  /* ---------------- 人物档案 ---------------- */
  function renderProfile() {
    const p = state.profile;
    document.getElementById('heightInput').value = p.height;
    document.getElementById('weightInput').value = p.weight;

    const bmi = p.weight / Math.pow(p.height / 100, 2);
    let bmiText = '正常范围';
    let bmiClass = 'ok';
    if (bmi < 18.5) { bmiText = '偏瘦'; bmiClass = 'warn'; }
    else if (bmi >= 24) { bmiText = '偏重'; bmiClass = 'warn'; }
    document.getElementById('bmiLine').innerHTML = `BMI <b>${bmi.toFixed(1)}</b> · <span class="${bmiClass}">${bmiText}</span>`;

    document.getElementById('profileBlocks').innerHTML = Object.entries(PROFILE_OPTIONS).map(([key, opts]) => `
      <div class="form-block">
        <h3>${{ body: '体型', face: '脸型', hair: '发型', skin: '肤色' }[key]}</h3>
        <div class="option-grid">
          ${opts.map(o => `<button class="option-card ${p[key] === o.value ? 'active' : ''}" data-key="${key}" data-value="${o.value}">
            <b>${o.label}</b><span>${o.desc}</span>
          </button>`).join('')}
        </div>
      </div>`).join('');

    document.querySelectorAll('.option-card').forEach(btn => {
      btn.addEventListener('click', () => {
        const { key, value } = btn.dataset;
        document.querySelectorAll(`.option-card[data-key="${key}"]`).forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.profile[key] = value;
        renderProfilePreview();
      });
    });

    renderProfilePreview();
  }

  function renderProfilePreview() {
    const p = state.profile;
    const label = (key, value) => {
      const item = PROFILE_OPTIONS[key].find(o => o.value === value);
      return item ? item.label : value;
    };
    document.getElementById('previewBody').innerHTML = `
      <div class="pv-row"><span>体型</span><b>${label('body', p.body)}</b></div>
      <div class="pv-row"><span>脸型</span><b>${label('face', p.face)}</b></div>
      <div class="pv-row"><span>发型</span><b>${label('hair', p.hair)}</b></div>
      <div class="pv-row"><span>肤色</span><b>${label('skin', p.skin)}</b></div>
      <div class="pv-row"><span>身高体重</span><b>${p.height} cm / ${p.weight} kg</b></div>`;

    const rules = {
      pear: ['高腰线', '下装留量', '上浅下深'],
      apple: ['V 领纵向', '避开腰腹', '长外套遮挡'],
      hourglass: ['收腰剪裁', '修身版型', '高腰线'],
      rectangle: ['制造腰线', '短款上装', '腰间撞色'],
      inverted: ['V 领削肩', '下装增量', '避开泡袖'],
      round: ['V / 方领拉长'],
      square: ['圆领柔化下颌'],
      long: ['高领横向扩展'],
      heart: ['圆领平衡比例'],
      oval: ['领口百搭'],
      short: ['简洁领口'],
      medium: ['领口适配广'],
      long_hair: ['长发配层次领口'],
      cool: ['冷色系优先'],
      warm: ['暖色系优先'],
      neutral: ['冷暖皆宜']
    };
    const hairKey = p.hair === 'long' ? 'long_hair' : p.hair;
    const active = [rules[p.body], rules[p.face], rules[hairKey], rules[p.skin]].flat();
    document.getElementById('rulesList').innerHTML = active.map(r => `<span class="rule-pill">${r}</span>`).join('');
  }

  document.getElementById('saveProfile').addEventListener('click', () => {
    state.profile.height = Number(document.getElementById('heightInput').value) || 165;
    state.profile.weight = Number(document.getElementById('weightInput').value) || 52;
    saveProfileLocal();
    renderProfile();
    renderToday();
    document.querySelector('.tab[data-view="today"]').click();
  });

  document.getElementById('resetProfile').addEventListener('click', () => {
    state.profile = { ...DEFAULT_PROFILE };
    saveProfileLocal();
    renderProfile();
  });

  /* ---------------- 初始化 ---------------- */
  document.getElementById('closetCount').textContent = WARDROBE.length;
  renderToday();
  renderCloset();
  renderProfile();
  switchView((location.hash || '').replace('#', ''), false);
})();
