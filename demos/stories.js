(() => {
  'use strict';
  if (!window.DarmiDemos) return;
  const { mount, calendar, icon, tabs, locale, t } = window.DarmiDemos;
  const insightsLabels = {
    "en": {
      "symptoms": [
        "Bloating",
        "Gas",
        "Nausea",
        "Cramping",
        "Constipation",
        "Diarrhea"
      ],
      "foods": [
        "Onion",
        "Sandwich",
        "Egg",
        "Toast",
        "Orange juice",
        "Oatmeal",
        "Banana"
      ],
      "finding": "On all 13 days with bloating, you ate onion before symptoms began.",
      "ai": "AI analysis",
      "rank": "Top Symptoms",
      "all": "See All",
      "ranges": [
        "7 days",
        "14 days",
        "30 days",
        "90 days"
      ],
      "day": "{{count}} day",
      "days": "{{count}} days",
      "tolerated": "Foods you often tolerate",
      "range": "Based on last 30 days",
      "potato": "Potato",
      "stats": "{{total}} meals · {{safe}} no symptoms ({{percentage}}%)",
      "summary": "9 bloating days",
      "delta": "5 more days than the previous 14 days",
      "average": "Average severity",
      "point": "2 times · Severe",
      "before": "Foods often seen before bloating",
      "frequency": "{{total}} meals · {{before}} followed by bloating ({{percentage}}%)",
      "description": "Curious about patterns in your diary? Choose a time range, then share your entries with an AI app or copy and paste them into an AI chat.",
      "share": "Share {{count}} entries",
      "copy": "Copy entries and prompt",
      "copied": "Copied. Paste into your AI chat.",
      "lastDays": "Last {{count}} days",
      "severity": "Severity",
      "pain": "Abdominal pain"
    },
    "de": {
      "symptoms": [
        "Blähbauch",
        "Blähungen",
        "Übelkeit",
        "Krämpfe",
        "Verstopfung",
        "Durchfall"
      ],
      "foods": [
        "Zwiebel",
        "Sandwich",
        "Ei",
        "Toast",
        "Orangensaft",
        "Haferflocken",
        "Banane"
      ],
      "finding": "An allen 13 Tagen mit Blähbauch hast du vorher Zwiebeln gegessen.",
      "ai": "KI-Analyse",
      "rank": "Hauptsymptome",
      "all": "Alle anzeigen",
      "ranges": [
        "7 Tage",
        "14 Tage",
        "30 Tage",
        "90 Tage"
      ],
      "day": "{{count}} Tag",
      "days": "{{count}} Tage",
      "tolerated": "Oft vertragene Lebensmittel",
      "range": "Basierend auf letzten 30 Tagen",
      "potato": "Kartoffel",
      "stats": "{{total}} Mahlzeiten · {{safe}} ohne Symptome ({{percentage}}%)",
      "summary": "9 Tage mit Blähbauch",
      "delta": "5 Tage mehr als in den 14 Tagen davor",
      "average": "Durchschnittliche Stärke",
      "point": "2 Mal · Schwer",
      "before": "Häufige Lebensmittel vor dem Blähbauch",
      "frequency": "{{total}} Mahlzeiten · {{before}} mit Blähbauch danach ({{percentage}}%)",
      "description": "Welche Muster zeigen sich in deinem Tagebuch? Wähle einen Zeitraum und teile die Einträge mit einer KI-App oder kopiere sie in einen KI-Chat.",
      "share": "Einträge teilen ({{count}})",
      "copy": "Einträge und Frage kopieren",
      "copied": "Kopiert. Jetzt in den KI-Chat einfügen.",
      "lastDays": "Letzte {{count}} Tage",
      "severity": "Stärke",
      "pain": "Bauchschmerzen"
    },
    "es": {
      "symptoms": [
        "Hinchazón",
        "Gases",
        "Náuseas",
        "Calambres",
        "Estreñimiento",
        "Diarrea"
      ],
      "foods": [
        "Cebolla",
        "Sándwich",
        "Huevo",
        "Tostada",
        "Zumo de naranja",
        "Avena",
        "Plátano"
      ],
      "finding": "Los 13 días que sentiste hinchazón habías comido cebolla antes.",
      "ai": "Análisis con IA",
      "rank": "Síntomas principales",
      "all": "Ver todos",
      "ranges": [
        "7 días",
        "14 días",
        "30 días",
        "90 días"
      ],
      "day": "{{count}} día",
      "days": "{{count}} días",
      "tolerated": "Alimentos que sueles tolerar",
      "range": "Basado en los últimos 30 días",
      "potato": "Patata",
      "stats": "{{total}} comidas · {{safe}} sin síntomas ({{percentage}}%)",
      "summary": "9 días con hinchazón",
      "delta": "5 días más que en los 14 días anteriores",
      "average": "Gravedad media",
      "point": "2 veces · Severo",
      "before": "Alimentos frecuentes antes de hinchazón",
      "frequency": "{{total}} comidas · {{before}} seguidas de hinchazón ({{percentage}}%)",
      "description": "¿Qué patrones hay en tu diario? Elige un período y comparte tus registros con una app de IA o cópialos y pégalos en un chat de IA.",
      "share": "Compartir registros ({{count}})",
      "copy": "Copiar registros y pregunta",
      "copied": "Copiado. Pégalo en tu chat de IA.",
      "lastDays": "Últimos {{count}} días",
      "severity": "Intensidad",
      "pain": "Dolor abdominal"
    },
    "ja": {
      "symptoms": [
        "膨満感",
        "ガス",
        "吐き気",
        "けいれん",
        "便秘",
        "下痢"
      ],
      "foods": [
        "玉ねぎ",
        "サンドイッチ",
        "卵",
        "トースト",
        "オレンジジュース",
        "オートミール",
        "バナナ"
      ],
      "finding": "お腹が張った13日間は、毎回その前に玉ねぎを食べていました。",
      "ai": "AI 分析",
      "rank": "主な症状",
      "all": "すべて表示",
      "ranges": [
        "7日間",
        "14日間",
        "30日間",
        "90日間"
      ],
      "day": "{{count}}日",
      "days": "{{count}}日",
      "tolerated": "不調が出にくい食品",
      "range": "過去30日間に基づく",
      "potato": "じゃがいも",
      "stats": "{{total}}食 · {{safe}}回症状なし ({{percentage}}%)",
      "summary": "膨満感があった日：9日",
      "delta": "前の14日間より5日増加",
      "average": "平均強度",
      "point": "2回 · 重度",
      "before": "膨満感の前によく見られる食品",
      "frequency": "{{total}}食 · {{before}}回膨満感あり ({{percentage}}%)",
      "description": "日記にどんな傾向があるか見てみませんか？期間を選んで、記録を AI アプリに共有するか、コピーして AI チャットに貼り付けてください。",
      "share": "{{count}} 件の記録を共有",
      "copy": "記録と指示文をコピー",
      "copied": "コピーしました。AI チャットに貼り付けてください。",
      "lastDays": "過去{{count}}日間",
      "severity": "強度",
      "pain": "腹痛"
    },
    "zh-Hans": {
      "symptoms": [
        "腹胀",
        "胀气",
        "恶心",
        "痉挛",
        "便秘",
        "腹泻"
      ],
      "foods": [
        "洋葱",
        "三明治",
        "鸡蛋",
        "吐司",
        "橙汁",
        "燕麦片",
        "香蕉"
      ],
      "finding": "出现腹胀的 13 天里，每天都曾在腹胀前吃过洋葱。",
      "ai": "AI 分析",
      "rank": "主要症状",
      "all": "查看全部",
      "ranges": [
        "7天",
        "14天",
        "30天",
        "90天"
      ],
      "day": "{{count}}天",
      "days": "{{count}}天",
      "tolerated": "您经常耐受的食品",
      "range": "基于过去30天数据",
      "potato": "土豆",
      "stats": "{{total}}餐 · {{safe}}次无症状（{{percentage}}%）",
      "summary": "9 个腹胀日",
      "delta": "比前 14 天多 5 天",
      "average": "平均严重程度",
      "point": "2次 · 严重",
      "before": "腹胀出现前常见的食物",
      "frequency": "{{total}}餐 · {{before}}次后出现腹胀（{{percentage}}%）",
      "description": "想看看日记里有哪些规律？选择时间范围，将记录分享给 AI 应用，或复制到 AI 对话中。",
      "share": "分享 {{count}} 条记录",
      "copy": "复制记录和提示词",
      "copied": "已复制，可以粘贴到 AI 对话中。",
      "lastDays": "过去{{count}}天",
      "severity": "严重程度",
      "pain": "腹痛"
    },
    "zh-Hant": {
      "symptoms": [
        "腹脹",
        "脹氣",
        "惡心",
        "痙攣",
        "便祕",
        "腹瀉"
      ],
      "foods": [
        "洋蔥",
        "三明治",
        "雞蛋",
        "吐司",
        "柳橙汁",
        "燕麥片",
        "香蕉"
      ],
      "finding": "出現腹脹的 13 天裡，每天都曾在腹脹前吃過洋蔥。",
      "ai": "AI 分析",
      "rank": "主要症狀",
      "all": "查看全部",
      "ranges": [
        "7天",
        "14天",
        "30天",
        "90天"
      ],
      "day": "{{count}}天",
      "days": "{{count}}天",
      "tolerated": "您經常耐受的食品",
      "range": "基於過去30天數據",
      "potato": "馬鈴薯",
      "stats": "{{total}}餐 · {{safe}}次無症狀（{{percentage}}%）",
      "summary": "9 個腹脹日",
      "delta": "比前 14 天多 5 天",
      "average": "平均嚴重程度",
      "point": "2次 · 嚴重",
      "before": "腹脹出現前常見的食物",
      "frequency": "{{total}}餐 · {{before}}次後出現腹脹（{{percentage}}%）",
      "description": "想看看日記裡有哪些規律？選擇時間範圍，將紀錄分享至 AI 應用程式，或複製並貼到 AI 對話中。",
      "share": "分享 {{count}} 筆紀錄",
      "copy": "複製紀錄和提示詞",
      "copied": "已複製，可以貼到 AI 對話中。",
      "lastDays": "過去{{count}}天",
      "severity": "嚴重程度",
      "pain": "腹痛"
    }
  };
  const labels = insightsLabels[locale] || insightsLabels.en;
  const { symptoms, foods, finding } = labels;
  const bloat = symptoms[0];
  const days = count => (count === 1 ? labels.day : labels.days).replace('{{count}}',count);
  const date = day => new Date(2026,5,day).toLocaleDateString(locale,{month:'short',day:'numeric'});
  const decimal = number => number.toLocaleString(locale);
  const periods = [7,14,30,90];
  // June 4–17: each array holds the severity of individual episodes that day.
  // Height shows episode count. The ranking counts days, including four in the prior period.
  const episodes = [[], [1,6], [3], [4], [3], [4], [7,8], [], [4], [5], [], [], [3], []];
  const activeDays = episodes.filter(day => day.length).length;
  const maxCount = Math.max(...episodes.map(day => day.length));
  const selectedDay = 6;
  const trendDate = index => date(4 + index);
  const ranking = {
    30: [[0,activeDays + 4],[1,5],[2,3],[3,2],[5,2]],
    14: [[0,activeDays],[1,3],[2,2],[3,1],[4,1]]
  };
  const historyScroll = 182;

  function filters(period) {
    return `<div class="dm-filters">${periods.map((n,i) =>
      `<span class="dm-range-${n} ${period === n ? 'active' : ''}">${labels.ranges[i]}</span>`).join('')}</div>`;
  }

  function toleranceCard() {
    // Food tolerance uses a separate 30-day window, even when the symptom filter changes.
    const items = [
      ['🥔', labels.potato, 15, 15],
      ['🧃', foods[4], 11, 8],
      ['🥣', foods[5], 10, 7]
    ];
    const rows = items.map(([emoji, name, total, safe]) => {
      const stats = labels.stats.replace('{{total}}', total).replace('{{safe}}', safe)
        .replace('{{percentage}}', Math.round(100 * safe / total));
      return `<div class="dm-food-stat"><span>${emoji}</span>
        <div>${name}<i class="${safe === total ? 'high' : 'good'}"></i><small>${stats}</small></div>
      </div>`;
    });
    return `<div class="dm-tolerance">
      <div class="dm-tolerance-head">
        <div><b>${labels.tolerated}</b><small>${labels.range}</small></div>
        ${icon('help')}
      </div>
      ${rows.join('')}
    </div>`;
  }

  function insights(period) {
    const rows = ranking[period].map(([id,count],i) => {
      const [nextId,nextCount] = ranking[14][i];
      return `<div class="dm-stat dm-row-${i}">
        <div class="dm-stat-label"><span>${symptoms[id]}</span><small>${days(count)}</small></div>
        <div class="dm-stat-label dm-next"><span>${symptoms[nextId]}</span><small>${days(nextCount)}</small></div>
        <div class="dm-rail"><i style="width:${100*count/period}%"></i></div>
      </div>`;
    }).join('');
    return `<div class="dm-insights">
      <div class="dm-heading">${t.tabs[1]}<span class="dm-ai">${icon('sparkle')} ${labels.ai}</span></div>
      <div class="dm-finding"><span>${icon('alert')}</span>${finding}</div>
      <div class="dm-rank">
        <b>${labels.rank}</b>${filters(period)}${rows}
        <div class="dm-all">${labels.all}</div>
      </div>
      ${toleranceCard()}
    </div>${tabs(1)}`;
  }

  function detail() {
    const stats = [[activeDays,activeDays],[3,3],[2,4],[4,9],[2,6],[1,4],[1,4]];
    return `<div class="dm-detail">
      <div class="dm-detail-nav"><span>${icon('left')}</span>${icon('help')}</div>
      ${filters(14)}
      <div class="dm-readout">
        <div class="dm-total"><b>${labels.summary}</b>
          <div><em>↗</em> ${labels.delta}</div>
          <div><em>↘</em> ${labels.average} ${decimal(5.3)} → ${decimal(4.4)}</div>
        </div>
      </div>
      <div class="dm-plot">${episodes.map((day,i) => {
        const peak = Math.max(0, ...day);
        const height = day.length ? Math.max(24, 88 * day.length / maxCount) : 3;
        const opacity = !peak ? .12 : peak < 4 ? .75 : peak < 7 ? .9 : 1;
        return `<div class="dm-bar-${i}">${i === selectedDay ? `
          <span class="dm-guide"></span>
          <div class="dm-point">${labels.point}<small>${trendDate(i)}</small></div>` : ''}
          <i style="height:${height}px;opacity:${opacity}"></i></div>`;
      }).join('')}
      </div>
      <div class="dm-axis"><span>${trendDate(0)}</span><span>${trendDate(episodes.length - 1)}</span></div>
      <b>${labels.before}</b>
      ${stats.map(([n,total],i) =>
        `<div class="dm-food-stat"><span>${['🧅','🥪','🥚','🍞','🧃','🥣','🍌'][i]}</span>
          <div>${foods[i]}<small>${labels.frequency.replace('{{total}}',total).replace('{{before}}',n).replace('{{percentage}}',Math.round(100*n/total))}</small></div>
        </div>`).join('')}
    </div>`;
  }

  function history() {
    const { severity, pain } = labels;
    const separator = /^(zh|ja)/.test(locale) ? '、' : ', ';
    const dayLabel = day => {
      const date = new Date(2026, 7, day);
      return `<b>${date.toLocaleDateString(locale, {weekday:'long'})}</b>${date.toLocaleDateString(locale, {dateStyle:'long'})}`;
    };
    const entries = [
      ['🌅', t.meal, '08:45', foods.slice(2,4).join(separator)],
      ['☀️', t.lunch, '12:30', foods.slice(0,2).join(separator)],
      ['😣', bloat, '14:00', severity + ' 8/10'],
      ['😖', pain, '18:30', severity + ' 6/10']
    ];
    return `<div class="dm-first-day">
      <div class="dm-day"><span>${t.today}</span>${dayLabel(1)}</div>
      <div class="dm-card"><span>🌅</span><div><time>08:15</time><b>${t.meal}</b><div>${foods[3]}${separator}${foods[2]}</div></div></div>
      <div class="dm-card"><span>☀️</span><div><time>12:10</time><b>${t.lunch}</b><div>${t.picks[0]}${separator}${t.picks[6]}</div></div></div>
    </div>
    <div class="dm-history">
      <div class="dm-day"><span>${t.today}</span>${dayLabel(26)}</div>
      <div class="dm-entries">
      ${entries.map(([emoji,label,time,desc]) =>
        `<div class="dm-card"><span>${emoji}</span><div><time>${time}</time><b>${label}</b><div>${desc}</div></div></div>`).join('')}
      </div>
    </div>`;
  }

  function shareSheet() {
    const share = count => labels.share.replace('{{count}}',count);
    return `<div class="dm-shade"></div>
      <div class="dm-share">
        <div class="dm-title">${icon('close')}${labels.ai}</div>
        <div class="dm-description">${labels.description}</div>
        ${periods.map(n => `<div class="dm-option dm-period-${n}"><span>${labels.lastDays.replace('{{count}}',n)}</span>${icon('check')}</div>`).join('')}
        <div class="dm-share-count"><span>${share(101)}</span><span>${share(28)}</span></div>
        <div class="dm-copy">${labels.copy}</div>
      </div>
      <div class="dm-toast">${icon('check')}${labels.copied}</div>`;
  }

  // Cues use the same clock as the touch indicators. No real clipboard or sharing actions.
  function symptomTimeline({track,slide,duration}) {
    function change(selector, property, before, after) {
      track(selector,property,[[0,before],[2210,before],[2560,after],[7300,after],[7600,before],[duration,before]]);
    }
    const white = '#fff', ink = '#251e18', brand = '#d98a68', paper = '#f7f5f3';
    change('.dm-rank .dm-range-30','backgroundColor',brand,paper);
    change('.dm-rank .dm-range-30','color',white,ink);
    change('.dm-rank .dm-range-14','backgroundColor',paper,brand);
    change('.dm-rank .dm-range-14','color',ink,white);
    change('.dm-stat-label:first-child','opacity',1,0);
    change('.dm-next','opacity',0,1);
    ranking[30].forEach(([,count], i) => {
      change('.dm-row-'+i+' i','width',100*count/30+'%',100*ranking[14][i][1]/14+'%');
    });
    track('.dm-row-0','backgroundColor',[[0,white],[4420,white],[4610,paper],[5000,white],[duration,white]]);
    track('.dm-status','backgroundColor',[[0,paper],[4720,paper],[5080,white],[11900,white],[12300,paper],[duration,paper]]);
    track('.dm-detail','opacity',[[0,0],[4720,0],[5080,1],[11900,1],[12300,0],[duration,0]]);
    track('.dm-detail','transform',[[0,'translateX(28px)'],[4720,'translateX(28px)',slide],[5160,'translateX(0)'],[11900,'translateX(0)'],[12300,'translateX(28px)'],[duration,'translateX(28px)']]);
    episodes.forEach((day,i) => {
      if (!day.length) return;
      const start = 5050+i*40;
      track('.dm-bar-'+i+' i','transform',[[0,'scaleY(0)'],[start,'scaleY(0)',slide],[start+520,'scaleY(1)'],[duration,'scaleY(1)']]);
    });
    track('.dm-guide, .dm-point','opacity',[[0,0],[8280,0],[8520,1],[duration,1]]);
    track('.dm-total','opacity',[[0,1],[8140,1],[8300,0],[duration,0]]);
  }

  function historyTimeline({track,slide,duration,y}) {
    // Previous month opens on its first day. The additional week travels with the grid.
    const current = '.dm-this-month, .dm-this-title, .dm-current';
    const previous = '.dm-last-month, .dm-last-title';
    track(current,'opacity',[[0,1],[1930,1],[2170,0],[11550,0],[11900,1],[duration,1]]);
    track(previous,'opacity',[[0,0],[2080,0],[2460,1],[11350,1],[11650,0],[duration,0]]);
    track('.dm-this-month','transform',[[0,'translateX(0)'],[1930,'translateX(0)'],[2300,'translateX(60px)'],
      [11550,'translateX(60px)',slide],[12000,'translateX(0)'],[duration,'translateX(0)']]);
    track('.dm-last-month','transform',[[0,'translateX(-60px)'],[2080,'translateX(-60px)',slide],[2520,'translateX(0)'],
      [11350,'translateX(0)'],[11750,'translateX(-60px)'],[duration,'translateX(-60px)']]);
    track('.dm-first-day','opacity',[[0,0],[2130,0],[2520,1],[4410,1],[4590,0],[duration,0]]);
    track('.dm-history','opacity',[[0,0],[4590,0],[4820,1],[11350,1],[11550,0],[duration,0]]);
    function select(selector,property,before,after) {
      track(selector,property,[[0,before],[4410,before],[4680,after],[duration,after]]);
    }
    [26,1].forEach((day,i) => {
      const selector = '.dm-last-month [data-day="'+day+'"]';
      select(selector,'backgroundColor',i ? '#f3e6de' : 'transparent',i ? 'transparent' : '#f3e6de');
      select(selector,'boxShadow',`inset 0 0 0 1px ${i ? '#edccbb' : 'transparent'}`,
        `inset 0 0 0 1px ${i ? 'transparent' : '#edccbb'}`);
      select(selector,'color',i ? '#d98a68' : '#251e18',i ? '#251e18' : '#d98a68');
    });
    const scrolled = y(-historyScroll + 'px');
    track('.dm-calendar-body','transform',[[0,y(0)],[6210,y(0),slide],[7380,scrolled],
      [11350,scrolled,slide],[11920,y(0)],[duration,y(0)]]);
  }

  function shareTimeline({track,slide,duration,y}) {
    track('.dm-shade','opacity',[[0,0],[2000,0,slide],[2500,.8],[7550,.8,slide],[8050,0],[duration,0]]);
    track('.dm-share','transform',[[0,y('101%')],[2000,y('101%'),slide],[2500,y(0)],[7550,y(0),slide],[8050,y('101%')],[duration,y('101%')]]);
    function switchPeriod(selector,prop,from,to) {
      track(selector,prop,[[0,from],[4530,from],[4750,to],[duration,to]]);
    }
    switchPeriod('.dm-period-90','color','#d98a68','#94867b');
    switchPeriod('.dm-period-7','color','#94867b','#d98a68');
    switchPeriod('.dm-period-90 svg, .dm-share-count span:first-child','opacity',1,0);
    switchPeriod('.dm-period-7 svg, .dm-share-count span:last-child','opacity',0,1);
    track('.dm-copy','backgroundColor',[[0,'transparent'],[6970,'transparent'],[7240,'rgba(241,239,237,.7)'],[7700,'transparent'],[duration,'transparent']]);
    track('.dm-toast','opacity',[[0,0],[7960,0],[8270,1],[10400,1],[10800,0],[duration,0]]);
    track('.dm-toast','transform',[[0,y('-18px')],[7960,y('-18px'),slide],[8330,y(0)],[duration,y(0)]]);
  }

  mount('insights', insights(30)+detail(), 13000, [
    ['.dm-rank .dm-range-14',2040], ['.dm-row-0 .dm-next span',4480], [`.dm-bar-${selectedDay}`,8140], ['.dm-detail-nav span',11660]
  ], symptomTimeline);
  mount('history', calendar(history()), 12700, [
    ['.dm-prev',1750], ['.dm-last-month [data-day="26"]',4230], ['.dm-history .dm-day span',11170,historyScroll]
  ], historyTimeline);
  mount('share', insights(14)+shareSheet(), 11500, [
    ['.dm-ai',1760], ['.dm-period-7 span',4340], ['.dm-copy',7310]
  ], shareTimeline);
})();
