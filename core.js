/* 内蒙古师范大学未来学习中心 · 应用内核
   路由、外壳、图标、图表原语、模态与提示 */

window.FL = window.FL || {};
FL.views = {};
FL.mount = {};

/* 统一挂载的外部平台地址 */
FL.researchUrl = 'https://chaoxing.libsp.net/#/home?hd=&select_agent_id=';

FL.state = {
  role: 'student',
  examId: 'secondary',
  coverageCourse: 'c1',
  classId: 'k1',
  collegeFilter: 'all',
  lang: '全部',
  taskDone: {},
  coaching: null,
  mock: null,
  wrongPoint: 'all',
  gradingSel: 'g1'
};

/* ---------------------------------------------------------------- 图标 */
FL.icon = function (name, cls) {
  var p = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/>',
    target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5"/>',
    tool: '<path d="M14.5 4.5a5 5 0 0 0 6 6L15 16l-4-4 5.5-5.5z"/><path d="M11 12 4 19l1 1 7-7"/>',
    chart: '<path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M22 20H2"/>',
    flask: '<path d="M9 3h6"/><path d="M10 3v6L5 20h14L14 9V3"/>',
    check: '<path d="m4 12.5 5 5L20 6"/>',
    bell: '<path d="M6 9a6 6 0 1 1 12 0c0 5 2 6 2 6H4s2-1 2-6z"/><path d="M10 19a2 2 0 0 0 4 0"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 4 4"/>',
    arrow: '<path d="M5 12h13"/><path d="m13 6 6 6-6 6"/>',
    plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
    chevron: '<path d="m9 5 7 7-7 7"/>',
    close: '<path d="M6 6l12 12"/><path d="M18 6 6 18"/>',
    menu: '<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a15 15 0 0 1 0 18a15 15 0 0 1 0-18"/>',
    route: '<circle cx="5" cy="19" r="2"/><circle cx="19" cy="5" r="2"/><path d="M7 19h6a4 4 0 0 0 0-8H8a4 4 0 0 1 0-8h9"/>',
    grid: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5z"/><path d="m3 13 9 5 9-5"/>',
    flag: '<path d="M5 21V4h9l-1 3h6l-2 5 2 5h-6l-1-3H5"/>',
    spark: '<path d="M12 3v5"/><path d="M12 16v5"/><path d="M3 12h5"/><path d="M16 12h5"/><path d="m6 6 3 3"/><path d="m15 15 3 3"/><path d="m18 6-3 3"/><path d="m9 15-3 3"/>',
    bot: '<rect x="4" y="8" width="16" height="11" rx="3"/><path d="M12 4v4"/><circle cx="9.2" cy="13" r="1"/><circle cx="14.8" cy="13" r="1"/><path d="M9.4 16.2h5.2"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    shield: '<path d="M12 3 5 6v6c0 4 3 7 7 9 4-2 7-5 7-9V6z"/>',
    doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/><path d="M9 12h6"/><path d="M9 16h6"/>',
    pin: '<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    play: '<path d="M8 5v14l11-7z"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    refresh: '<path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 3v6h-6"/>',
    list: '<path d="M8 6h13"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M3 6h.01"/><path d="M3 12h.01"/><path d="M3 18h.01"/>'
  }[name] || '';
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"' + (cls ? ' class="' + cls + '"' : '') + ' aria-hidden="true">' + p + '</svg>';
};

/* ---------------------------------------------------------------- 导航 */
FL.nav = {
  student: [
    { group: '我的', items: [
      { id: 'student/home', label: '工作台', icon: 'home' }
    ]},
    { group: '学习', items: [
      { id: 'student/tasks', label: '学习任务', icon: 'check', badge: '4' },
      { id: 'student/knowledge', label: '课程与教材', icon: 'book' },
      { id: 'student/research', label: '科研导航', icon: 'spark' }
    ]},
    { group: '考证', items: [
      { id: 'student/exam', label: '考证中心', icon: 'target', badge: '3' },
      { id: 'student/graph', label: '证书图谱', icon: 'route' },
      { id: 'student/mock', label: '模拟考试', icon: 'clock' },
      { id: 'student/skills', label: '教学技能', icon: 'tool' },
      { id: 'student/wrong', label: '错题本', icon: 'flag', badge: '8' }
    ]}
  ],
  teacher: [
    { group: '我的', items: [
      { id: 'teacher/home', label: '工作台', icon: 'home' }
    ]},
    { group: '教学', items: [
      { id: 'teacher/courses', label: '课程教学', icon: 'book' },
      { id: 'teacher/prepare', label: '智慧备课', icon: 'edit' },
      { id: 'teacher/paper', label: '出题组卷', icon: 'layers' },
      { id: 'teacher/grading', label: '试卷批阅', icon: 'flag' },
      { id: 'teacher/bank', label: '题库建设', icon: 'list' },
      { id: 'teacher/coverage', label: '考证与课程关联', icon: 'route' },
      { id: 'teacher/mentoring', label: '辅导考证进度', icon: 'chart', badge: '4' }
    ]},
    { group: '支持', items: [
      { id: 'teacher/classes', label: '教学班管理', icon: 'user' },
      { id: 'teacher/research', label: '科研导航', icon: 'spark' }
    ]}
  ],
  admin: [
    { group: '我的', items: [
      { id: 'admin/home', label: '工作台', icon: 'home' }
    ]},
    { group: '治理', items: [
      { id: 'admin/approvals', label: '待审批事项', icon: 'check', badge: '3' },
      { id: 'admin/outcome', label: '四类考试通过率', icon: 'target' },
      { id: 'admin/ops', label: '教学运行数据', icon: 'chart' },
      { id: 'admin/evaluation', label: '专业建设与评估', icon: 'flag' }
    ]},
    { group: '基础底座', items: [
      { id: 'admin/resources', label: '资源池治理', icon: 'doc' },
      { id: 'admin/data', label: '数据与报表', icon: 'list' }
    ]}
  ]
};

FL.titles = {
  'student/space': ['个人空间', '我的'],
  'student/home': ['个人工作台', '我的'],
  'student/exam': ['考证中心', '考证'],
  'student/graph': ['证书图谱', '考证'],
  'student/mock': ['模拟考试', '考证'],
  'student/wrong': ['错题本与复习计划', '考证'],
  'student/tasks': ['学习任务', '学习'],
  'student/knowledge': ['课程与教材', '学习'],
  'student/courses': ['一流本科课程认定名单', '学习'],
  'student/skills': ['教学技能 · 面试实训', '考证'],
  'student/research': ['科研导航', '学习'],
  'teacher/home': ['个人工作台', '我的'],
  'teacher/courses': ['课程教学', '教学'],
  'teacher/prepare': ['课程教学 · 备课', '教学'],
  'teacher/paper': ['课程教学 · 出题', '教学'],
  'teacher/grading': ['课程教学 · 批阅', '教学'],
  'teacher/bank': ['课程教学 · 题库建设', '教学'],
  'teacher/coverage': ['考证与课程关联看板', '教学'],
  'teacher/mentoring': ['辅导学生考证进度', '教学'],
  'teacher/classes': ['教学班管理', '支持'],
  'teacher/research': ['科研导航', '支持'],
  'admin/home': ['个人工作台', '我的'],
  'admin/outcome': ['四类考试通过率总览', '治理'],
  'admin/ops': ['教学运行数据', '治理'],
  'admin/evaluation': ['专业建设与评估指标', '治理'],
  'admin/approvals': ['待审批事项', '治理'],
  'admin/resources': ['资源池接入与治理', '基础底座'],
  'admin/data': ['数据与质量报告', '基础底座'],
  'gateway': ['边疆基础教育与校地服务', '基础底座']
};

/* 二级页面归属到一级导航 */
FL.defaultPath = { student: 'student/home', teacher: 'teacher/home', admin: 'admin/home' };

FL.navOf = function (path) {
  var map = {
    'student/graph': 'student/exam',
    'student/mock': 'student/exam'
  };
  return map[path] || path;
};

/* ---------------------------------------------------------------- 工具 */
FL.esc = function (s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
};
FL.avatarHTML = function (u) {
  return u && u.avatar
    ? '<img src="' + FL.esc(u.avatar) + '" alt="">'
    : FL.esc((u && u.initial) || '');
};
FL.pct = function (a, b) { return b ? Math.round((a / b) * 100) : 0; };
FL.exam = function (id) {
  return FL.data.exams.filter(function (e) { return e.id === (id || FL.state.examId); })[0];
};
FL.course = function (id) {
  return FL.data.courses.filter(function (c) { return c.id === (id || FL.state.coverageCourse); })[0];
};

/* ---------------------------------------------------------------- 二级页签 */
FL.courseTabs = function (active) {
  var items = [
    ['courses', '教学概览', 'teacher/courses'],
    ['prepare', '智慧备课', 'teacher/prepare'],
    ['paper', '出题组卷', 'teacher/paper'],
    ['grading', '试卷批阅', 'teacher/grading'],
    ['bank', '题库建设', 'teacher/bank']
  ];
  return '<div class="subtabs">' + items.map(function (it) {
    return '<a class="' + (active === it[0] ? 'on' : '') + '" href="#/' + it[2] + '">' + it[1] + '</a>';
  }).join('') + '</div>';
};

/* ---------------------------------------------------------------- AI 服务 */FL.aiApp = function (name) {
  var found = null;
  ['student', 'teacher', 'admin'].forEach(function (r) {
    (FL.data.aiApps[r] || []).forEach(function (a) { if (a.name === name) found = a; });
  });
  (FL.data.aiBase || []).forEach(function (a) { if (a.name === name) found = a; });
  return found;
};

FL.aiStrip = function (role) {
  var apps = FL.data.aiApps[role] || [];
  return '<div class="panel ai-panel">' +
    '<div class="panel-head"><h3>AI 服务</h3><span class="tag line">统一智能底座</span></div>' +
    '<div class="panel-body"><div class="ai-grid">' +
      apps.map(function (a) {
        return '<button class="ai-btn" data-ai="' + FL.esc(a.name) + '"><b>' + FL.esc(a.name) + '</b><span>' + FL.esc(a.desc) + '</span></button>';
      }).join('') +
    '</div></div></div>';
};

FL.aiModal = function (name) {
  var a = FL.aiApp(name) || { name: name, desc: '' };
  FL.modal({
    eyebrow: 'AI 服务',
    title: a.name,
    body: '<p style="font-size:13px;line-height:1.9;color:var(--ink-2)">' + FL.esc(a.desc) + '</p>' +
      (a.url ? '<div class="src"><b>模型入口</b><a href="' + a.url + '" target="_blank" rel="noopener">' + a.url + '</a></div>' : '') +
      '<div class="src"><b>调用底座</b>EduClaw 智能体调度 · 萤火虫多模态处理 · 智雅资源生成</div>',
    foot: '<button class="btn" data-close>关闭</button>' +
      (a.url
        ? '<a class="btn primary" href="' + a.url + '" target="_blank" rel="noopener" id="aiGo">打开大模型</a>'
        : '<button class="btn primary" id="aiRun">进入</button>')
  });
  var go = document.getElementById('aiGo');
  go && go.addEventListener('click', function () { FL._modalClose(); FL.toast('正在打开「' + a.name + '」'); });
  var ok = document.getElementById('aiRun');
  ok && ok.addEventListener('click', function () { FL._modalClose(); FL.toast(a.name + ' 已打开（演示）'); });
};

/* ---------------------------------------------------------------- 图表（ECharts） */
FL._pending = [];
FL._charts = [];

/* 把 CSS 变量取成真实色值，供 ECharts 使用 */
FL.color = function (c) {
  if (typeof c !== 'string') return c;
  var m = c.match(/var\((--[\w-]+)\)/);
  if (!m) return c;
  if (typeof getComputedStyle !== 'function') return '#2f5aa0';
  var v = getComputedStyle(document.documentElement).getPropertyValue(m[1]).trim();
  return v || '#2f5aa0';
};

FL.chart = function (option, height) {
  var i = FL._pending.length;
  FL._pending.push(option);
  return '<div class="chart" data-chart="' + i + '" style="height:' + (height || 200) + 'px"></div>';
};

FL.mountCharts = function () {
  FL._charts.forEach(function (c) { try { c.dispose(); } catch (e) {} });
  FL._charts = [];
  if (!window.echarts) { FL._pending = []; return; }
  document.querySelectorAll('[data-chart]').forEach(function (el) {
    var opt = FL._pending[+el.getAttribute('data-chart')];
    if (!opt) return;
    var ins = echarts.init(el, null, { renderer: 'canvas' });
    ins.setOption(Object.assign({
      textStyle: { fontFamily: 'Inter, "PingFang SC", "Microsoft YaHei", sans-serif', color: '#4a6482' },
      tooltip: {
        backgroundColor: 'rgba(18,38,62,.94)', borderWidth: 0, padding: [8, 12],
        textStyle: { color: '#fff', fontSize: 12 },
        extraCssText: 'border-radius:8px;box-shadow:0 10px 24px -14px rgba(16,40,70,.55)'
      }
    }, opt));
    FL._charts.push(ins);
  });
  FL._pending = [];
};

if (typeof window.addEventListener === 'function') {
  window.addEventListener('resize', function () {
    FL._charts.forEach(function (c) { try { c.resize(); } catch (e) {} });
  });
}

FL.ring = function (pct, opts) {
  opts = opts || {};
  var size = opts.size || 108, sw = opts.stroke || 7;
  var color = FL.color(opts.color || '#2f5aa0');
  return FL.chart({
    animationDuration: 700,
    series: [{
      type: 'gauge',
      startAngle: 90,
      endAngle: -270,
      radius: '96%',
      center: ['50%', '50%'],
      silent: true,
      pointer: { show: false },
      progress: { show: true, overlap: false, roundCap: true, width: sw, itemStyle: { color: color } },
      axisLine: { lineStyle: { width: sw, color: [[1, '#e9eff8']] } },
      splitLine: { show: false },
      axisTick: { show: false },
      axisLabel: { show: false },
      anchor: { show: false },
      detail: {
        valueAnimation: true,
        offsetCenter: opts.caption ? [0, '-4%'] : [0, '0%'],
        fontSize: Math.max(13, Math.round(size * 0.22)),
        fontWeight: 600,
        color: '#16304d',
        formatter: '{value}%'
      },
      title: {
        show: !!opts.caption,
        offsetCenter: [0, size >= 80 ? '34%' : '38%'],
        fontSize: Math.max(9, Math.round(size * 0.11)),
        color: '#8a9cae'
      },
      data: [{ value: pct, name: opts.caption || '' }]
    }]
  }, size);
};

/* 横向条形图：名称 + 辅助说明 + 进度条 + 数值 */
FL.barChart = function (rows, opts) {
  opts = opts || {};
  var toneColor = { ok: '#2f7d63', warn: '#c08a2e', bad: '#b04b3c', '': '#2f5aa0' };
  var max = opts.max || 100;
  var h = opts.height || rows.length * 42 + 16;
  return FL.chart({
    animationDuration: 600,
    grid: { left: 4, right: 52, top: 6, bottom: 2, containLabel: true },
    tooltip: { show: false },
    xAxis: { type: 'value', max: max, show: false },
    yAxis: {
      type: 'category',
      inverse: true,
      data: rows.map(function (r) { return r.name; }),
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: {
        margin: 12,
        formatter: function (v, i) {
          var r = rows[i];
          return r.sub ? '{n|' + v + '}\n{s|' + r.sub + '}' : '{n|' + v + '}';
        },
        rich: {
          n: { fontSize: 12, color: '#33506f', lineHeight: 17, fontWeight: 500, fontFamily: 'Inter, "PingFang SC", "Microsoft YaHei", sans-serif' },
          s: { fontSize: 10.5, color: '#8ba0b8', lineHeight: 15, fontFamily: 'Inter, "PingFang SC", "Microsoft YaHei", sans-serif' }
        }
      }
    },
    series: [{
      type: 'bar',
      barWidth: 6,
      showBackground: true,
      backgroundStyle: { color: '#eef3fa', borderRadius: 3 },
      itemStyle: { borderRadius: 3 },
      data: rows.map(function (r) {
        return { value: r.val, itemStyle: { color: toneColor[r.tone || ''] || toneColor[''] } };
      }),
      label: {
        show: true, position: 'right', distance: 10,
        fontSize: 11.5, fontWeight: 500, color: '#5f7b98',
        formatter: function (p) {
          var r = rows[p.dataIndex];
          return r.text || (r.val + '%');
        }
      }
    }]
  }, h);
};

FL.covBar = function (direct, indirect, none) {
  var t = direct + indirect + none || 1;
  return '<div class="cov-bar" role="img" aria-label="直接覆盖 ' + direct + '，间接覆盖 ' + indirect + '，未覆盖 ' + none + '">' +
    '<i style="width:' + (direct / t * 100) + '%;background:var(--s-ok)"></i>' +
    '<i style="width:' + (indirect / t * 100) + '%;background:var(--s-warn)"></i>' +
    '<i style="width:' + (none / t * 100) + '%;background:var(--s-bad)"></i></div>';
};

FL.covLegend = function (direct, indirect, none) {
  return '<div class="cov-legend">' +
    '<span><em style="background:var(--s-ok)"></em>直接覆盖 <b class="mono">' + direct + '</b></span>' +
    '<span><em style="background:var(--s-warn)"></em>间接覆盖 <b class="mono">' + indirect + '</b></span>' +
    '<span><em style="background:var(--s-bad)"></em>未覆盖 <b class="mono">' + none + '</b></span>' +
  '</div>';
};

FL.spark = function (values, w, h, color) {
  w = w || 120; h = h || 34;
  var max = Math.max.apply(null, values), min = Math.min.apply(null, values);
  var span = max - min || 1;
  var pts = values.map(function (v, i) {
    return (i / (values.length - 1) * (w - 2) + 1).toFixed(1) + ',' + (h - 3 - (v - min) / span * (h - 8)).toFixed(1);
  }).join(' ');
  return '<svg width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="true">' +
    '<polyline points="' + pts + '" fill="none" stroke="' + (color || 'var(--indigo)') + '" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>' +
  '</svg>';
};

FL.lineChart = function (series, w, h) {
  var years = series.map(function (s) { return s.year; });
  var vals = series.map(function (s) { return s.rate; });
  var grad = window.echarts
    ? new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        { offset: 0, color: 'rgba(47,90,160,.20)' },
        { offset: 1, color: 'rgba(47,90,160,0)' }
      ])
    : 'rgba(47,90,160,.12)';
  return FL.chart({
    animationDuration: 700,
    grid: { left: 6, right: 18, top: 26, bottom: 4, containLabel: true },
    tooltip: { trigger: 'axis', valueFormatter: function (v) { return v + '%'; } },
    xAxis: {
      type: 'category', data: years, boundaryGap: false,
      axisLine: { lineStyle: { color: 'rgba(26,60,110,.16)' } },
      axisTick: { show: false },
      axisLabel: { color: '#7b8fa6', fontSize: 11, margin: 12 }
    },
    yAxis: {
      type: 'value',
      min: function (v) { return Math.max(0, Math.floor(v.min) - 4); },
      max: function (v) { return Math.ceil(v.max) + 3; },
      splitLine: { lineStyle: { color: 'rgba(26,60,110,.07)' } },
      axisLabel: { color: '#7b8fa6', fontSize: 11, formatter: '{value}%' }
    },
    series: [{
      type: 'line', smooth: 0.35, symbol: 'circle', symbolSize: 6,
      data: vals,
      lineStyle: { width: 2.4, color: '#2f5aa0' },
      itemStyle: { color: '#fff', borderColor: '#2f5aa0', borderWidth: 2 },
      areaStyle: { color: grad },
      label: { show: true, position: 'top', distance: 8, color: '#2f5aa0', fontSize: 10.5, fontWeight: 500, formatter: '{c}%' }
    }]
  }, h || 200);
};

/* ---------------------------------------------------------------- 模态 / 提示 */
FL.modal = function (cfg) {
  var root = document.getElementById('modal-root');
  var prev = document.activeElement;
  function close() {
    root.innerHTML = '';
    document.removeEventListener('keydown', onKey);
    if (prev && prev.focus) prev.focus();
  }
  function onKey(e) {
    if (e.key === 'Escape') close();
  }
  root.innerHTML = '<div class="modal-backdrop" data-close>' +
    '<div class="modal" role="dialog" aria-modal="true" aria-label="' + FL.esc(cfg.title) + '">' +
      '<div class="modal-head"><div>' +
        (cfg.eyebrow ? '<div class="eyebrow">' + FL.esc(cfg.eyebrow) + '</div>' : '') +
        '<h3>' + FL.esc(cfg.title) + '</h3></div>' +
        '<button class="icon-btn" data-close aria-label="关闭">' + FL.icon('close') + '</button></div>' +
      '<div class="modal-body">' + cfg.body + '</div>' +
      (cfg.foot ? '<div class="modal-foot">' + cfg.foot + '</div>' : '') +
    '</div></div>';
  root.querySelectorAll('[data-close]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      if (el.classList.contains('modal-backdrop')) {
        if (e.target === el) close();
      } else {
        close();
      }
    });
  });
  var f = root.querySelector('.modal button');
  if (f) f.focus();
  document.addEventListener('keydown', onKey);
  FL._modalClose = close;
  return close;
};

FL.toast = function (msg) {
  var root = document.getElementById('toast-root');
  var el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = FL.icon('check') + '<span>' + FL.esc(msg) + '</span>';
  root.appendChild(el);
  setTimeout(function () {
    el.style.transition = 'opacity .3s, transform .3s';
    el.style.opacity = '0';
    el.style.transform = 'translateY(6px)';
    setTimeout(function () { el.remove(); }, 320);
  }, 2400);
};

/* ---------------------------------------------------------------- 悬浮智能体入口 */
FL.launcherHTML = function () {
  var a = (FL.data.agents || [])[0];
  if (!a) return '';
  var label = a.tag ? a.name + ' · ' + a.tag : a.name;
  return '<a class="fab" id="fab" href="' + a.url + '" target="_blank" rel="noopener" draggable="false" aria-label="' + FL.esc(label) + '">' +
      '<span class="fab-avatar">' +
        '<img src="' + a.avatar + '" alt="' + FL.esc(a.name) + '">' +
      '</span>' +
    '</a>';
};

FL.bindLauncher = function (root) {
  var el = (root || document).querySelector('#fab');
  if (!el || el.getAttribute('data-drag') === '1') return;
  el.setAttribute('data-drag', '1');

  var st = { down: false, moved: false, sx: 0, sy: 0, ox: 0, oy: 0 };

  // 记忆上次拖拽位置（本次会话内有效）
  try {
    var saved = sessionStorage.getItem('fl_fab_pos');
    if (saved) {
      var sp = JSON.parse(saved);
      if (sp && typeof sp.x === 'number' && typeof sp.y === 'number') {
        el.style.left = Math.min(sp.x, window.innerWidth - el.offsetWidth - 8) + 'px';
        el.style.top = Math.min(sp.y, window.innerHeight - el.offsetHeight - 8) + 'px';
        el.style.right = 'auto';
        el.style.bottom = 'auto';
      }
    }
  } catch (err) {}

  el.addEventListener('pointerdown', function (e) {
    e.preventDefault();
    st.down = true;
    st.moved = false;
    st.sx = e.clientX;
    st.sy = e.clientY;
    var r = el.getBoundingClientRect();
    st.ox = r.left;
    st.oy = r.top;
    el.classList.add('dragging');
    try { el.setPointerCapture(e.pointerId); } catch (err) {}
  });

  el.addEventListener('pointermove', function (e) {
    if (!st.down) return;
    var dx = e.clientX - st.sx;
    var dy = e.clientY - st.sy;
    if (!st.moved && Math.abs(dx) + Math.abs(dy) < 5) return;
    st.moved = true;
    var w = el.offsetWidth;
    var h = el.offsetHeight;
    var x = Math.min(Math.max(8, st.ox + dx), window.innerWidth - w - 8);
    var y = Math.min(Math.max(8, st.oy + dy), window.innerHeight - h - 8);
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    el.style.right = 'auto';
    el.style.bottom = 'auto';
  });

  function endDrag(e) {
    if (!st.down) return;
    st.down = false;
    el.classList.remove('dragging');
    try { el.releasePointerCapture(e.pointerId); } catch (err) {}
    if (!st.moved) {
      var href = el.getAttribute('href');
      if (href) window.open(href, '_blank', 'noopener');
    } else {
      try {
        var r = el.getBoundingClientRect();
        sessionStorage.setItem('fl_fab_pos', JSON.stringify({ x: Math.round(r.left), y: Math.round(r.top) }));
      } catch (err) {}
    }
  }
  el.addEventListener('pointerup', endDrag);
  el.addEventListener('pointercancel', endDrag);

  el.addEventListener('click', function (e) {
    e.preventDefault();
    e.stopPropagation();
    st.moved = false;
  });
};

/* ---------------------------------------------------------------- 校徽（示意重绘，可替换为学校正式素材） */
var _emblemSeq = 0;
FL.emblem = function (cls) {
  var i = ++_emblemSeq;
  return '<svg class="emblem' + (cls ? ' ' + cls : '') + '" viewBox="0 0 64 64" fill="none" aria-hidden="true">' +
    '<defs>' +
      '<path id="emA' + i + '" d="M11 32a21 21 0 0 1 42 0"/>' +
      '<path id="emB' + i + '" d="M53 32a21 21 0 0 1-42 0"/>' +
    '</defs>' +
    '<circle cx="32" cy="32" r="30.4" stroke="currentColor" stroke-width="1.4"/>' +
    '<circle cx="32" cy="32" r="26.3" stroke="currentColor" stroke-width=".55" opacity=".55"/>' +
    '<text class="em-t" font-size="6.2" letter-spacing="1.2" fill="currentColor">' +
      '<textPath href="#emA' + i + '" startOffset="50%" text-anchor="middle">内蒙古师范大学</textPath></text>' +
    '<text class="em-t" font-size="3.3" letter-spacing=".85" fill="currentColor" opacity=".72">' +
      '<textPath href="#emB' + i + '" startOffset="50%" text-anchor="middle">INNER MONGOLIA NORMAL UNIVERSITY</textPath></text>' +
    '<g stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M32 15.4l2.1 3.7h-4.2z" fill="currentColor" stroke="none"/>' +
      '<path d="M30.4 19.6h3.2v13.2h-3.2z"/>' +
      '<path d="M28 23.6h8M27.6 27.2h8.8M29 30.6h5.2"/>' +
      '<path d="M23.2 25.8v7M40.8 25.8v7"/>' +
      '<path d="M21.6 27.8h3.2M39.2 27.8h3.2"/>' +
      '<path d="M21.4 32.8h21.2"/>' +
      '<path d="M18.8 40.2l5.4-4.2 4.6 3 4-4.6 4.2 4.4 4.6-3.2 5.2 4.6" opacity=".9"/>' +
      '<path d="M19.8 43.8h24.4M22.6 46.8h18.8" opacity=".5"/>' +
    '</g>' +
  '</svg>';
};

/* ---------------------------------------------------------------- 外壳 */
function railHTML(role) {
  var groups = FL.nav[role] || FL.nav.student;
  return '<aside class="rail" id="rail">' +
    '<a class="rail-brand" href="#/portal" aria-label="返回门户首页">' +
      FL.emblem() +
      '<div><b>内蒙古师范大学</b><span>未来学习中心</span></div>' +
    '</a>' +
    '<nav class="rail-nav" aria-label="主导航">' +
      groups.map(function (g) {
        return '<div class="rail-group"><span>' + g.group + '</span>' + g.items.map(function (it) {
          return '<a href="#/' + it.id + '" data-route="' + it.id + '">' + FL.icon(it.icon) +
            '<span>' + it.label + '</span>' + (it.badge ? '<span class="badge-mini">' + it.badge + '</span>' : '') + '</a>';
        }).join('') + '</div>';
      }).join('') +
    '</nav>' +
    '<div class="rail-foot">' +
      '<svg class="rail-motif" viewBox="0 0 160 22" fill="none" stroke="#fff" stroke-width="1" aria-hidden="true">' +
        '<path d="M0 16 18 8l14 6 16-9 14 7 18-8 14 8 16-6 14 6 16-10 20 9"/>' +
        '<path d="M0 20h160" opacity=".5"/></svg>' +
      '<p>© 2026 内蒙古师范大学<br>未来学习中心</p>' +
    '</div>' +
  '</aside>';
}

function topbarHTML(path) {
  var role = FL.state.role;
  var u = FL.data.user[role];
  var t = FL.titles[path] || ['', ''];
  return '<header class="topbar">' +
    '<button class="icon-btn rail-toggle" id="railToggle" aria-label="展开导航">' + FL.icon('menu') + '</button>' +
    '<div class="crumb"><span>' + (path === 'gateway' ? '公共服务' : u.roleLabel + '端') + '</span><i>/</i><span>' + t[1] + '</span><i>/</i><b>' + t[0] + '</b></div>' +
    '<div class="search" id="searchOpen" role="button" tabindex="0" aria-label="搜索资源与考点">' +
      FL.icon('search') + '<input type="text" placeholder="搜索考点、课程、资源" readonly aria-label="搜索"><kbd>Ctrl K</kbd></div>' +
    '<div class="topbar-rel" id="noticeWrap">' +
      '<button class="icon-btn" id="noticeBtn" aria-label="通知，3 条未读">' + FL.icon('bell') + '<span class="dot"></span></button>' +
    '</div>' +
    '<div class="who"><b>' + u.name + '</b><span>' + u.meta + '</span></div>' +
    '<div class="avatar" aria-hidden="true">' + FL.avatarHTML(u) + '</div>' +
  '</header>';
}

function noticePop() {
  return '<div class="pop" id="noticePop">' +
    '<div class="pop-head"><span>通知</span><button class="btn ghost sm" id="readAll">全部已读</button></div>' +
    FL.data.notices.map(function (n) {
      return '<div class="pop-item"><span class="pi-dot"></span><div><div>' + FL.esc(n.text) + '</div>' +
        '<span class="pi-time">' + n.tag + ' · ' + n.time + '</span></div></div>';
    }).join('') +
  '</div>';
}

/* ---------------------------------------------------------------- 搜索面板 */
function openSearch() {
  var root = document.getElementById('modal-root');
  var idx = FL.data.searchIndex;
  root.innerHTML = '<div class="search-panel" id="searchPanel">' +
    '<div class="search-box" role="dialog" aria-modal="true" aria-label="全局搜索">' +
      '<div class="sb-input">' + FL.icon('search') +
        '<input type="text" id="sbInput" placeholder="搜索考点、课程、资源包、功能…" aria-label="搜索关键词">' +
        '<button class="btn ghost sm" data-close>ESC</button></div>' +
      '<div class="sb-body" id="sbBody"></div>' +
    '</div></div>';
  var input = document.getElementById('sbInput');
  var body = document.getElementById('sbBody');

  function paint(q) {
    var list = idx.filter(function (it) {
      return !q || (it.title + it.sub + it.type).toLowerCase().indexOf(q.toLowerCase()) > -1;
    }).slice(0, 14);
    if (!list.length) {
      body.innerHTML = '<div class="empty"><b>没有找到相关内容</b><p>试试「素质教育」「教育学原理」或「资源包」。也可以从左侧导航直接进入对应模块。</p></div>';
      return;
    }
    var groups = {};
    list.forEach(function (it) { (groups[it.type] = groups[it.type] || []).push(it); });
    body.innerHTML = Object.keys(groups).map(function (g) {
      return '<div class="sb-group"><span>' + g + '</span>' + groups[g].map(function (it) {
        return '<a class="sb-item" href="' + it.href + '" data-close>' + FL.icon('arrow') +
          '<span>' + FL.esc(it.title) + '</span><span class="si-type">' + FL.esc(it.sub) + '</span></a>';
      }).join('') + '</div>';
    }).join('');
  }
  paint('');
  input.focus();
  input.addEventListener('input', function () { paint(input.value.trim()); });
  root.querySelectorAll('[data-close]').forEach(function (el) {
    el.addEventListener('click', function () { root.innerHTML = ''; });
  });
  var panelEl = document.getElementById('searchPanel');
  panelEl && panelEl.addEventListener('click', function (e) {
    if (e.target === panelEl) root.innerHTML = '';
  });
  document.addEventListener('keydown', function esc(e) {
    if (e.key === 'Escape') { root.innerHTML = ''; document.removeEventListener('keydown', esc); }
  });
}

FL.openSearch = openSearch;

/* ---------------------------------------------------------------- 路由 */
function currentPath() {
  var h = location.hash.replace(/^#\/?/, '');
  if (!h) return 'portal';
  return h;
}

FL.render = function () {
  var path = currentPath();
  var app = document.getElementById('app');
  if (FL._mockTimer) { clearInterval(FL._mockTimer); FL._mockTimer = null; }
  FL._pending = [];

  if (path === 'portal') {
    FL.state.role = 'student';
    app.innerHTML = FL.views.portal() + FL.launcherHTML();
    FL.mount.portal && FL.mount.portal(app);
    FL.bindLauncher(app);
    FL.mountCharts();
    window.scrollTo(0, 0);
    return;
  }

  if (path === 'student/space') {
    FL.state.role = 'student';
    app.innerHTML = FL.views['student/space']() + FL.launcherHTML();
    FL.mount['student/space'] && FL.mount['student/space'](app);
    FL.bindLauncher(app);
    window.scrollTo(0, 0);
    return;
  }

  var role = path.split('/')[0];
  if (['student', 'teacher', 'admin'].indexOf(role) === -1) role = FL.state.role;
  FL.state.role = role;

  var view = FL.views[path];
  var html = view ? view() : '<div class="panel"><div class="empty"><b>页面不存在</b><p>该演示页面尚未实现，请从左侧导航返回。</p><a class="btn" href="#/' + (FL.defaultPath[role] || 'student/exam') + '">返回入口</a></div></div>';

  app.innerHTML = '<div class="shell">' + railHTML(role) +
    '<div class="main">' + topbarHTML(path) +
      '<main class="view" id="view"><div class="view-inner">' + html + '</div></main>' +
    '</div></div>' + FL.launcherHTML();

  window.scrollTo(0, 0);
  bindShell(app);
  FL.bindLauncher(app);
  FL.mount[path] && FL.mount[path](app);
  FL.mountCharts();
};

function bindShell(app) {
  // 角色切换
  var rs = document.getElementById('roleSwitch');
  rs && rs.addEventListener('click', function (e) {
    e.stopPropagation();
    var open = document.querySelector('.pop[data-role]');
    if (open) { open.remove(); rs.setAttribute('aria-expanded', 'false'); return; }
    var roles = [
      { k: 'student', label: '学生', desc: '考证与学习', path: 'student/exam' },
      { k: 'teacher', label: '教师', desc: '教学与辅导', path: 'teacher/home' },
      { k: 'admin', label: '管理者', desc: '治理与决策', path: 'admin/home' }
    ];
    var pop = document.createElement('div');
    pop.className = 'pop';
    pop.setAttribute('data-role', '1');
    pop.style.left = '12px';
    pop.style.right = '12px';
    pop.style.width = 'auto';
    pop.innerHTML = '<div class="pop-head"><span>切换角色</span></div>' +
      roles.map(function (r) {
        return '<a class="pop-item" href="#/' + r.path + '"><span class="pi-dot"></span><div><b>' + r.label +
          '</b><span class="pi-time">' + r.desc + '</span></div></a>';
      }).join('') +
      '<a class="pop-item" href="#/portal"><span class="pi-dot"></span><div><b>返回门户首页</b><span class="pi-time">重新选择身份</span></div></a>';
    rs.parentNode.appendChild(pop);
    rs.setAttribute('aria-expanded', 'true');
    pop.addEventListener('click', function () { pop.remove(); });
  });

  // 通知
  var nb = document.getElementById('noticeBtn');
  nb && nb.addEventListener('click', function (e) {
    e.stopPropagation();
    var exist = document.getElementById('noticePop');
    if (exist) { exist.remove(); return; }
    document.getElementById('noticeWrap').insertAdjacentHTML('beforeend', noticePop());
    document.getElementById('readAll').addEventListener('click', function () {
      document.getElementById('noticePop').remove();
      document.querySelector('.icon-btn .dot') && document.querySelector('.icon-btn .dot').remove();
      FL.toast('已全部标记为已读');
    });
  });
  if (!FL._docBound) {
    FL._docBound = true;
    document.addEventListener('click', function (e) {
      if (!e.target.closest('#noticeWrap')) {
        var p = document.getElementById('noticePop'); p && p.remove();
      }
      if (!e.target.closest('#roleSwitch') && !e.target.closest('.pop')) {
        var r = document.querySelector('.pop[data-role]'); r && r.remove();
      }
    });
  }

  // 搜索
  var so = document.getElementById('searchOpen');
  so && so.addEventListener('click', openSearch);
  so && so.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openSearch(); }
  });

  // 移动端导航
  var rt = document.getElementById('railToggle');
  rt && rt.addEventListener('click', function () {
    var rail = document.getElementById('rail');
    rail.classList.toggle('open');
    rt.setAttribute('aria-label', rail.classList.contains('open') ? '收起导航' : '展开导航');
  });
  app.querySelectorAll('.rail-nav a').forEach(function (a) {
    a.addEventListener('click', function () {
      var rail = document.getElementById('rail');
      rail && rail.classList.remove('open');
    });
  });

  // 导航高亮
  var path = FL.navOf(currentPath());
  app.querySelectorAll('.rail-nav a').forEach(function (a) {
    if (a.getAttribute('data-route') === path) {
      a.classList.add('on');
      a.setAttribute('aria-current', 'page');
    }
  });

  // AI 服务入口
  app.addEventListener('click', function (e) {
    var b = e.target.closest('[data-ai]');
    if (b) FL.aiModal(b.getAttribute('data-ai'));
  });
}

document.addEventListener('keydown', function (e) {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (!document.getElementById('searchPanel')) openSearch();
  }
});

/* ---------------------------------------------------------------- 启动 */
FL.boot = function () {
  window.addEventListener('hashchange', FL.render);
  FL.render();
};
