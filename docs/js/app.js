(function () {
  const D = window.LITE_DATA;
  const E = window.LITE_ENGINE;

  const state = {
    step: 1,
    wardrobe: load('lite_wardrobe', D.SEED_WARDROBE),
    profile: load('lite_profile', D.DEFAULT_PROFILE),
    occasion: 'commute',
    temp: 12,
    worn: load('lite_worn', {}),
    form: { category: 'top', color: '白色', styles: ['commute'] },
    openCards: new Set()
  };

  function load(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : JSON.parse(JSON.stringify(fallback));
    } catch { return JSON.parse(JSON.stringify(fallback)); }
  }
  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function label(list, value) {
    const x = list.find(i => i.value === value);
    return x ? x.label : value;
  }
  function colorOf(name) {
    return D.COLORS.find(c => c.name === name) || { name, hex: '#DDD', temp: 'neutral' };
  }

  /* ---------- 步骤切换 ---------- */
  function goStep(n, updateHash) {
    state.step = n;
    document.querySelectorAll('.step-nav').forEach(b => b.classList.toggle('active', Number(b.dataset.step) === n));
    document.querySelectorAll('.step-view').forEach(v => v.classList.remove('active'));
    document.getElementById('step-' + n).classList.add('active');
    if (n === 3) renderResults();
    if (updateHash && location.hash !== '#step-' + n) history.replaceState(null, '', '#step-' + n);
  }
  document.querySelectorAll('.step-nav').forEach(b => b.addEventListener('click', () => goStep(Number(b.dataset.step), true)));

  /* ---------- STEP 1 表单初始化 ---------- */
  function initForm() {
    document.getElementById('fCategory').innerHTML = D.CATEGORIES.map(c =>
      `<button class="chip ${c.value === state.form.category ? 'active' : ''}" data-value="${c.value}">${c.label}</button>`).join('');
    document.getElementById('fColor').innerHTML = D.COLORS.map(c =>
      `<button class="color-option ${c.name === state.form.color ? 'active' : ''}" data-value="${c.name}" style="background:${c.hex}" title="${c.name}"></button>`).join('');
    document.getElementById('fStyles').innerHTML = D.STYLES.map(s =>
      `<button class="chip ${state.form.styles.includes(s.value) ? 'active' : ''}" data-value="${s.value}">${s.label}</button>`).join('');
    document.getElementById('fNeckline').innerHTML = D.NECKLINES.map(n => `<option value="${n.value}">${n.label}</option>`).join('');
    document.getElementById('fFit').innerHTML = D.FITS.map(f => `<option value="${f.value}">${f.label}</option>`).join('');
    document.getElementById('fNeckline').value = 'crew';
    document.getElementById('fFit').value = 'regular';

    document.querySelectorAll('#fCategory .chip').forEach(b => b.addEventListener('click', () => {
      state.form.category = b.dataset.value;
      document.querySelectorAll('#fCategory .chip').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
    }));
    document.querySelectorAll('#fColor .color-option').forEach(b => b.addEventListener('click', () => {
      state.form.color = b.dataset.value;
      document.querySelectorAll('#fColor .color-option').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
    }));
    document.querySelectorAll('#fStyles .chip').forEach(b => b.addEventListener('click', () => {
      const v = b.dataset.value;
      if (state.form.styles.includes(v)) state.form.styles = state.form.styles.filter(x => x !== v);
      else state.form.styles.push(v);
      b.classList.toggle('active');
    }));
    document.getElementById('fWarmth').addEventListener('input', e => {
      document.getElementById('fWarmthLabel').textContent = e.target.value + ' / 5';
    });
  }

  document.getElementById('addItem').addEventListener('click', () => {
    const name = document.getElementById('fName').value.trim();
    if (!name) { document.getElementById('fName').focus(); return; }
    state.wardrobe.push({
      id: 'u' + Date.now(),
      name,
      category: state.form.category,
      color: state.form.color,
      warmth: Number(document.getElementById('fWarmth').value),
      styles: state.form.styles.length ? state.form.styles.slice() : ['casual'],
      neckline: document.getElementById('fNeckline').value,
      fit: document.getElementById('fFit').value,
      formality: 3,
      rise: document.getElementById('fRise').value
    });
    save('lite_wardrobe', state.wardrobe);
    document.getElementById('fName').value = '';
    renderWardrobe();
  });

  document.getElementById('fillExample').addEventListener('click', () => {
    const examples = [
      ['浅灰V领针织', 'top', '浅灰', 3, ['commute', 'casual'], 'v', 'slim'],
      ['藕粉方领上衣', 'top', '藕粉', 1, ['date'], 'square', 'regular'],
      ['正红短款卫衣', 'top', '正红', 2, ['street', 'casual'], 'crew', 'crop'],
      ['酒红A字半裙', 'bottom', '酒红', 2, ['date'], 'none', 'aline']
    ];
    const [n, c, col, w, st, nk, ft] = examples[state.wardrobe.length % examples.length];
    document.getElementById('fName').value = n;
    state.form.category = c; state.form.color = col; state.form.styles = st;
    document.getElementById('fWarmth').value = w;
    document.getElementById('fWarmthLabel').textContent = w + ' / 5';
    document.getElementById('fNeckline').value = nk;
    document.getElementById('fFit').value = ft;
    initForm();
  });

  document.getElementById('resetSeed').addEventListener('click', () => {
    state.wardrobe = JSON.parse(JSON.stringify(D.SEED_WARDROBE));
    save('lite_wardrobe', state.wardrobe);
    renderWardrobe();
  });
  document.getElementById('clearWardrobe').addEventListener('click', () => {
    state.wardrobe = [];
    save('lite_wardrobe', state.wardrobe);
    renderWardrobe();
  });

  function renderWardrobe() {
    const list = document.getElementById('wardrobeList');
    document.getElementById('wardrobeCount').textContent = state.wardrobe.length + ' 件单品';
    document.getElementById('navItemCount').textContent = state.wardrobe.length + ' 件';
    if (!state.wardrobe.length) {
      list.innerHTML = '<div class="empty-hint">衣柜是空的。添加单品，或点「恢复示例衣柜」。</div>';
      return;
    }
    let html = '';
    D.CATEGORIES.forEach(cat => {
      const items = state.wardrobe.filter(i => i.category === cat.value);
      if (!items.length) return;
      html += `<div class="w-group-title">${cat.label} · ${items.length}</div>`;
      items.forEach(it => {
        const c = colorOf(it.color);
        const tags = [
          c.name,
          ...it.styles.map(s => label(D.STYLES, s)),
          label(D.FITS, it.fit) || it.fit,
          '保暖 ' + it.warmth
        ].join(' · ');
        html += `<div class="w-row">
          <span class="w-swatch" style="background:${c.hex}"></span>
          <div class="w-main"><div class="w-name">${esc(it.name)}</div><div class="w-tags">${esc(tags)}</div></div>
          <button class="w-del" data-id="${it.id}" title="删除">×</button>
        </div>`;
      });
    });
    list.innerHTML = html;
    document.querySelectorAll('.w-del').forEach(b => b.addEventListener('click', () => {
      state.wardrobe = state.wardrobe.filter(i => i.id !== b.dataset.id);
      save('lite_wardrobe', state.wardrobe);
      renderWardrobe();
    }));
  }

  /* ---------- STEP 2 人体参数 ---------- */
  function initProfile() {
    document.getElementById('pHeight').value = state.profile.height;
    document.getElementById('pWeight').value = state.profile.weight;
    const groups = [
      ['body', '体型', D.BODY_TYPES],
      ['face', '脸型', D.FACE_SHAPES],
      ['hair', '发型', D.HAIR_TYPES],
      ['skin', '肤色', D.SKIN_TONES]
    ];
    document.getElementById('profileOptions').innerHTML = groups.map(([key, title, opts]) => `
      <div class="form-block">
        <h3>${title}</h3>
        <div class="opt-grid">
          ${opts.map(o => `<button class="opt-card ${state.profile[key] === o.value ? 'active' : ''}" data-key="${key}" data-value="${o.value}">
            <b>${o.label}</b><span>${o.desc}</span>
          </button>`).join('')}
        </div>
      </div>`).join('');
    document.querySelectorAll('.opt-card').forEach(b => b.addEventListener('click', () => {
      document.querySelectorAll(`.opt-card[data-key="${b.dataset.key}"]`).forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      state.profile[b.dataset.key] = b.dataset.value;
    }));
    renderBmi();
  }

  function renderBmi() {
    const h = Number(document.getElementById('pHeight').value) || 165;
    const w = Number(document.getElementById('pWeight').value) || 52;
    const bmi = w / Math.pow(h / 100, 2);
    let t = '正常范围';
    if (bmi < 18.5) t = '偏瘦';
    else if (bmi >= 24) t = '偏重';
    document.getElementById('bmiLine').innerHTML = `BMI <b>${bmi.toFixed(1)}</b> · ${t}（数值仅用于记录，当前版型规则主要依据体型分类）`;
  }
  ['pHeight', 'pWeight'].forEach(id => document.getElementById(id).addEventListener('input', renderBmi));

  document.getElementById('saveProfile').addEventListener('click', () => {
    state.profile.height = Number(document.getElementById('pHeight').value) || 165;
    state.profile.weight = Number(document.getElementById('pWeight').value) || 52;
    save('lite_profile', state.profile);
    goStep(3);
  });

  /* ---------- STEP 3 推荐 ---------- */
  document.getElementById('rOccasion').innerHTML = D.STYLES.map(s =>
    `<button class="chip ${s.value === state.occasion ? 'active' : ''}" data-value="${s.value}">${s.label}</button>`).join('');
  document.querySelectorAll('#rOccasion .chip').forEach(b => b.addEventListener('click', () => {
    state.occasion = b.dataset.value;
    document.querySelectorAll('#rOccasion .chip').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    renderResults();
  }));
  const tempInput = document.getElementById('rTemp');
  tempInput.addEventListener('input', e => {
    state.temp = Number(e.target.value);
    document.getElementById('rTempLabel').textContent = state.temp + '°C';
    renderResults();
  });
  document.getElementById('reroll').addEventListener('click', renderResults);

  function itemChip(it) {
    const c = colorOf(it.color);
    return `<span class="o-item"><i style="background:${c.hex}"></i>${esc(it.name)}<b>${label(D.CATEGORIES, it.category)}</b></span>`;
  }

  function renderResults() {
    if (!state.wardrobe.length) {
      document.getElementById('resultGrid').innerHTML =
        '<div class="empty-hint">衣柜里还没有单品，回到第 1 步录入。</div>';
      document.getElementById('resultSummary').textContent = '0 件单品';
      return;
    }
    const results = E.recommend(state.profile, state.occasion, state.temp, state.wardrobe, state.worn);
    document.getElementById('resultSummary').textContent =
      `${state.wardrobe.length} 件单品 · ${label(D.STYLES, state.occasion)} · ${state.temp}°C · 生成 ${results.length} 套`;

    if (!results.length) {
      document.getElementById('resultGrid').innerHTML = '<div class="empty-hint">单品不足以组合成搭配，至少需要有上装或连衣裙、下装、鞋。</div>';
      return;
    }

    document.getElementById('resultGrid').innerHTML = results.map((o, idx) => {
      const open = state.openCards.has(o.id);
      return `<article class="outfit-card ${idx === 0 ? 'top' : ''}">
        <div class="card-head">
          <div><div class="card-rank">${idx === 0 ? '首选搭配' : '备选 ' + idx}</div>
          <h3 class="card-title">搭配 ${idx + 1}</h3></div>
          <div class="card-score">${o.score}<span>/100</span></div>
        </div>
        <p class="card-sub">${o.items.length} 件单品 · ${o.items.map(i => label(D.CATEGORIES, i.category)).join(' + ')}</p>
        <div class="outfit-items">${o.items.map(itemChip).join('')}</div>
        <div class="highlights">${o.highlights.map(h => `<span class="hl">${esc(h)}</span>`).join('')}</div>
        <button class="toggle-btn" data-id="${o.id}">${open ? '收起依据 ↑' : '查看评分依据 ↓'}</button>
        ${open ? `<div class="breakdown">${o.parts.map(p => {
          const pct = Math.round(p.score / p.max * 100);
          return `<div class="bd-row"><span class="bd-label">${p.label}</span>
            <div class="bd-bar"><i style="width:${pct}%"></i></div>
            <span class="bd-num">${p.score}/${p.max}</span>
            <span class="bd-reason">${esc(p.reason)}</span></div>`;
        }).join('')}${o.penalty ? `<div class="bd-row"><span class="bd-label">新鲜度</span><div class="bd-bar"></div><span class="bd-num">-${o.penalty}</span><span class="bd-reason">近期已选，降权</span></div>` : ''}</div>` : ''}
        <div class="card-actions">
          <button class="fb like ${state.worn[o.id + '_like'] ? 'on' : ''}" data-id="${o.id}" data-kind="like">喜欢</button>
          <button class="fb pass" data-id="${o.id}" data-kind="pass">今天不穿</button>
        </div>
      </article>`;
    }).join('');

    document.querySelectorAll('.toggle-btn').forEach(b => b.addEventListener('click', () => {
      if (state.openCards.has(b.dataset.id)) state.openCards.delete(b.dataset.id);
      else state.openCards.add(b.dataset.id);
      renderResults();
    }));
    document.querySelectorAll('.fb').forEach(b => b.addEventListener('click', () => {
      state.worn[b.dataset.id] = (state.worn[b.dataset.id] || 0) + 1;
      if (b.dataset.kind === 'like') state.worn[b.dataset.id + '_like'] = true;
      save('lite_worn', state.worn);
      renderResults();
    }));
  }

  /* ---------- 启动 ---------- */
  initForm();
  initProfile();
  renderWardrobe();
  renderResults();
  const hashStep = Number((location.hash || '').replace('#step-', ''));
  if (hashStep >= 1 && hashStep <= 3) goStep(hashStep, false);
})();
