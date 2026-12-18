(() => {
  'use strict';
  const labels = {
    "es": {"today": "Hoy", "tabs": ["Calendario", "Análisis", "Ajustes"], "meal": "Desayuno", "edit": "Editar Almuerzo", "save": "Guardar", "items": "Elementos", "input": "Añadir alimento...", "quick": "Selección rápida", "photos": "Fotos", "time": "Hora", "stool": "Deposición", "lunch": "Almuerzo", "foods": ["Mango", "Yogur griego"], "picks": ["Arroz", "Fideos", "Ensalada", "Pollo", "Brócoli", "Sopa", "Pescado", "Pasta"], "amount": "Tipo 4 · Media", "pause": "Pausar demostración", "play": "Reproducir demostración", "add": "Añadir Almuerzo"},
    "en": {"today": "Today", "tabs": ["Calendar", "Insights", "Settings"], "meal": "Breakfast", "edit": "Edit Lunch", "save": "Save", "items": "Items", "input": "Add food item...", "quick": "Quick picks", "photos": "Photos", "time": "Time", "stool": "Stool", "lunch": "Lunch", "foods": ["Mango", "Greek yogurt"], "picks": ["Rice", "Noodles", "Salad", "Chicken", "Broccoli", "Soup", "Fish", "Pasta"], "amount": "Type 4 · Medium", "pause": "Pause demo", "play": "Play demo", "add": "Add Lunch"},
    "de": {"today": "Heute", "tabs": ["Kalender", "Einblicke", "Einstellungen"], "meal": "Frühstück", "edit": "Mittagessen", "save": "Speichern", "items": "Artikel", "input": "Lebensmittel hinzufügen...", "quick": "Schnellauswahl", "photos": "Fotos", "time": "Uhrzeit", "stool": "Stuhl", "lunch": "Mittagessen", "foods": ["Mango", "Griechischer Joghurt"], "picks": ["Reis", "Nudeln", "Salat", "Hähnchen", "Brokkoli", "Suppe", "Fisch", "Pasta"], "amount": "Typ 4 · Mittel", "pause": "Demo pausieren", "play": "Demo abspielen", "add": "Mittagessen hinzufügen"},
    "ja": {"today": "今日", "tabs": ["カレンダー", "分析", "設定"], "meal": "朝食", "edit": "昼食を編集", "save": "保存", "items": "項目", "input": "食品を追加...", "quick": "クイック選択", "photos": "写真", "time": "時間", "stool": "排便", "lunch": "昼食", "foods": ["マンゴー", "ギリシャヨーグルト"], "picks": ["ご飯", "麺", "サラダ", "鶏肉", "ブロッコリー", "スープ", "魚", "パスタ"], "amount": "タイプ4 · 普通", "pause": "デモを一時停止", "play": "デモを再生", "add": "昼食を追加"},
    "zh": {"today": "今天", "tabs": ["日历", "洞察", "设置"], "meal": "早餐", "edit": "编辑午餐", "save": "保存", "items": "项目", "input": "添加食物项目...", "quick": "快速选择", "photos": "照片", "time": "时间", "stool": "便便", "lunch": "午餐", "foods": ["芒果", "希腊酸奶"], "picks": ["米饭", "面条", "沙拉", "鸡肉", "西兰花", "汤", "鱼", "意面"], "amount": "类型 4 · 中等", "pause": "暂停演示", "play": "播放演示", "add": "添加午餐"},
    "zh-Hant": {"today": "今天", "tabs": ["日曆", "洞察", "設置"], "meal": "早餐", "edit": "編輯午餐", "save": "保存", "items": "項目", "input": "添加食物項目...", "quick": "快速選擇", "photos": "照片", "time": "時間", "stool": "便便", "lunch": "午餐", "foods": ["芒果", "希臘優格"], "picks": ["米飯", "麵條", "沙拉", "雞肉", "西蘭花", "湯", "魚", "意面"], "amount": "類型 4 · 中等", "pause": "暫停示範", "play": "播放示範", "add": "添加午餐"},
  };

  const paths = {
    sparkle: 'm10 3 2.2 6.8L19 12l-6.8 2.2L10 21l-2.2-6.8L1 12l6.8-2.2zM19 2v6m-3-3h6M5 18v4m-2-2h4',
    alert: 'M10 4 2 18q-1.5 3 2 3h16q3.5 0 2-3L14 4q-2-3-4 0M12 9v4m0 4h.01',
    check: 'm5 12 4 4L19 6',
    help: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2l-2 2v1m0 3h.01',
    calendar: 'M5 5h14q2 0 2 2v13q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M7 2v6m10-6v6M3 11h18',
    chart: 'M3 3v17h18M8 15v-4m5 4V5m5 10V8',
    settings: 'M10 2h4l1 3 3 1 3 0 2 4-3 2v2l2 2-2 4-3-1-2 1-1 2h-4l-1-2-2-1-3 1-2-4 2-2v-3L2 9l2-4 3 1 2-1z M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
    trash: 'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
    plus: 'M5 12h14M12 5v14', close: 'M6 6l12 12M6 18 18 6',
    left: 'M15 6l-6 6 6 6', right: 'M9 6l6 6-6 6',
    pause: 'M8 5v14M16 5v14', play: 'M7 4v16l13-8z'
  };
  const icon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
  const mealTouches = [
    ['.dm-empty', 1450], ['.dm-rice', 3850], ['.dm-chicken', 5550], ['.dm-save', 7550]
  ];

  const tabs = active => `<div class="dm-tabs">${['calendar','chart','settings'].map((name,i) =>
    `<span class="${i === active ? 'active' : ''}">${icon(name)}${t.tabs[i]}</span>`).join('')}</div>`;
  function monthGrid(month, selected, dots, variant) {
    const first = new Date(2026, month, 1).getDay();
    const last = new Date(2026, month + 1, 0).getDate();
    const cells = Math.ceil((first + last) / 7) * 7;
    const weekdays = Array.from({length:7}, (_, i) =>
      `<span>${new Date(2026, month, 1-first+i).toLocaleDateString(locale,{weekday:'short'})}</span>`);
    const days = Array.from({length:cells}, (_, i) => {
      const day = i + 1 - first;
      const outside = day < 1 || day > last;
      const dot = dots[day];
      return `<div data-day="${day}" class="${outside ? 'outside' : day === selected ? 'selected' : ''}">
        ${new Date(2026, month, day).getDate()}${dot ? `<i class="${dot}"></i>` : ''}
      </div>`;
    });
    return `<div class="dm-grid ${variant}">${weekdays.join('')}${days.join('')}</div>`;
  }

  function calendar(history = '') {
    const month = history ? 8 : 5;
    const today = new Date(2026, month, history ? 2 : 16);
    const dots = ['green','green','red','green','orange','red','orange','yellow','yellow','green','red','yellow','red','orange','yellow','yellow','green'];
    const current = monthGrid(month, today.getDate(), history ? {[-2]:'green',[-1]:'yellow',0:'green',1:'orange',2:'green'} : dots, 'dm-this-month');
    const previous = history ? monthGrid(month-1, 1, [
      ...dots, 'green','yellow','red','green','orange','green','green','yellow','green','red',
      'orange','green','green','yellow','green','orange','green'
    ], 'dm-last-month') : '';
    const separator = /^(zh|ja)/.test(locale) ? '、' : ', ';
    const card = (emoji, name, time, detail, variant = '') =>
      `<div class="dm-card ${variant}">
        <span>${emoji}</span><div><time>${time}</time><b>${name}</b><div>${detail}</div></div>
      </div>`;
    return `<div class="dm-month"><span class="dm-prev">${icon('left')}</span>
        <div class="dm-month-names">
          <span class="dm-this-title">${today.toLocaleDateString(locale, {month:'long', year:'numeric'})}</span>
          ${history ? `<span class="dm-last-title">${new Date(2026, 7, 1).toLocaleDateString(locale, {month:'long', year:'numeric'})}</span>` : ''}
        </div>
        ${icon('right')}</div>
      <div class="dm-calendar-window"><div class="dm-calendar-body">
      <div class="dm-grids">${current}${previous}</div>
      <div class="dm-records"><div class="dm-current"><div class="dm-day"><span>${t.today}</span><b>${today.toLocaleDateString(locale, {weekday:'long'})}</b>${today.toLocaleDateString(locale, {dateStyle:'long'})}</div>
      ${card('🌅', t.meal, t.breakfastTime, t.foods.join(separator))}
      ${card('💩', t.stool, t.stoolTime, t.amount)}
      <div class="dm-slot">
        <div class="dm-card dm-empty">${icon('plus')}<b>${t.add}</b></div>
        ${card('☀️', t.lunch, t.lunchTime, [t.picks[0],t.picks[3]].join(separator), 'dm-result')}
      </div>
      </div>${history}</div>
      </div></div>
      <div class="dm-fab">${icon('plus')}</div>
      ${tabs(0)}`;
  }

  function editor(t) {
    const emojis = ['🍚','🍜','🥗','🍗','🥦','🍲','🐟','🍝'];
    const chips = count => t.picks.map((name,i) => {
      if ((count >= 1 && i === 0) || (count === 2 && i === 3)) return '';
      const target = count === 0 && i === 0 ? 'dm-rice' : count === 1 && i === 3 ? 'dm-chicken' : '';
      return `<span class="${target}">${emojis[i]} ${name}</span>`;
    }).join('');
    return `<div class="dm-shade"></div>
      <div class="dm-editor">
        <div class="dm-title">${icon('close')}${t.edit}<span class="dm-save">${t.save}</span></div>
        <b>${t.items}</b><div class="dm-input">${t.input}<span>${icon('plus')}</span></div>
        ${[0,3].map(i => `<div class="dm-food dm-item-${i}"><span>${emojis[i]}</span>${t.picks[i]}${icon('trash')}</div>`).join('')}
        <div class="dm-lower">
          <b>${t.quick}</b>
          <div class="dm-picks">${[0,1,2].map(n => `<div class="dm-stage-${n}">${chips(n)}</div>`).join('')}</div>
          <b>${t.photos}</b><div class="dm-photo">${icon('plus')}</div>
          <b>${t.time}</b><div class="dm-time">${t.lunchTime}</div>
        </div>
      </div>`;
  }

  function screen(content, touches) {
    return `<div class="dm-screen" aria-hidden="true">
      <div class="dm-status">12:04<svg width="78" height="16" viewBox="0 0 78 16" fill="currentColor">
        <path d="M0 14v-4h3v4zm5 0V7h3v7zm5 0V4h3v10zm5 0V1h3v13zM23 5q10-9 20 0l-2 2q-8-7-16 0zm4 4q6-6 12 0l-2 2q-4-4-8 0zm3 3q3-3 6 0l-3 3z"/>
        <rect x="49" y="2" width="25" height="12" rx="4" fill="none" stroke="currentColor" opacity=".45"/>
        <rect x="51" y="4" width="21" height="8" rx="2"/><path d="M76 6v4q4-2 0-4"/>
      </svg></div>
      ${content}
      ${touches.map((_,i) => `<i class="dm-touch dm-tap-${i}"></i>`).join('')}
    </div>`;
  }

  // One clock for the scene. Each track holds its last value between cues.
  function animate(root, duration, touches, timeline) {
    const tracks = [];
    const slide = 'cubic-bezier(.32,.72,0,1)';
    const y = distance => 'translateY(' + distance + ')';
    function track(selector, property, cues) {
      const frames = cues.map(([ms, value, easing = 'ease-out']) =>
        ({offset: ms / duration, [property]: value, easing}));
      root.querySelectorAll(selector).forEach(element => {
        const animation = element.animate(frames, {duration, iterations: Infinity});
        animation.pause();
        tracks.push(animation);
      });
    }
    touches.forEach(([selector,start],i) => {
      const circle = '.dm-tap-' + i;
      // Lead the action, then clear the indicator before the target moves.
      track(circle,'opacity',[[0,0],[start-660,0],[start-410,1],[start,1],[start+170,0],[duration,0]]);
      track(circle,'transform',[[0,'scale(.8)'],[start-660,'scale(.85)'],[start-360,'scale(1)'],[start,'scale(1)'],[start+170,'scale(1.12)'],[duration,'scale(1.12)']]);
    });
    timeline({track, duration, y, slide});
    return tracks;
  }

  function mealTimeline({track, duration, y, slide}) {
    mealTouches.forEach(([selector,start]) => {
      const [rest,pressed] = selector === '.dm-save' ? ['#d98a68','#bc6c48'] :
        [selector === '.dm-empty' ? 'white' : '#f7f5f3','#eae5e0'];
      track(selector,'backgroundColor',[[0,rest],[start-300,rest],[start-80,pressed],[start+90,pressed],[start+370,rest],[duration,rest]]);
    });

    track('.dm-shade','opacity',[[0,0],[1700,0,slide],[2200,.8],[7800,.8,slide],[8300,0],[duration,0]]);
    // Let the visible chip rows determine the space above Photos.
    const heights = [0,1,2].map(i => 'var(--picks-' + i + ', 0px)');
    track('.dm-picks','height',[[0,heights[0]],[4090,heights[0],slide],[4420,heights[1]],
      [5790,heights[1],slide],[6120,heights[2]],[8400,heights[2]],[8500,heights[0]],[duration,heights[0]]]);
    // Each food adds 56px plus an 8px gap.
    const closed = y('101%'), open = y('0px');
    track('.dm-editor','transform',[[0,closed],[1700,closed,slide],[2200,y('128px')],[4090,y('128px'),slide],[4420,y('64px')],[5790,y('64px'),slide],[6120,open],[7800,open,slide],[8300,closed],[duration,closed]]);
    track('.dm-lower','transform',[[0,y('-128px')],[4090,y('-128px'),slide],[4420,y('-64px')],[5790,y('-64px'),slide],[6120,open],[8400,open],[8500,y('-128px')],[duration,y('-128px')]]);
    track('.dm-save','opacity',[[0,.48],[4090,.48],[4350,1],[8400,1],[8500,.48],[duration,.48]]);
    for (const [id,start] of [[0,4090],[3,5790]]) {
      track('.dm-item-'+id,'opacity',[[0,0],[start+90,0],[start+300,1],[8400,1],[8500,0],[duration,0]]);
      track('.dm-item-'+id,'transform',[[0,y('-6px')],[start+90,y('-6px')],[start+300,open],[8400,open],[8500,y('-6px')],[duration,y('-6px')]]);
    }
    track('.dm-stage-0','opacity',[[0,1],[4090,1],[4210,0],[8400,0],[8500,1],[duration,1]]);
    track('.dm-stage-1','opacity',[[0,0],[4210,0],[4380,1],[5790,1],[5910,0],[duration,0]]);
    track('.dm-stage-2','opacity',[[0,0],[5910,0],[6080,1],[8400,1],[8500,0],[duration,0]]);
    track('.dm-empty','opacity',[[0,1],[7740,1],[7890,0],[11000,0],[11300,1],[duration,1]]);
    track('.dm-result','opacity',[[0,0],[7790,0],[7990,1],[10700,1],[11000,0],[duration,0]]);
  }

  function mount(name, content, duration, touches, timeline) {
    const host = document.querySelector('[data-demo="' + name + '"]');
    if (!host) return;
    const markup = screen(content, touches);
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'dm-toggle';
    host.insertAdjacentHTML('beforeend', markup);
    const scene = host.lastElementChild;
    const tracks = animate(scene, duration, touches, timeline);
    const fallback = host.querySelector('img, .share-demo');
    const description = fallback?.dataset.animatedAlt;
    if (description) {
      scene.setAttribute('role', 'img');
      scene.setAttribute('aria-label', description);
    }
    let visible = false, paused = false;
    function update() {
      const active = visible && !paused && !document.hidden && !motion.matches;
      for (const track of tracks) active ? track.play() : track.pause();
      host.classList.toggle('dm-live', !motion.matches);
      if (description) {
        fallback.setAttribute('aria-hidden', String(!motion.matches));
        scene.setAttribute('aria-hidden', String(motion.matches));
      }
      toggle.hidden = motion.matches;
      const title = host.closest('.pillar')?.querySelector('h2')?.textContent;
      toggle.setAttribute('aria-label', (paused ? t.play : t.pause) + (title ? ' · ' + title : ''));
      toggle.innerHTML = icon(paused ? 'play' : 'pause');
    }
    // Place touches above all stacking contexts, in unscaled screen coordinates.
    const picks = scene.querySelector('.dm-picks');
    const stages = Array.from(picks?.children || []);
    function size() {
      scene.style.transform = 'scale(' + host.getBoundingClientRect().width / 390 + ')';
      const heights = stages.map(stage => stage.offsetHeight);
      heights.forEach((height,i) => picks.style.setProperty('--picks-' + i, height + 'px'));
      touches.forEach(([selector, , scrollY = 0],i) => {
        let target = scene.querySelector(selector);
        const circle = scene.querySelector('.dm-tap-' + i);
        let x = target.offsetWidth / 2, y = target.offsetHeight / 2;
        // The bottom-anchored drawer shifts when suggestions wrap differently.
        if (picks && target.closest('.dm-editor')) {
          const stage = target.closest('.dm-picks > div') || stages[2];
          y += picks.offsetHeight - stage.offsetHeight;
        }
        while (target && target !== scene) {
          x += target.offsetLeft;
          y += target.offsetTop;
          target = target.offsetParent;
        }
        circle.style.left = x + 'px';
        circle.style.top = (y - scrollY) + 'px';
      });
    }
    const observer = new ResizeObserver(size);
    stages.forEach(stage => observer.observe(stage));
    document.fonts.ready.then(size);
    observer.observe(host);
    size();
    new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .35;
      update();
    }, {threshold: .35}).observe(host);
    document.addEventListener('visibilitychange', update);
    motion.addEventListener('change', update);
    toggle.addEventListener('click', () => { paused = !paused; update(); });
    host.parentElement.classList.add('dm-frame');
    host.parentElement.append(toggle);
    update();
  }

  const locale = document.documentElement.lang;
  const t = labels[locale === 'zh-Hans' ? 'zh' : locale] || labels.en;
  const clock = (hour, minute) => new Date(2026, 5, 16, hour, minute)
    .toLocaleTimeString(locale, {hour:'numeric', minute:'2-digit'});
  t.breakfastTime = clock(9,4);
  t.stoolTime = clock(9,18);
  t.lunchTime = clock(12,0);
  if (window.IntersectionObserver && window.ResizeObserver && Element.prototype.animate) {
    mount('meal', calendar() + editor(t), 11600, mealTouches, mealTimeline);
    window.DarmiDemos = {mount, calendar, icon, tabs, locale, t};
  }
})();
