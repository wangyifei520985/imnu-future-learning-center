/* 视图 · 门户与学生端 */

/* ============================================================ 门户首页 */
FL.views.portal = function () {
  function roleIcon(key) {
    var p = {
      student: '<path d="M16 6.4 3.6 12.2 16 18l12.4-5.8z"/><path d="M8.2 14.9v5.4c0 2.4 3.5 4.3 7.8 4.3s7.8-1.9 7.8-4.3v-5.4"/><path d="M28.4 12.2v7.1"/>',
      teacher: '<rect x="4.2" y="4.4" width="23.6" height="16.2" rx="2.4"/><path d="M4.2 16.6h23.6"/><path d="M10.4 9h6.8"/><path d="M10.4 12.2h4.4"/><path d="M13 27.6h6"/><path d="M16 20.6v7"/>',
      admin: '<path d="M16 3.6 5.8 7.9v7.5c0 5.6 4.3 10 10.2 12.4 5.9-2.4 10.2-6.8 10.2-12.4V7.9z"/><path d="m11.4 15.9 3.3 3.3 6.2-6.4"/>'
    }[key];
    return '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>';
  }

  function roleCard(o) {
    return '<a class="p2role is-' + o.key + '" href="#/' + o.href + '">' +
        '<img class="p2role-art" src="assets/roles/' + o.key + '-card.jpg" alt="" aria-hidden="true">' +
        '<span class="p2role-ico">' + roleIcon(o.key) + '</span>' +
        '<span class="p2role-t"><b>' + o.name + '</b><em>' + o.en + '</em></span>' +
        '<span class="p2role-d">' + o.desc + '</span>' +
        '<span class="p2role-go">进入' + FL.icon('arrow') + '</span>' +
      '</a>';
  }

  function courseCard(c) {
    return '<a class="p2cc" href="https://xueyinonline.com/detail/' + c.id + '" target="_blank" rel="noopener">' +
        '<span class="p2cc-img" style="background-image:url(\'' + c.cover + '\')" aria-hidden="true"></span>' +
        '<span class="p2cc-body"><b>' + FL.esc(c.name) + '</b>' +
          '<em>' + FL.esc(c.teacher) + ' · ' + FL.esc(c.term) + '</em>' +
          '<span class="p2cc-meta">' + (c.level ? '<i>' + (c.level.indexOf('国家级') > -1 ? '国家级' : '自治区级') + '</i>' : '<i>学银在线</i>') +
            '<i>' + FL.esc(c.college) + '</i></span>' +
        '</span></a>';
  }

  var agents = [];
  [['student', '学生'], ['teacher', '教师'], ['admin', '管理']].forEach(function (r) {
    FL.data.aiApps[r[0]].forEach(function (a) {
      agents.push({ role: r[1], name: a.name, desc: a.desc });
    });
  });

  return '<div class="portal2">' +
    '<header class="p2bar">' +
      '<div class="p2brand">' + FL.emblem() +
        '<div class="p2brand-t"><b>内蒙古师范大学</b><span>未来学习中心</span></div></div>' +
      '<div class="p2acts">' +
        '<button class="p2icon" id="p2Search" aria-label="搜索">' + FL.icon('search') + '</button>' +
        '<button class="p2login" id="pLogin">登 录</button>' +
      '</div>' +
    '</header>' +

    '<section class="p2hero">' +
      '<div class="p2hero-img"></div>' +
      '<div class="p2hero-in">' +
        '<span class="p2hero-tag">未来学习中心<span>FUTURE LEARNING CENTER</span></span>' +
      '</div>' +
    '</section>' +

    '<main class="p2main">' +
      '<div class="p2roles">' +
        roleCard({ key: 'student', name: '学生', en: 'STUDENT', href: 'student/home',
          desc: '教资考证 · 题库练习<br>错题复习 · 教学技能' }) +
        roleCard({ key: 'teacher', name: '教师', en: 'TEACHER', href: 'teacher/home',
          desc: '课程教学 · 备课出题<br>试卷批阅 · 题库建设' }) +
        roleCard({ key: 'admin', name: '管理者', en: 'ADMINISTRATOR', href: 'admin/home',
          desc: '考试通过率 · 运行数据<br>专业评估 · 审批' }) +
      '</div>' +
      '<section class="p2sec">' +
        '<div class="p2sec-h">' +
          '<h2>课程成果广场</h2>' +
          '<span class="p2sec-sub">内蒙古师范大学·国家级一流课程·自治区一流课程</span>' +
          '<div class="p2rail-btns">' +
            '<button data-rail="-1" aria-label="上一组课程">' + FL.icon('arrow') + '</button>' +
            '<button data-rail="1" aria-label="下一组课程">' + FL.icon('arrow') + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="p2rail" id="courseRail">' +
          FL.data.realCourses.map(courseCard).join('') +
        '</div>' +
      '</section>' +

      '<section class="p2sec">' +
        '<div class="p2sec-h">' +
          '<h2>AI资源中心</h2>' +
          '<div class="p2tabs" id="aiTabs">' +
            '<button class="on" data-ai-tab="model">垂域大模型</button>' +
            '<button data-ai-tab="agent">AI 智能体</button>' +
            '<button data-ai-tab="knowledge">AI知识库</button>' +
          '</div>' +
        '</div>' +
        '<div class="p2ai" data-aipanel="model">' +
          FL.data.aiModels.map(function (M) {
            return '<div class="p2embed p2embed-model">' +
                '<iframe src="' + M.url + '" title="' + FL.esc(M.name) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>' +
              '</div>';
          }).join('') +
        '</div>' +
        '<div class="p2ai" data-aipanel="agent" hidden>' +
          '<div class="p2agents">' +
            (FL.data.agents || []).map(function (a) {
              var external = /^(http|agents\/)/.test(a.url || '');
              return '<a class="p2agent is-link agent-tone-1" href="' + FL.esc(a.url || '#') + '"' +
                  (external ? ' target="_blank" rel="noopener"' : '') + '>' +
                '<span class="p2agent-cover" style="background-image:url(\'' + FL.esc(a.cover || 'assets/agents/agent-1.jpg') + '\')">' +
                  '<span class="p2agent-cover-copy">' +
                    '<em>智能体</em><b>' + FL.esc(a.name) + '</b>' +
                    '<span class="p2agent-tags">' + (a.tags || ['校级智能体', '学习助手', '师范教育']).map(function (t) { return '<i>' + FL.esc(t) + '</i>'; }).join('') + '</span>' +
                  '</span>' +
                '</span>' +
                '<span class="p2agent-body">' +
                  '<em>' + FL.esc(a.desc) + '</em>' +
                  '<span class="p2agent-meta"><span>内蒙古师范大学</span><span>智能体入口</span></span>' +
                  '<span class="p2agent-go">打开入口' + FL.icon('arrow') + '</span>' +
                '</span></a>';
            }).join('') +
            agents.map(function (a, i) {
              var tags = a.role === '教师'
                ? ['教师服务', '备课中心', '教学支持']
                : a.role === '管理'
                  ? ['管理服务', '教学治理', '数据决策']
                  : ['学生服务', '学习助手', '教育实践'];
              var art = i % 5 + 2;
              return '<div class="p2agent agent-tone-' + (i % 6 + 2) + '">' +
                '<span class="p2agent-cover" style="background-image:url(\'assets/agents/agent-' + art + '.jpg\')">' +
                  '<span class="p2agent-cover-copy">' +
                    '<em>智能体</em><b>' + FL.esc(a.name) + '</b>' +
                    '<span class="p2agent-tags">' + tags.map(function (t) { return '<i>' + t + '</i>'; }).join('') + '</span>' +
                  '</span>' +
                '</span>' +
                '<span class="p2agent-body">' +
                  '<em>' + FL.esc(a.desc) + '</em>' +
                  '<span class="p2agent-meta"><span>超星未来学习中心</span><span>' + FL.esc(a.role) + '智能体</span></span>' +
                '</span></div>';
            }).join('') +
          '</div>' +
        '</div>' +
        '<div class="p2ai" data-aipanel="knowledge" hidden>' +
          '<div class="p2kb">' +
            (FL.data.knowledgeBases || []).map(function (k) {
              var open = k.url
                ? '<a class="p2kb-card is-link" href="' + FL.esc(k.url) + '" target="_blank" rel="noopener">'
                : '<article class="p2kb-card">';
              var close = k.url ? '</a>' : '</article>';
              return open +
                '<span class="p2kb-cover"><img src="' + FL.esc(k.cover) + '" alt="' + FL.esc(k.name) + '"></span>' +
                '<span class="p2kb-body">' +
                  '<span class="p2kb-tags"><i>学科库</i><i>' + FL.esc(k.subject) + '</i></span>' +
                  '<b>' + FL.esc(k.name) + '</b>' +
                  '<em>' + FL.esc(k.desc) + '</em>' +
                  '<span class="p2kb-meta"><u>内蒙古师范大学</u><u>' + FL.esc(k.date) + '</u></span>' +
                  (k.url ? '<span class="p2kb-go">进入知识库' + FL.icon('arrow') + '</span>' : '') +
                '</span>' + close;
            }).join('') +
          '</div>' +
        '</div>' +
      '</section>' +
      '<section class="p2emp" id="employmentMapSection" aria-labelledby="employmentMapTitle">' +
        '<div class="p2emp-head">' +
          '<span class="p2emp-wing"></span>' +
          '<div class="p2emp-title">' +
            '<span class="p2emp-kicker">校地协同 · 就业服务</span>' +
            '<h2 id="employmentMapTitle">教育实习双选分布图</h2>' +
          '</div>' +
          '<span class="p2emp-wing"></span>' +
        '</div>' +
        '<div class="p2emp-kpis" id="empKpis"></div>' +
        '<div class="p2emp-toolbar">' +
          '<div class="p2emp-seg" id="empMetric">' +
            '<button class="on" data-emp-metric="signed">实习人数</button>' +
            '<button data-emp-metric="plan">招聘计划</button>' +
            '<button data-emp-metric="applications">申报人数</button>' +
          '</div>' +
          '<button class="p2emp-reset" id="empReset">' + FL.icon('refresh') + '重置</button>' +
        '</div>' +
        '<div class="p2emp-grid">' +
          '<aside class="p2emp-rank">' +
            '<div class="p2emp-panel-h"><h3>就业地区排名</h3><span id="empRegionCount">14 个地区</span></div>' +
            '<div class="p2emp-list" id="empRegionList"></div>' +
          '</aside>' +
          '<div class="p2emp-mapbox">' +
            '<div class="p2emp-maphead">' +
              '<div><span id="empMetricLabel">实习人数</span><b><i id="empMapTotal" data-count="0" data-current="0">0</i><small>人</small></b></div>' +
              '<div class="p2emp-legend"><span><i class="in"></i>内蒙古自治区</span></div>' +
            '</div>' +
            '<div class="p2emp-map" id="empMap" aria-label="内蒙古自治区教育实习双选分布地图"></div>' +
          '</div>' +
          '<aside class="p2emp-detail">' +
            '<div class="p2emp-detail-h"><div><span id="empDetailProvince">内蒙古自治区</span><h3 id="empDetailCity">呼和浩特市</h3></div><i id="empDetailScope">自治区内</i></div>' +
            '<div class="p2emp-detail-nums" id="empDetailNums"></div>' +
            '<div class="p2emp-detail-sec"><div class="p2emp-detail-t"><b>主要就业岗位</b><span>岗位数量</span></div><div id="empJobBars" class="p2emp-jobbars"></div></div>' +
            '<div class="p2emp-detail-sec"><div class="p2emp-detail-t"><b>主要就业单位</b><span>岗位记录</span></div><div id="empUnits" class="p2emp-units"></div></div>' +
          '</aside>' +
        '</div>' +
        '<div class="p2emp-graph-wrap">' +
          '<div class="p2emp-graph-axis"><span>就业地区</span><span>就业岗位</span><span>就业单位</span></div>' +
          '<div class="p2emp-graph" id="empGraph" aria-label="地区、岗位与单位关联图谱"></div>' +
        '</div>' +
      '</section>' +
      '<div class="p2pub">' +
        '<span>公开服务</span>' +
        '<a href="#/gateway">校地协同：教育实习双选' + FL.icon('arrow') + '</a>' +
      '</div>' +
    '</main>' +

    '<footer class="p2foot">' +
      '<span>© 2026 内蒙古师范大学 · 未来学习中心</span>' +
      '<span>内蒙古自治区呼和浩特市昭乌达路 81 号</span>' +
    '</footer>' +
  '</div>';
};

function portalLogin() {
  FL.modal({
    eyebrow: '统一身份认证 · 单点登录',
    title: '登录未来学习中心',
    body: '<div class="sso">' +
        '<label class="field"><span>学号 / 工号</span>' +
          '<input class="input" id="ssoId" value="2023110301" autocomplete="username"></label>' +
        '<label class="field"><span>密码</span>' +
          '<input class="input" id="ssoPw" type="password" value="123456" autocomplete="current-password"></label>' +
      '</div>',
    foot: '<button class="btn" data-close>取消</button><button class="btn primary" id="ssoGo">登 录</button>'
  });
  var go = document.getElementById('ssoGo');
  go && go.addEventListener('click', function () {
    FL._modalClose();
    FL.toast('认证通过，正在进入工作台');
    setTimeout(function () { location.hash = '#/student/home'; }, 420);
  });
}

/* 门户底部：师范实习双选就业地图 */
FL.bindEmploymentMap = function (root) {
  var mapEl = document.getElementById('empMap');
  var graphEl = document.getElementById('empGraph');
  if (!mapEl || !graphEl || !window.EMPLOYMENT_DATA || !window.INNER_MONGOLIA_GEOJSON || !window.echarts) return;
  var data = window.EMPLOYMENT_DATA;
  var state = { metric: 'signed', city: '呼和浩特市' };
  var labels = { signed: '实习人数', plan: '招聘计划', applications: '申报人数' };
  var chart;
  var graphChart;

  function fmt(n) { return Number(n || 0).toLocaleString('zh-CN'); }
  function metric(row) { return Number(row[state.metric] || 0); }
  function visible() {
    return data.regions.filter(function (row) { return row.province === '内蒙古自治区'; });
  }
  function selected() {
    var list = visible();
    return list.filter(function (row) { return row.city === state.city; })[0] || list[0] || data.regions[0];
  }
  function animateNumbers(scope) {
    scope.querySelectorAll('[data-count]').forEach(function (el) {
      var target = Number(el.getAttribute('data-count') || 0);
      var from = Number(el.getAttribute('data-current') || 0);
      var started = 0;
      function tick(now) {
        if (!started) started = now;
        var p = Math.min(1, (now - started) / 850);
        var eased = 1 - Math.pow(1 - p, 4);
        el.textContent = fmt(Math.round(from + (target - from) * eased));
        if (p < 1) el._empFrame = requestAnimationFrame(tick);
        else {
          el.setAttribute('data-current', String(target));
          el.textContent = fmt(target);
        }
      }
      if (el._empFrame) cancelAnimationFrame(el._empFrame);
      el._empFrame = requestAnimationFrame(tick);
    });
  }
  function kpis() {
    var rows = visible();
    var total = rows.reduce(function (sum, row) {
      sum.jobs += row.jobCount;
      sum.jobOpenings += row.jobOpenings;
      sum.applications += row.applications;
      sum.signed += row.signed;
      sum.units += row.unitCount;
      return sum;
    }, { jobs: 0, jobOpenings: 0, applications: 0, signed: 0, units: 0 });
    var items = [
      ['双选岗位', total.jobs, '教育实习双选记录'],
      ['岗位招聘量', total.jobOpenings, '岗位原始招聘需求'],
      ['申报人数', total.applications, '地区签约汇总'],
      ['实习人数', total.signed, '地区签约汇总'],
      ['合作单位', total.units, '岗位记录单位去重'],
      ['覆盖盟市', rows.length, '内蒙古自治区']
    ];
    var box = document.getElementById('empKpis');
    box.innerHTML = items.map(function (item) {
      return '<div class="p2emp-kpi"><span>' + item[0] + '</span><b data-count="' + item[1] + '" data-current="0">0</b><em>' + item[2] + '</em></div>';
    }).join('');
    animateNumbers(box);
  }
  function renderList() {
    var rows = visible().slice().sort(function (a, b) { return metric(b) - metric(a); });
    var max = Math.max.apply(null, rows.map(metric).concat([1]));
    var box = document.getElementById('empRegionList');
    document.getElementById('empRegionCount').textContent = rows.length + ' 个地区';
    box.innerHTML = rows.map(function (row, i) {
      return '<button class="p2emp-region' + (row.city === selected().city ? ' on' : '') + '" data-emp-city="' + row.city + '">' +
        '<i>' + (i + 1) + '</i><b>' + row.city + '</b><s data-count="' + metric(row) + '" data-current="0">0</s>' +
        '<span><em style="width:' + Math.max(5, Math.round(metric(row) / max * 100)) + '%"></em></span></button>';
    }).join('');
    animateNumbers(box);
  }
  function renderDetail() {
    var row = selected();
    document.getElementById('empDetailProvince').textContent = row.province;
    document.getElementById('empDetailCity').textContent = row.city;
    document.getElementById('empDetailScope').textContent = row.province === '内蒙古自治区' ? '自治区内' : '自治区外';
    var box = document.getElementById('empDetailNums');
    box.innerHTML = [
      ['实习人数', row.signed], ['招聘计划', row.plan], ['申报人数', row.applications],
      ['双选岗位', row.jobCount], ['岗位招聘量', row.jobOpenings], ['合作单位', row.unitCount]
    ].map(function (item) {
      return '<div><span>' + item[0] + '</span><b data-count="' + item[1] + '" data-current="0">0</b></div>';
    }).join('');
    animateNumbers(box);
    var jmax = Math.max.apply(null, row.topJobs.map(function (j) { return j.value; }).concat([1]));
    document.getElementById('empJobBars').innerHTML = row.topJobs.slice(0, 8).map(function (j) {
      return '<div class="p2emp-job"><b title="' + j.name + '">' + j.name + '</b><span><i style="width:' + Math.max(8, Math.round(j.value / jmax * 100)) + '%"></i></span><s>' + j.value + '</s></div>';
    }).join('');
    document.getElementById('empUnits').innerHTML = row.topUnits.slice(0, 7).map(function (u) {
      return '<div class="p2emp-unit"><b title="' + u.name + '">' + u.name + '</b><s>' + u.value + '</s></div>';
    }).join('');
  }
  function renderGraph() {
    if (!graphChart) return;
    var row = selected();
    var rows = visible();
    var jobs = {};
    var units = {};
    rows.forEach(function (item) {
      item.topJobs.slice(0, 8).forEach(function (job) {
        jobs[job.name] = jobs[job.name] || { name: job.name, value: 0, regions: [] };
        jobs[job.name].value += job.value;
        jobs[job.name].regions.push(item.city);
      });
      item.topUnits.slice(0, 8).forEach(function (unit) {
        units[unit.name] = units[unit.name] || { name: unit.name, value: 0, regions: [] };
        units[unit.name].value += unit.value;
        units[unit.name].regions.push(item.city);
      });
    });
    var jobList = Object.keys(jobs).map(function (key) { return jobs[key]; })
      .sort(function (a, b) { return b.value - a.value; }).slice(0, 18);
    var unitList = Object.keys(units).map(function (key) { return units[key]; })
      .sort(function (a, b) { return b.value - a.value; }).slice(0, 18);
    var regionY = function (i, n) { return 44 + i * (850 / Math.max(1, n - 1)); };
    var sideY = function (i, n) { return 30 + i * (880 / Math.max(1, n - 1)); };
    var nodes = rows.map(function (item, i) {
      return {
        id: 'region-' + item.city,
        name: item.city,
        x: 90,
        y: regionY(i, rows.length),
        symbol: 'roundRect',
        symbolSize: [118, 34],
        category: 0,
        itemStyle: { color: item.city === row.city ? '#284f91' : '#4f88df', borderColor: '#fff', borderWidth: 1.5 },
        label: { show: true, color: '#fff', fontSize: 10.5, fontWeight: 600 }
      };
    });
    var links = [];
    jobList.forEach(function (job, i) {
      var id = 'job-' + i;
      nodes.push({
        id: id,
        name: job.name,
        x: 480,
        y: sideY(i, jobList.length),
        symbol: 'roundRect',
        symbolSize: [132, 32],
        category: 1,
        itemStyle: { color: job.regions.indexOf(row.city) > -1 ? '#3e87e8' : '#dbeafb', borderColor: '#8ab5ee', borderWidth: 1 },
        label: { show: true, color: job.regions.indexOf(row.city) > -1 ? '#fff' : '#31557d', fontSize: 10 }
      });
      job.regions.forEach(function (city) {
        links.push({
          source: 'region-' + city,
          target: id,
          lineStyle: { color: city === row.city ? '#5f9dea' : '#afc8e7', width: city === row.city ? 1.5 : 0.7, opacity: city === row.city ? 0.65 : 0.22 }
        });
      });
    });
    unitList.forEach(function (unit, i) {
      var id = 'unit-' + i;
      nodes.push({
        id: id,
        name: unit.name,
        x: 890,
        y: sideY(i, unitList.length),
        symbol: 'roundRect',
        symbolSize: [174, 32],
        category: 2,
        itemStyle: { color: unit.regions.indexOf(row.city) > -1 ? '#eef5ff' : '#f7fafc', borderColor: unit.regions.indexOf(row.city) > -1 ? '#4e86d2' : '#cad8e7', borderWidth: 1 },
        label: { show: true, color: unit.regions.indexOf(row.city) > -1 ? '#244b75' : '#627b94', fontSize: 9.5 }
      });
      unit.regions.forEach(function (city) {
        links.push({
          source: 'region-' + city,
          target: id,
          lineStyle: { color: city === row.city ? '#77a7dc' : '#c8d8e8', width: city === row.city ? 1.3 : 0.65, opacity: city === row.city ? 0.58 : 0.2 }
        });
      });
    });
    graphChart.setOption({
      animationDuration: 650,
      tooltip: {
        formatter: function (p) {
          if (p.dataType === 'edge') return '';
          var cat = p.data.category === 0 ? '就业地区' : p.data.category === 1 ? '就业岗位' : '就业单位';
          return p.data.name + '<br>' + cat;
        }
      },
      legend: {
        top: 8,
        left: 'center',
        data: ['核心地区', '就业岗位', '就业单位'],
        textStyle: { color: '#5b7089', fontSize: 10 }
      },
      series: [{
        type: 'graph',
        layout: 'none',
        coordinateSystem: undefined,
        categories: [
          { name: '核心地区', itemStyle: { color: '#1b3f7a' } },
          { name: '就业岗位', itemStyle: { color: '#16939d' } },
          { name: '就业单位', itemStyle: { color: '#5c83bd' } }
        ],
        data: nodes,
        links: links,
        roam: false,
        label: { show: true },
        lineStyle: { color: '#a9c5e2' },
        emphasis: { focus: 'adjacency', lineStyle: { width: 2, opacity: 0.8 } }
      }]
    }, true);
  }
  function renderMap() {
    if (!chart) return;
    var rows = visible();
    var pData = rows.map(function (row) { return { name: row.city, value: metric(row) }; });
    var max = Math.max.apply(null, rows.map(metric).concat([1]));
    var sel = selected();
    var points = rows.filter(function (row) { return row.coord; }).map(function (row) {
      return {
        name: row.city,
        value: row.coord.concat([metric(row)]),
        row: row,
        itemStyle: {
          color: '#2568b0',
          borderColor: row.city === sel.city ? '#fff' : 'rgba(255,255,255,.72)',
          borderWidth: row.city === sel.city ? 3 : 1.5
        }
      };
    });
    chart.setOption({
      animationDuration: 550,
      tooltip: {
        trigger: 'item',
        formatter: function (p) {
          if (p.seriesType === 'lines') return '';
          if (p.seriesType === 'effectScatter') return '<b>' + p.data.row.city + '</b><br>' + labels[state.metric] + '：' + fmt(metric(p.data.row));
          if (p.seriesType === 'map' && p.value != null && !isNaN(p.value)) return '<b>' + p.name + '</b><br>' + labels[state.metric] + '：' + fmt(p.value);
          return p.name || '';
        }
      },
      geo: {
        map: 'inner-mongolia',
        roam: true,
        zoom: 1.04,
        layoutCenter: ['50%', '50%'],
        layoutSize: '96%',
        label: { show: false },
        itemStyle: { areaColor: '#edf3f8', borderColor: '#fff', borderWidth: 1 },
        emphasis: { label: { show: true, color: '#123f72', fontSize: 10 }, itemStyle: { areaColor: '#dceaf6' } }
      },
      visualMap: {
        show: false,
        min: 0,
        max: max,
        inRange: {
          color: state.metric === 'plan'
            ? ['#d9eee9', '#79c5be', '#0b726f']
            : state.metric === 'applications'
              ? ['#f4e6cf', '#dab472', '#9b671e']
              : ['#d9eaf7', '#79a8d4', '#174c85']
        }
      },
      series: [
        { type: 'map', map: 'inner-mongolia', geoIndex: 0, data: pData },
        {
          type: 'effectScatter', coordinateSystem: 'geo', zlevel: 3,
          rippleEffect: { scale: 2.2, brushType: 'stroke' },
          symbolSize: function (value) { return Math.max(8, Math.min(30, 7 + Math.sqrt(Number(value[2] || 0)) * 0.65)); },
          label: { show: true, position: 'right', formatter: '{b}', color: '#36526c', fontSize: 9 },
          data: points
        }
      ]
    }, true);
  }
  function mapSummary() {
    var total = visible().reduce(function (sum, row) { return sum + metric(row); }, 0);
    var el = document.getElementById('empMapTotal');
    document.getElementById('empMetricLabel').textContent = labels[state.metric];
    el.setAttribute('data-count', String(total));
    if (!el.hasAttribute('data-current')) el.setAttribute('data-current', '0');
    animateNumbers(el.parentElement.parentElement);
  }
  function renderAll() {
    mapSummary();
    renderList();
    renderDetail();
    renderGraph();
    renderMap();
  }
  function selectCity(city) {
    var row = data.regions.filter(function (item) { return item.city === city; })[0];
    if (!row || row.province !== '内蒙古自治区') return;
    state.city = city;
    renderAll();
  }

  if (FL._empChart) {
    try { FL._empChart.dispose(); } catch (e) {}
  }
  echarts.registerMap('inner-mongolia', window.INNER_MONGOLIA_GEOJSON);
  chart = echarts.init(mapEl, null, { renderer: 'canvas' });
  FL._empChart = chart;
  chart.on('click', function (p) {
    if (p.seriesType === 'effectScatter' && p.data && p.data.row) selectCity(p.data.row.city);
    if (p.seriesType === 'map' && p.name) {
      var row = visible().filter(function (item) { return item.province === p.name; })[0];
      if (row) selectCity(row.city);
    }
  });
  document.getElementById('empMetric').addEventListener('click', function (e) {
    var b = e.target.closest('[data-emp-metric]'); if (!b) return;
    state.metric = b.getAttribute('data-emp-metric');
    this.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); });
    renderAll();
  });
  document.getElementById('empRegionList').addEventListener('click', function (e) {
    var b = e.target.closest('[data-emp-city]'); if (b) selectCity(b.getAttribute('data-emp-city'));
  });
  document.getElementById('empReset').addEventListener('click', function () {
    state = { metric: 'signed', city: '呼和浩特市' };
    document.querySelectorAll('#empMetric button').forEach(function (b, i) { b.classList.toggle('on', i === 0); });
    renderAll();
  });
  if (FL._empGraphChart) {
    try { FL._empGraphChart.dispose(); } catch (e) {}
  }
  graphChart = echarts.init(graphEl, null, { renderer: 'canvas' });
  FL._empGraphChart = graphChart;
  window.addEventListener('resize', function () {
    if (chart) chart.resize();
    if (graphChart) graphChart.resize();
  });
  kpis();
  renderAll();
};

FL.mount.portal = function (root) {
  var lg = document.getElementById('pLogin');
  lg && lg.addEventListener('click', portalLogin);
  var so = document.getElementById('p2Search');
  so && so.addEventListener('click', FL.openSearch);

  var rail = document.getElementById('courseRail');
  root.querySelectorAll('[data-rail]').forEach(function (b) {
    b.addEventListener('click', function () {
      var dir = +b.getAttribute('data-rail');
      rail && rail.scrollBy({ left: dir * 720, behavior: 'smooth' });
    });
  });

  var tabs = document.getElementById('aiTabs');
  tabs && tabs.addEventListener('click', function (e) {
    var b = e.target.closest('[data-ai-tab]');
    if (!b) return;
    tabs.querySelectorAll('[data-ai-tab]').forEach(function (x) { x.classList.toggle('on', x === b); });
    root.querySelectorAll('[data-aipanel]').forEach(function (p) {
      p.hidden = p.getAttribute('data-aipanel') !== b.getAttribute('data-ai-tab');
    });
  });
  FL.bindEmploymentMap(root);
};

/* ============================================================ 考证中心 */
/* ============================================================ 学生工作台 */
FL.views['student/home'] = function () {
  var e = FL.exam('secondary');
  var p = FL.pct(e.mastered, e.total);
  var tasks = FL.data.tasks.filter(function (t) { return !t.done; }).slice(0, 4);
  var weak = FL.data.points.filter(function (x) { return x.status === 'bad'; }).slice(0, 4);
  var records = e.records.slice().reverse();

  return '<div class="page-head">' +
      '<div><div class="eyebrow">学生 · 个人工作台</div><h1>苏日娜，今天要推进的事</h1></div>' +
      '<div class="head-actions">' +
        '<a class="btn" href="#/student/tasks">' + FL.icon('check') + '学习任务</a>' +
        '<a class="btn primary" href="#/student/exam">' + FL.icon('target') + '进入考证中心</a>' +
      '</div>' +
    '</div>' +

    '<div class="kpi-row" style="margin-bottom:16px">' +
      '<div class="kpi"><div class="k-label">距 ' + e.short + '</div><div class="k-value">' + e.days + '<small>天</small></div>' +
        '<div class="k-foot">' + e.dateLabel + '</div></div>' +
      '<div class="kpi"><div class="k-label">已掌握考点</div><div class="k-value">' + e.mastered + '<small>/ ' + e.total + '</small></div>' +
        '<div class="k-foot">掌握度 ' + p + '% · 薄弱 ' + e.weak + ' 个</div></div>' +
      '<div class="kpi"><div class="k-label">今日待办</div><div class="k-value">' + tasks.length + '<small>项</small></div>' +
        '<div class="k-foot">最近一项今天 21:00 前</div></div>' +
      '<div class="kpi"><div class="k-label">错题待重练</div><div class="k-value">' + FL.data.wrongbook.length + '<small>题</small></div>' +
        '<div class="k-foot">按遗忘曲线排期</div></div>' +
    '</div>' +

    '<div class="grid g-main" style="margin-bottom:16px;align-items:start">' +
      '<div class="panel"><div class="panel-head"><h3>我的目标考试</h3><span class="tag line">' + e.org + '</span></div>' +
        '<div class="panel-body">' +
          '<div class="wb-head"><div><b>' + e.name + '</b><span>' + e.dateLabel + ' · 通过线 ' + e.passLine + ' 分</span></div>' +
            '<span class="wb-pct">' + p + '%</span></div>' +
          '<div style="margin-top:16px">' + FL.barChart(e.modules.map(function (m) {
            var r = FL.pct(m.mastered, m.total);
            return { name: m.name, sub: m.mastered + ' / ' + m.total, val: r, tone: r >= 60 ? 'ok' : 'warn' };
          }), { height: e.modules.length * 42 + 6 }) + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="panel"><div class="panel-head"><h3>今日待办</h3><a class="btn ghost sm" href="#/student/tasks">全部</a></div>' +
        '<div class="list">' +
          tasks.map(function (t) {
            return '<a class="list-item" href="#/student/tasks">' +
              '<span class="tag ' + t.tagCls + '">' + t.tag + '</span>' +
              '<div class="li-main"><div class="li-title">' + t.title + '</div>' +
                '<div class="li-sub">' + t.sub + ' · ' + t.due + '</div></div></a>';
          }).join('') +
        '</div>' +
      '</div>' +
    '</div>' +

    '<div class="grid g-side" style="margin-bottom:16px">' +
      '<div class="panel"><div class="panel-head"><h3>最近模考</h3><a class="btn ghost sm" href="#/student/mock">模拟考试</a></div>' +
        '<div class="list">' +
          records.map(function (r) {
            return '<a class="list-item" href="#/student/mock">' +
              '<div class="li-main"><div class="li-title">' + r.name + '</div>' +
                '<div class="li-sub">' + r.date + ' · ' + r.total + ' 分制</div></div>' +
              '<span class="li-val" style="font-size:14px;color:var(--ink)">' + r.score + '</span>' +
              '<span class="tag ' + (r.pass ? 'ok' : 'bad') + ' sm">' + (r.pass ? '通过' : '未过') + '</span></a>';
          }).join('') +
        '</div>' +
      '</div>' +
      '<div class="panel"><div class="panel-head"><h3>薄弱考点</h3><a class="btn ghost sm" href="#/student/exam">去练习</a></div>' +
        '<div class="list">' +
          weak.map(function (x) {
            return '<a class="list-item" href="#/student/exam">' +
              '<span class="tag bad">' + x.imp + '频</span>' +
              '<div class="li-main"><div class="li-title">' + x.name + '</div>' +
                '<div class="li-sub">' + x.module + ' · 正确率 ' + Math.round(x.acc * 100) + '%</div></div></a>';
          }).join('') +
        '</div>' +
      '</div>' +
    '</div>' +

    FL.aiStrip('student');
};

FL.views['student/exam'] = function () {
  var e = FL.exam();
  var filter = FL.state.pointFilter || 'all';
  var list = FL.data.points.filter(function (p) {
    return filter === 'all' ? true : p.status === filter;
  });
  var heat = [];
  var seq = ['ok','ok','warn','bad','ok','none','warn','ok','bad','ok','warn','ok','ok','bad','warn','none','ok','bad',
             'warn','ok','ok','bad','warn','ok','none','ok','warn','bad','ok','ok','warn','ok','bad','warn','none','ok'];
  for (var i = 0; i < 90; i++) heat.push(seq[i % seq.length]);

  return '<div class="page-head">' +
      '<div><div class="eyebrow">考证中心</div><h1>四类教师资格考试</h1></div>' +
      '<div class="head-actions">' +
        '<select class="select" id="examSwitch" aria-label="切换考试类别">' +
          FL.data.exams.map(function (x) {
            return '<option value="' + x.id + '"' + (x.id === FL.state.examId ? ' selected' : '') + '>' + x.name + (x.target ? '（目标）' : '') + '</option>';
          }).join('') +
        '</select>' +
        '<a class="btn" href="#/student/graph">' + FL.icon('grid') + '证书图谱</a>' +
        '<button class="btn primary" id="startMock">' + FL.icon('clock') + '开始模考</button>' +
      '</div>' +
    '</div>' +

    '<div class="subtabs">' +
      '<a class="on" href="#/student/exam">考试总览</a>' +
      '<a href="#/student/exam" data-goto="practicePanel">题库练习</a>' +
      '<a href="#/student/graph">图谱学习</a>' +
      '<a href="#/student/mock">模拟考试</a>' +
      '<a href="#/student/wrong">复习推荐</a>' +
      '<a href="#/student/skills">教学技能</a>' +
    '</div>' +

    '<div class="exam-hero panel" style="margin-bottom:16px">' +
      '<div>' +
        '<div class="eh-label">我的目标考试</div>' +
        '<h2>' + e.name + '</h2>' +
        '<p>' + e.dateLabel + ' · 主管机构：' + e.org + '</p>' +
        '<div class="eh-stats">' +
          '<div><b class="num">' + e.days + '</b><span>距考试天数</span></div>' +
          '<div><b class="num">' + e.mastered + '</b><span>已掌握考点</span></div>' +
          '<div><b class="num">' + e.weak + '</b><span>薄弱考点</span></div>' +
          '<div><b class="num">' + e.total + '</b><span>考点总数</span></div>' +
        '</div>' +
      '</div>' +
      '<div style="justify-self:end;display:flex;flex-direction:column;gap:10px;min-width:180px">' +
        '<button class="btn primary" id="startMock2">' + FL.icon('target') + '开始全真模考</button>' +
        '<button class="btn" id="makePlan" style="background:transparent;color:#fff;border-color:rgba(255,255,255,.4)">生成 8 周复习计划</button>' +
      '</div>' +
    '</div>' +

    '<div class="grid g-main" style="margin-bottom:16px">' +
      '<div class="panel">' +
        '<div class="panel-head"><h3>考点图谱<span class="sub">每个方格是一个考点，点击查看依据</span></h3>' +
          '<div class="seg" id="heatSeg">' +
            '<button class="on" data-h="clinical">综合素质</button><button data-h="basic">教育知识</button><button data-h="prev">学科教学</button>' +
          '</div></div>' +
        '<div class="panel-body">' +
          '<div class="heat" id="heat">' + heat.map(function (s, i) {
            var p = FL.data.points[i % FL.data.points.length];
            return '<button data-s="' + s + '" data-point="' + p.id + '" title="' + FL.esc(p.name) + '" aria-label="' + FL.esc(p.name) + '"></button>';
          }).join('') + '</div>' +
          '<div class="cov-legend">' +
            '<span><em style="background:#7fb7a1"></em>达标</span><span><em style="background:#e8c27a"></em>待巩固</span>' +
            '<span><em style="background:#d99a8b"></em>薄弱</span><span><em style="background:#e6ecf3"></em>未测</span>' +
            '<span style="margin-left:auto;color:var(--faint)">共 ' + e.total + ' 个考点</span>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="panel">' +
        '<div class="panel-head"><h3>能力画像</h3></div>' +
        '<div class="panel-body">' +
          '<div style="display:flex;gap:18px;align-items:center;margin-bottom:18px">' +
            FL.ring(FL.pct(e.mastered, e.total), { size: 96, caption: '掌握度' }) +
          '</div>' +
          '<div style="margin-top:16px">' + FL.barChart(e.modules.map(function (m) {
            var p = FL.pct(m.mastered, m.total);
            return { name: m.name, sub: m.mastered + ' / ' + m.total, val: p, tone: p < 50 ? 'bad' : p < 75 ? 'warn' : 'ok' };
          }), { height: e.modules.length * 42 + 6 }) + '</div>' +
        '</div>' +
      '</div>' +
    '</div>' +

    '<div class="grid g-main">' +
      '<div class="panel">' +
        '<div class="panel-head"><h3>待补考点清单<span class="sub">' + list.length + ' 项</span></h3>' +
          '<div class="seg" id="pointSeg">' +
            '<button class="' + (filter === 'all' ? 'on' : '') + '" data-p="all">全部</button>' +
            '<button class="' + (filter === 'bad' ? 'on' : '') + '" data-p="bad">薄弱</button>' +
            '<button class="' + (filter === 'warn' ? 'on' : '') + '" data-p="warn">待巩固</button>' +
            '<button class="' + (filter === 'none' ? 'on' : '') + '" data-p="none">未测</button>' +
          '</div></div>' +
        '<div class="list">' +
          (list.length ? list.map(function (p) {
            var label = { bad: '薄弱', warn: '待巩固', none: '未测', ok: '达标' }[p.status];
            return '<button class="list-item" data-point="' + p.id + '">' +
              '<div class="li-main"><div class="li-title">' + FL.esc(p.name) + '</div>' +
                '<div class="li-sub">' + FL.esc(p.module) + ' · ' + (p.n ? '已练 ' + p.n + ' 题 · 正确率 ' + Math.round(p.acc * 100) + '%' : '暂无作答数据') + '</div></div>' +
              '<span class="status-pill" data-s="' + p.status + '">' + label + '</span>' +
              '<span class="li-val">' + (p.status === 'none' ? '自测 →' : '练习 →') + '</span></button>';
          }).join('') : '<div class="empty"><b>该状态下暂无考点</b><p>切换到「全部」查看完整清单。</p></div>') +
        '</div>' +
      '</div>' +
      '<div class="stack">' +
        '<div class="panel"><div class="panel-head"><h3>成绩追踪</h3><span class="tag line">模考记录</span></div>' +
          '<div class="panel-body tight"><table class="tbl"><thead><tr><th>时间</th><th>成绩</th><th>结果</th></tr></thead><tbody>' +
            e.records.map(function (r) {
              return '<tr><td class="num">' + r.date + '</td><td class="num">' + r.score + ' / ' + r.total + '</td>' +
                '<td><span class="tag ' + (r.pass ? 'ok' : 'none') + '">' + (r.pass ? '过线' : '未过线') + '</span></td></tr>';
            }).join('') +
          '</tbody></table></div></div>' +
        '<div class="panel"><div class="panel-head"><h3>错题本</h3><span class="tag bad">待重练 ' +
          FL.data.wrongbook.filter(function (w) { return w.status !== 'ok'; }).length + '</span></div>' +
          '<div class="panel-body">' +
            '<button class="btn" style="width:100%;margin-top:14px" id="wrongBook">进入错题本</button></div></div>' +
      '</div>' +
    '</div>' +
    '<div class="panel" id="practicePanel" style="margin-bottom:16px">' +
      '<div class="panel-head"><h3>题库练习</h3><span class="tag line">按考点抽题</span></div>' +
      '<div class="panel-body">' +
        '<div class="grid g-4">' +
          FL.data.bankTypes.map(function (t) {
            return '<div class="practice-type" data-ptype="' + FL.esc(t.type) + '">' +
              '<b>' + t.type.split(' ')[0] + '</b>' +
              '<span>' + t.type.split(' ').slice(1).join(' ') + '</span>' +
              '<em class="mono">' + t.n.toLocaleString() + ' 题</em></div>';
          }).join('') +
        '</div>' +
        '<div class="row" style="justify-content:space-between;margin-top:16px;flex-wrap:wrap;gap:10px">' +
          '<span style="font-size:12px;color:var(--muted)">按当前薄弱考点抽取 20 题 · 答错自动进入错题本</span>' +
          '<button class="btn primary" id="practiceGo">' + FL.icon('play') + '开始练习</button>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '<div style="margin-top:16px">' + FL.aiStrip('student') + '</div>';

};

FL.mount['student/exam'] = function (root) {
  bindPoints(root);
  var sw = document.getElementById('examSwitch');
  sw && sw.addEventListener('change', function () {
    FL.state.examId = sw.value;
    FL.state.graph = { exam: sw.value, mod: null, ch: null };
    var x = FL.exam();
    if (!x.target) {
      FL.toast('已切换查看「' + x.name + '」，该考试尚未设为我的目标');
    }
    FL.render();
  });
  ['startMock', 'startMock2'].forEach(function (id) {
    var b = document.getElementById(id);
    b && b.addEventListener('click', function () {
      FL.state.mock = null;
      location.hash = '#/student/mock';
    });
  });

  root.querySelectorAll('[data-goto]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var el = document.getElementById(a.getAttribute('data-goto'));
      el && el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
  var pg = document.getElementById('practiceGo');
  pg && pg.addEventListener('click', function () {
    FL.state.mock = null;
    location.hash = '#/student/mock';
  });
  var mp = document.getElementById('makePlan');
  mp && mp.addEventListener('click', function () {
    location.hash = '#/student/wrong';
  });
  var wb = document.getElementById('wrongBook');
  wb && wb.addEventListener('click', function () { location.hash = '#/student/wrong'; });

  var seg = document.getElementById('heatSeg');
  seg && seg.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    seg.querySelectorAll('button').forEach(function (x) { x.classList.remove('on'); });
    b.classList.add('on');
    FL.toast('已切换到「' + b.textContent + '」模块（演示数据同源）');
  });
  var ps = document.getElementById('pointSeg');
  ps && ps.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    FL.state.pointFilter = b.getAttribute('data-p');
    FL.render();
  });
};

/* ============================================================ 证书图谱 */
FL.views['student/graph'] = function () {
  var PREFIX = {};
  var prefix = function (n) { return PREFIX[n] || n; };
  var gs = FL.state.graph || (FL.state.graph = { exam: FL.state.examId || 'secondary' });
  var exams = FL.data.exams;
  var e = FL.exam(gs.exam) || exams[0];
  var norm = function (p) { return p.module.split(' · ')[0]; };
  var ids = function (x) {
    return (x.modules || []).map(function (m) { return prefix(m.name); });
  };
  var modNames = ids(e);
  var isOn = function (p) { return modNames.indexOf(norm(p)) > -1; };
  var counts = {};
  exams.forEach(function (x) {
    var ns = ids(x);
    counts[x.id] = FL.data.points.filter(function (p) { return ns.indexOf(norm(p)) > -1; }).length;
  });
  var activeCount = FL.data.points.filter(isOn).length;

  var W = 660, H = 480, cx = W / 2, cy = H / 2;
  var certIdx = exams.map(function (x) { return x.id; }).indexOf(e.id);
  var certY = function (i, n) { return +(84 + i * ((H - 146) / Math.max(1, n - 1))).toFixed(1); };
  var courseY = function (i, n) { return +(74 + i * ((H - 130) / Math.max(1, n - 1))).toFixed(1); };
  var originY = certY(certIdx < 0 ? 0 : certIdx, exams.length);

  var nodes = FL.data.points.map(function (p, i) {
    var r = 18 + 33 * Math.sqrt(i);
    var a = i * 2.39996 - 2.4;
    return {
      p: p,
      x: +(cx + Math.cos(a) * r * 1.32).toFixed(1),
      y: +(cy + Math.sin(a) * r * 0.8).toFixed(1),
      on: isOn(p)
    };
  });

  var courseNames = [];
  FL.data.points.forEach(function (p) {
    (p.courses || []).forEach(function (c) { if (courseNames.indexOf(c) === -1) courseNames.push(c); });
  });
  var courseRows = courseNames.map(function (c) {
    var act = FL.data.points.filter(function (p) {
      return isOn(p) && (p.courses || []).indexOf(c) > -1;
    });
    return { name: c, n: act.length };
  }).sort(function (a, b) { return b.n - a.n; });
  courseRows = courseRows.slice(0, 6);
  courseRows.forEach(function (c, i) {
    c.y = courseY(i, courseRows.length);
  });

  var COL = { ok: '#5ad6b0', warn: '#e9c471', bad: '#ef8f83', none: '#8aa0b8' };
  var LABEL = { ok: '已掌握', warn: '待巩固', bad: '薄弱', none: '未测' };

  var links = '';
  nodes.forEach(function (n) {
    if (!n.on) return;
    links += '<path class="kg-link" data-p="' + n.p.id + '" d="M0 ' + originY + ' Q' + (n.x * 0.4).toFixed(0) + ' ' + n.y + ' ' + n.x + ' ' + n.y + '"/>';
    (n.p.courses || []).forEach(function (cn) {
      var row = courseRows.filter(function (r) { return r.name === cn; })[0];
      if (!row) return;
      var mx = W - (W - n.x) * 0.38;
      links += '<path class="kg-link kg-link-r" data-p="' + n.p.id + '" d="M' + n.x + ' ' + n.y +
        ' Q' + mx.toFixed(0) + ' ' + ((n.y + row.y) / 2).toFixed(0) + ' ' + W + ' ' + row.y + '"/>';
    });
  });

  var dots = nodes.map(function (n) {
    var r = n.on ? 3 + Math.min(4.2, (n.p.n || 20) / 16) : 2.2;
    var fill = n.on ? COL[n.p.status] : '#35608f';
    return '<g class="kg-node' + (n.on ? ' on' : '') + '" data-p="' + n.p.id + '" data-kp="1">' +
      (n.on ? '<circle cx="' + n.x + '" cy="' + n.y + '" r="' + (r * 2.7).toFixed(1) + '" fill="' + fill + '" opacity=".13"/>' : '') +
      '<circle cx="' + n.x + '" cy="' + n.y + '" r="' + r.toFixed(1) + '" fill="' + fill + '" opacity="' + (n.on ? 1 : 0.5) + '"/>' +
      (n.on ? '<circle cx="' + n.x + '" cy="' + n.y + '" r="' + (r + 1.8).toFixed(1) + '" fill="none" stroke="' + fill + '" stroke-opacity=".3" stroke-width=".8"/>' : '') +
      '</g>';
  }).join('');

  var labelled = nodes.filter(function (n) { return n.on && (n.p.n >= 40 || n.p.imp === '高'); }).slice(0, 7);
  var labels = labelled.map(function (n) {
    var t = n.p.name.length > 9 ? n.p.name.slice(0, 9) + '…' : n.p.name;
    return '<text class="kg-label" x="' + n.x + '" y="' + (n.y - 9) + '" text-anchor="middle">' + FL.esc(t) + '</text>';
  }).join('');

  var svg = '<svg class="kg-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="证书、考点与课程关系图谱">' +
      '<defs><radialGradient id="kgGlow" cx="50%" cy="50%" r="50%">' +
        '<stop offset="0" stop-color="#2f7fd0" stop-opacity=".22"/>' +
        '<stop offset="1" stop-color="#2f7fd0" stop-opacity="0"/>' +
      '</radialGradient></defs>' +
      '<ellipse cx="' + cx + '" cy="' + cy + '" rx="300" ry="198" fill="url(#kgGlow)"/>' +
      links + dots + labels +
      '<circle cx="2" cy="' + originY + '" r="3.2" fill="#8fd2ff" opacity=".9"/>' +
    '</svg>';

  var shield = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M12 3 5 6v6c0 4 3 7 7 9 4-2 7-5 7-9V6z"/></svg>';
  var certCards = exams.map(function (x, i) {
    var n = counts[x.id] || 0;
    return '<button class="kg-card' + (x.id === e.id ? ' on' : '') + '" data-ke="' + x.id + '"' +
        ' style="top:' + (certY(i, exams.length) / H * 100).toFixed(2) + '%">' +
        '<span class="kg-shield">' + shield + '</span>' +
        '<span class="kg-card-b">' + x.name + '</span>' +
        '<span class="kg-card-s">' + n + ' 个考点 · 掌握 ' + (x.modules ? Math.round(x.modules.reduce(function (a, m) { return a + m.mastered; }, 0) / Math.max(1, x.modules.reduce(function (a, m) { return a + m.total; }, 0)) * 100) : 0) + '%</span>' +
      '</button>';
  }).join('');

  var courseCards = courseRows.map(function (c) {
    return '<button class="kg-course" data-kc="' + FL.esc(c.name) + '" style="top:' + (c.y / H * 100).toFixed(2) + '%">' +
        '<span class="kg-course-n">' + FL.esc(c.name) + '</span>' +
        '<span class="kg-course-m">覆盖 ' + c.n + ' 个考点</span>' +
      '</button>';
  }).join('');

  var legend = ['ok', 'warn', 'bad', 'none'].map(function (k) {
    return '<span><i style="background:' + COL[k] + '"></i>' + LABEL[k] + '</span>';
  }).join('');

  return '<div class="page-head">' +
      '<div><div class="eyebrow">考证中心 · 图谱学习</div><h1>证书图谱</h1></div>' +
      '<div class="head-actions"><a class="btn" href="#/student/exam">返回考证中心</a>' +
        '<a class="btn primary" href="#/student/mock">' + FL.icon('play') + '按此范围模考</a></div>' +
    '</div>' +

    '<div class="subtabs">' +
      '<a href="#/student/exam">考试总览</a>' +
      '<a href="#/student/exam">题库练习</a>' +
      '<a class="on" href="#/student/graph">图谱学习</a>' +
      '<a href="#/student/mock">模拟考试</a>' +
      '<a href="#/student/wrong">复习推荐</a>' +
      '<a href="#/student/skills">教学技能</a>' +
    '</div>' +

    '<div class="kg">' +
      '<div class="kg-bar">' +
        '<div class="kg-bar-l"><b>证书 · 知识点 · 课程</b>' +
          '<span>' + e.name + ' · 已点亮 ' + activeCount + ' / ' + FL.data.points.length + ' 个考点</span></div>' +
        '<div class="kg-legend">' + legend + '</div>' +
      '</div>' +
      '<div class="kg-stage">' +
        '<div class="kg-col"><div class="kg-colhead">证书</div>' + certCards + '</div>' +
        '<div class="kg-canvas">' + svg + '</div>' +
        '<div class="kg-col"><div class="kg-colhead">课程' +
          '<button class="kg-more" data-kmore>全部 ' + courseNames.length + ' 门' + FL.icon('arrow') + '</button></div>' + courseCards + '</div>' +
      '</div>' +
    '</div>';
};

FL.mount['student/graph'] = function (root) {
  var gs = FL.state.graph || (FL.state.graph = { exam: FL.state.examId || 'secondary' });
  var svg = root.querySelector('.kg-svg');

  function openPoint(id) {
    var p = FL.data.points.filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    FL.modal({
      eyebrow: '考点—知识点—课程内容',
      title: p.name,
      body: '<dl class="kv">' +
          '<dt>证书图谱考点</dt><dd>' + FL.esc(p.name) + '</dd>' +
          '<dt>知识点</dt><dd>' + FL.esc(p.chapter) + '</dd>' +
          '<dt>课程内容</dt><dd>' + (p.courses || []).join(' / ') + '</dd>' +
          '<dt>掌握状态</dt><dd>' + ({ ok: '已掌握', warn: '待巩固', bad: '薄弱', none: '未测' }[p.status]) + '</dd>' +
        '</dl>' +
        '<div class="src"><b>依据</b>' + FL.esc(p.source) + '</div>',
      foot: '<button class="btn" data-close>关闭</button><a class="btn primary" href="#/student/exam">去练习</a>'
    });
  }

  root.querySelectorAll('[data-ke]').forEach(function (b) {
    b.addEventListener('click', function () {
      gs.exam = b.getAttribute('data-ke');
      FL.state.examId = gs.exam;
      FL.render();
    });
  });

  if (svg) {
    root.querySelectorAll('[data-kp]').forEach(function (g) {
      var id = g.getAttribute('data-p');
      g.addEventListener('mouseenter', function () {
        svg.classList.add('focus');
        root.querySelectorAll('[data-p="' + id + '"]').forEach(function (el) { el.classList.add('hot'); });
      });
      g.addEventListener('mouseleave', function () {
        svg.classList.remove('focus');
        root.querySelectorAll('.hot').forEach(function (el) { el.classList.remove('hot'); });
      });
      g.addEventListener('click', function () { openPoint(id); });
    });
  }

  function openCourse(name) {
    var pts = FL.data.points.filter(function (p) {
      return (p.courses || []).indexOf(name) > -1;
    });
    FL.modal({
      eyebrow: '课程 · 关联考点',
      title: name,
      body: '<div class="list">' + pts.map(function (p) {
        return '<div class="list-item"><div class="li-main"><div class="li-title">' + FL.esc(p.name) + '</div>' +
          '<div class="li-sub">' + FL.esc(p.chapter) + '</div></div>' +
          '<span class="status-pill" data-s="' + p.status + '">' +
          ({ ok: '已掌握', warn: '待巩固', bad: '薄弱', none: '未测' }[p.status]) + '</span></div>';
      }).join('') + '</div>',
      foot: '<button class="btn" data-close>关闭</button><a class="btn primary" href="#/student/knowledge">查看课程</a>'
    });
  }

  root.querySelectorAll('[data-kc]').forEach(function (b) {
    b.addEventListener('click', function () { openCourse(b.getAttribute('data-kc')); });
  });

  var kmore = root.querySelector('[data-kmore]');
  kmore && kmore.addEventListener('click', function () {
    var all = [];
    FL.data.points.forEach(function (p) {
      (p.courses || []).forEach(function (c) { if (all.indexOf(c) === -1) all.push(c); });
    });
    var list = all.map(function (name) {
      var n = FL.data.points.filter(function (p) {
        return (p.courses || []).indexOf(name) > -1;
      }).length;
      return { name: name, n: n };
    }).sort(function (a, b) { return b.n - a.n; }).map(function (c) {
      return '<button class="list-item" data-kc2="' + FL.esc(c.name) + '">' +
        '<div class="li-main"><div class="li-title">' + FL.esc(c.name) + '</div></div>' +
        '<span class="li-val">' + c.n + ' 个考点</span></button>';
    }).join('');
    FL.modal({
      eyebrow: '全部课程',
      title: '与本证书相关的课程',
      body: '<div class="list">' + list + '</div>',
      foot: '<button class="btn" data-close>关闭</button>'
    });
    document.querySelectorAll('[data-kc2]').forEach(function (b) {
      b.addEventListener('click', function () {
        FL._modalClose();
        openCourse(b.getAttribute('data-kc2'));
      });
    });
  });
};

/* ============================================================ 知识中心 */
FL.views['student/knowledge'] = function () {
  var college = FL.state.kCollege || '全部';
  var list = FL.data.courses.filter(function (c) {
    return college === '全部' || c.college === college;
  });
  var sel = list.filter(function (c) { return c.id === FL.state.coverageCourse; })[0] || list[0];
  return '<div class="page-head">' +
      '<div><div class="eyebrow">学习 · 课程与教材</div><h1>课程与教材</h1></div>' +
      '<div class="head-actions">' +
        '<select class="select" id="collegeSel" aria-label="按学院筛选">' +
          ['全部'].concat(FL.data.school.colleges).map(function (c) {
            return '<option' + (c === college ? ' selected' : '') + '>' + c + '</option>';
          }).join('') +
        '</select>' +
        '<button class="btn">' + FL.icon('search') + '跨库检索</button>' +
      '</div>' +
    '</div>' +

    '<div class="grid g-side">' +
      '<div class="panel">' +
        '<div class="panel-head"><h3>课程清单<span class="sub">' + list.length + ' 门</span></h3></div>' +
        '<div class="list">' +
          list.map(function (c) {
            return '<button class="list-item' + (sel && c.id === sel.id ? ' on' : '') + '" data-course="' + c.id + '">' +
              '<div class="li-main"><div class="li-title">' + c.name + '</div>' +
                '<div class="li-sub">' + c.college + ' · ' + c.teacher + ' · ' + c.type + '</div></div>' +
              '<span class="li-val">' + FL.pct(c.direct, c.points) + '%</span></button>';
          }).join('') +
        '</div>' +
      '</div>' +

      '<div class="stack">' +
        '<div class="panel" id="courseDetail">' + courseDetail(sel) + '</div>' +
        '<div class="panel"><div class="panel-head"><h3>教材与资源</h3><span class="tag line">21 套数字教材</span></div>' +
          '<div class="panel-body tight"><div class="list">' +
            '<div class="list-item"><span class="tag">数字教材</span><div class="li-main"><div class="li-title">《现代教育技术应用》数字教材</div><div class="li-sub">教育科学学院 · 2026-10-28 更新 · 已接入</div></div><span class="li-val">打开 →</span></div>' +
            '<div class="list-item"><span class="tag">数字教材</span><div class="li-main"><div class="li-title">《中国古代文学》数字教材</div><div class="li-sub">文学院 · 2026-11-08 更新 · 已接入</div></div><span class="li-val">打开 →</span></div>' +
            '<div class="list-item"><span class="tag warn">接入异常</span><div class="li-main"><div class="li-title">中华经典诵读资源库</div><div class="li-sub">文学院 · 地址失效，已通知负责人李文博</div></div><span class="li-val">查看 →</span></div>' +
          '</div></div>' +
        '</div>' +
      '</div>' +
    '</div>' +

    '<div class="panel" style="margin-top:16px">' +
      '<div class="panel-head"><h3>校本与民族文化教育资源</h3>' +
        '<span class="tag line">' + FL.data.culture.length + ' 项</span></div>' +
      '<div class="panel-body tight"><div class="list">' +
        FL.data.culture.map(function (c) {
          return '<div class="list-item"><span class="tag line">' + c.type + '</span>' +
            '<div class="li-main"><div class="li-title">' + FL.esc(c.name) + '</div>' +
              '<div class="li-sub">' + FL.esc(c.owner) + ' · ' + FL.esc(c.note) + '</div></div>' +
            '<span class="tag ' + (c.state === '已接入' ? 'ok' : 'warn') + '">' + c.state + '</span></div>';
        }).join('') +
      '</div></div>' +
    '</div>' +

    '<div class="panel" style="margin-top:16px">' +
      '<div class="panel-head"><h3>校本与区域特色资源包</h3>' +
        '<span class="tag line">' + FL.data.daliPacks.length + ' 个</span></div>' +
      '<div class="panel-body tight"><table class="tbl">' +
        '<thead><tr><th>资源包</th><th>类型</th><th>资源数</th><th>建设单位</th><th></th></tr></thead><tbody>' +
        FL.data.daliPacks.map(function (p) {
          return '<tr><td><b style="font-weight:600">' + FL.esc(p.name) + '</b></td>' +
            '<td><span class="tag sm line">' + p.type + '</span></td>' +
            '<td class="num">' + p.items + '</td><td style="color:var(--muted)">' + FL.esc(p.owner) + '</td>' +
            '<td><a class="btn sm ghost" href="' + p.href + '">打开</a></td></tr>';
        }).join('') +
      '</tbody></table></div>' +
    '</div>' +

    '<div class="panel" style="margin-top:16px">' +
      '<div class="panel-head"><h3>内蒙古区域教育专题与本地案例</h3>' +
        '<span class="tag line">' + FL.data.regional.length + ' 项</span></div>' +
      '<div class="panel-body tight"><table class="tbl">' +
        '<thead><tr><th>专题 / 教学情境</th><th>类别</th><th>本地情境</th><th>对应考纲考点</th><th>关联资源</th><th></th></tr></thead><tbody>' +
        FL.data.regional.map(function (r) {
          return '<tr><td><b style="font-weight:600">' + FL.esc(r.name) + '</b></td>' +
            '<td><span class="tag sm line">' + r.cat + '</span></td>' +
            '<td style="color:var(--muted)">' + FL.esc(r.local) + '</td>' +
            '<td>' + FL.esc(r.exam) + '</td><td style="color:var(--muted)">' + FL.esc(r.res) + '</td>' +
            '<td><button class="btn sm ghost" data-region="' + r.id + '">查看</button></td></tr>';
        }).join('') +
      '</tbody></table></div>' +
    '</div>';

  function courseDetail(c) {
    if (!c) return '<div class="empty"><b>没有符合条件的课程</b><p>切换学院筛选，或从上方检索。</p></div>';
    return '<div class="panel-head"><h3>' + c.name + '<span class="sub">' + c.college + ' · ' + c.teacher + '</span></h3>' +
        '<span class="tag ' + (c.state === '运行中' ? 'ok' : 'none') + '">' + c.state + '</span></div>' +
      '<div class="panel-body">' +
        '<div class="row" style="justify-content:space-between;align-items:center;margin-bottom:8px">' +
          '<span style="font-size:12.5px;color:var(--muted)">对「中学教师资格」的考点覆盖</span>' +
          '<span class="mono" style="font-size:12px">' + FL.pct(c.direct, c.points) + '% 直接覆盖</span></div>' +
        FL.covBar(c.direct, c.indirect, c.none) + FL.covLegend(c.direct, c.indirect, c.none) +
        '<div style="margin-top:18px;border-top:1px solid var(--line);padding-top:16px">' +
          '<div style="font-size:12px;color:var(--muted);margin-bottom:10px">章节与考点分布</div>' +
          ['第一章 教育与社会 · 12 个考点', '第二章 课程与教学 · 26 个考点', '第三章 学习心理 · 31 个考点', '第四章 德育原理 · 24 个考点'].map(function (t, i) {
            return '<div class="row" style="justify-content:space-between;padding:8px 0;border-bottom:1px dashed var(--line);font-size:12.5px">' +
              '<span>' + t + '</span><span class="tag ' + (i === 1 ? 'ok' : i === 2 ? 'bad' : 'line') + '">' + (i === 2 ? '缺 3 个' : '已建立映射') + '</span></div>';
          }).join('') +
        '</div>' +
        '<div class="row" style="margin-top:18px;gap:8px">' +
          '<button class="btn primary" id="continueLearn">继续学习</button>' +
          '<button class="btn" id="viewMap">查看考点图谱</button>' +
        '</div>' +
      '</div>';
  }
};

FL.mount['student/knowledge'] = function (root) {
  var sel = document.getElementById('collegeSel');
  sel && sel.addEventListener('change', function () {
    FL.state.kCollege = sel.value;
    FL.render();
  });
  root.querySelectorAll('[data-course]').forEach(function (b) {
    b.addEventListener('click', function () {
      var c = FL.course(b.getAttribute('data-course'));
      FL.state.coverageCourse = c.id;
      root.querySelectorAll('[data-course]').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
      var d = document.getElementById('courseDetail');
      d.innerHTML = '<div class="panel-head"><h3>' + c.name + '<span class="sub">' + c.college + ' · ' + c.teacher + '</span></h3>' +
        '<span class="tag ok">' + c.state + '</span></div>' +
        '<div class="panel-body"><div class="row" style="justify-content:space-between;margin-bottom:8px">' +
        '<span style="font-size:12.5px;color:var(--muted)">对「中学教师资格」的考点覆盖</span>' +
        '<span class="mono" style="font-size:12px">' + FL.pct(c.direct, c.points) + '% 直接覆盖</span></div>' +
        FL.covBar(c.direct, c.indirect, c.none) + FL.covLegend(c.direct, c.indirect, c.none) +
        '<div class="row" style="margin-top:18px;gap:8px;border-top:1px solid var(--line);padding-top:16px"><button class="btn primary" id="continueLearn">继续学习</button>' +
        '<button class="btn" id="viewMap">查看考点图谱</button></div></div>';
      document.getElementById('continueLearn').addEventListener('click', function () { FL.toast('已进入《' + c.name + '》学习页（演示）'); });
      document.getElementById('viewMap').addEventListener('click', function () { location.hash = '#/student/graph'; });
    });
  });
  var cl = document.getElementById('continueLearn');
  cl && cl.addEventListener('click', function () { FL.toast('已进入学习页（演示）'); });
  var vm = document.getElementById('viewMap');
  vm && vm.addEventListener('click', function () { location.hash = '#/student/graph'; });

  root.querySelectorAll('[data-region]').forEach(function (b) {
    b.addEventListener('click', function () {
      var r = FL.data.regional.filter(function (x) { return x.id === b.getAttribute('data-region'); })[0];
      FL.modal({
        eyebrow: '区域教育专题 · ' + r.cat,
        title: r.name,
        body: '<div class="src" style="margin-top:0"><b>对应考纲考点</b>' + FL.esc(r.exam) + '</div>' +
          '<p style="font-size:12.5px;line-height:1.9;color:var(--ink-2);margin-top:14px">' + FL.esc(r.local) + '</p>' +
          '<dl class="kv"><dt>关联资源</dt><dd>' + FL.esc(r.res) + '</dd>' +
          '<dt>可转化为</dt><dd>教学案例 · 情景题素材 · 教师培训案例</dd></dl>',
        foot: '<button class="btn" data-close>关闭</button>' +
          '<a class="btn primary" href="#/student/graph">打开证书图谱</a>'
      });
    });
  });
};

/* ============================================================ 一流本科课程认定名单 */
FL.views['student/courses'] = function () {
  var groups = FL.data.courseLists;
  var f = FL.state.courseBatch || '全部';
  var q = (FL.state.courseQ || '').trim();
  var total = groups.reduce(function (a, g) { return a + g.courses.length; }, 0);
  var rows = [];
  groups.forEach(function (g) {
    if (f !== '全部' && g.label !== f) return;
    g.courses.forEach(function (c, i) {
      if (q && (c.name + c.leader + c.college + c.type).indexOf(q) === -1) return;
      rows.push({ batch: g.label, no: i + 1, c: c });
    });
  });

  return '<div class="page-head">' +
      '<div><div class="eyebrow">学习 · 一流本科课程</div><h1>一流本科课程认定名单</h1></div>' +
      '<div class="head-actions">' +
        '<div class="search" style="margin:0;width:250px;height:34px">' + FL.icon('search') +
          '<input id="courseQ" placeholder="搜索课程、负责人或学院" value="' + FL.esc(q) + '" aria-label="搜索课程"></div>' +
        '<button class="btn" id="courseExport">' + FL.icon('doc') + '导出台账</button>' +
      '</div>' +
    '</div>' +

    '<div class="kpi-row" style="margin-bottom:16px">' +
      '<div class="kpi"><div class="k-label">认定课程合计</div><div class="k-value">' + total + '<small>门次</small></div><div class="k-foot">四批认定名单累计</div></div>' +
      groups.map(function (g) {
        return '<div class="kpi"><div class="k-label">' + g.label + '</div><div class="k-value">' + g.courses.length + '<small>门</small></div>' +
          '<div class="k-foot">' + (g.label === '国家级' ? '教育部认定' : '自治区教育厅认定') + '</div></div>';
      }).join('') +
    '</div>' +

    '<div class="subtabs">' +
      ['全部'].concat(groups.map(function (g) { return g.label; })).map(function (t) {
        return '<a class="' + (f === t ? 'on' : '') + '" href="#/student/courses" data-cb="' + t + '">' + t + '</a>';
      }).join('') +
    '</div>' +

    '<div class="panel">' +
      '<div class="panel-head"><h3>课程清单<span class="sub">' + rows.length + ' 条</span></h3>' +
        '<span class="tag line">课程名称以认定名单为准</span></div>' +
      '<div class="panel-body tight"><table class="tbl">' +
        '<thead><tr><th>序号</th><th>课程名称</th><th>课程类型</th><th>课程负责人</th><th>所在学院</th><th>获批年度</th><th>认定批次</th></tr></thead><tbody>' +
        (rows.length ? rows.map(function (r) {
          var lv = r.batch === '国家级';
          return '<tr><td class="num">' + r.no + '</td>' +
            '<td><b style="font-weight:600">' + FL.esc(r.c.name) + '</b></td>' +
            '<td><span class="tag sm line">' + FL.esc(r.c.type) + '</span></td>' +
            '<td>' + FL.esc(r.c.leader) + '</td>' +
            '<td style="color:var(--muted)">' + FL.esc(r.c.college) + '</td>' +
            '<td class="num">' + FL.esc(r.c.year) + '</td>' +
            '<td><span class="tag ' + (lv ? 'ok' : 'line') + ' sm">' + r.batch + '</span></td></tr>';
        }).join('') : '<tr><td colspan="7" style="text-align:center;color:var(--faint);padding:24px">没有符合条件的课程</td></tr>') +
      '</tbody></table></div>' +
    '</div>' + FL.aiStrip('student');
};

FL.mount['student/courses'] = function (root) {
  root.querySelectorAll('[data-cb]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      FL.state.courseBatch = a.getAttribute('data-cb');
      FL.render();
    });
  });
  var inp = document.getElementById('courseQ');
  inp && inp.addEventListener('input', function () {
    FL.state.courseQ = inp.value;
    var v = inp.value;
    clearTimeout(FL._courseTimer);
    FL._courseTimer = setTimeout(function () { FL.state.courseQ = v; FL.render(); }, 260);
  });
  var ex = document.getElementById('courseExport');
  ex && ex.addEventListener('click', function () { FL.toast('课程认定台账已导出（演示）'); });
};

/* ============================================================ 教学技能 / 面试实训 */
FL.views['student/skills'] = function () {
  var s = FL.data.skills;
  return '<div class="page-head">' +
      '<div><div class="eyebrow">特色模块 · 技能本位</div><h1>教学技能与面试实训</h1></div>' +
      '<div class="head-actions"><button class="btn primary" id="bookOsce">' + FL.icon('clock') + '预约考场</button></div>' +
    '</div>' +

    '<div class="skill-grid" style="margin-bottom:16px">' +
      s.stations.map(function (st) {
        return '<div class="skill-station">' +
          '<div class="ss-head"><b>' + st.name + '</b><span class="tag ' + (st.ready > 55 ? 'ok' : 'warn') + '">' + st.ready + '% 就绪</span></div>' +
          '<div class="ss-body">' +
            '<p style="font-size:11.5px;color:var(--muted);line-height:1.7;min-height:3.4em">' + st.desc + '</p>' +
            '<div class="bar-track" style="margin:10px 0 14px"><i class="' + (st.ready > 55 ? 'ok' : 'warn') + '" style="width:' + st.ready + '%"></i></div>' +
            '<ul>' + st.points.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul>' +
            '<div class="row" style="justify-content:space-between;margin-top:14px;padding-top:12px;border-top:1px solid var(--line)">' +
              '<span style="font-size:10.5px;color:var(--faint)">' + st.site + '</span>' +
              '<button class="btn sm" data-station="' + st.name + '">自测 →</button></div>' +
          '</div></div>';
      }).join('') +
    '</div>' +

    '<div class="grid g-main">' +
      '<div class="panel">' +
        '<div class="panel-head"><h3>面试实训场次<span class="sub">教师技能实训中心 A/B/C 区</span></h3>' +
          '<span class="tag line">每周四发布下周场次</span></div>' +
        '<div class="panel-body tight"><table class="tbl">' +
          '<thead><tr><th>日期</th><th>时段</th><th>站点</th><th>身份</th><th>状态</th><th></th></tr></thead><tbody>' +
          s.osce.map(function (o, i) {
            return '<tr><td>' + o.date + '</td><td class="num">' + o.time + '</td><td>' + o.site + '</td><td>' + o.role + '</td>' +
              '<td><span class="tag ' + (o.state === '已预约' ? 'ok' : o.state === '待确认' ? 'warn' : 'line') + '">' + o.state + '</span></td>' +
              '<td><button class="btn sm ghost" data-osce="' + i + '">' + (o.state === '可报名' ? '报名' : '查看') + '</button></td></tr>';
          }).join('') +
        '</tbody></table></div>' +
      '</div>' +
      '<div class="panel">' +
        '<div class="panel-head"><h3>技能达标画像</h3></div>' +
        '<div class="panel-body">' +
          '<div style="display:flex;gap:18px;align-items:center;flex-wrap:wrap">' +
            FL.ring(50, { size: 96, caption: '技能就绪度', color: 'var(--s-warn)' }) +
            '<div style="font-size:12px;color:var(--muted);line-height:1.9">' +
              '16 个操作项中 <b style="color:var(--ink)">8 项达标</b>、<b style="color:var(--s-warn)">5 项待巩固</b>、<b style="color:var(--s-bad)">3 项未测</b>。<br>' +
              '未测项优先安排自测，不直接判定为不合格。</div>' +
          '</div>' +
          '<div class="cov-legend" style="margin-top:16px;padding-top:14px;border-top:1px solid var(--line)">' +
            '<span><em style="background:var(--s-ok)"></em>达标 8</span><span><em style="background:var(--s-warn)"></em>待巩固 5</span>' +
            '<span><em style="background:var(--s-none)"></em>未测 3</span></div>' +
        '</div>' +
      '</div>' +
    '</div>';

};

FL.mount['student/skills'] = function (root) {
  root.querySelectorAll('[data-station]').forEach(function (b) {
    b.addEventListener('click', function () {
      var name = b.getAttribute('data-station');
      FL.modal({
        eyebrow: '技能自测',
        title: name + ' · 操作要点自评',
        body: '<p style="font-size:12.5px;color:var(--muted);line-height:1.85">技能考点同样绑定课程与数字教材，' +
          '评分项必须对应到具体操作要点，未绑定的评分项不计入达标判定。</p>' +
          '<div class="src"><b>本考站操作项</b>准备与核对 · 操作步骤完整性 · 无菌观念 · 人文沟通 · 记录规范</div>',
        foot: '<button class="btn" data-close>关闭</button><button class="btn primary" id="stGo">开始自测</button>'
      });
      var g = document.getElementById('stGo');
      g && g.addEventListener('click', function () { FL._modalClose(); FL.toast('自测已开始（演示）'); });
    });
  });
  root.querySelectorAll('[data-osce]').forEach(function (b) {
    b.addEventListener('click', function () {
      var o = FL.data.skills.osce[+b.getAttribute('data-osce')];
      if (o.state === '可报名') {
        o.state = '待确认';
        b.textContent = '查看';
        FL.toast('已提交模拟考官报名，等待实训中心确认');
        FL.render();
      } else {
        FL.toast('场次详情：' + o.date + ' ' + o.time + ' · ' + o.site);
      }
    });
  });
  var bb = document.getElementById('bookOsce');
  bb && bb.addEventListener('click', function () {
    FL.modal({
      eyebrow: '面试实训预约',
      title: '选择考场与时段',
      body: '<dl class="kv"><dt>考场</dt><dd>A 区 3 号考场（结构化问答）</dd><dt>可选时段</dt><dd>11 月 20 日 14:00 / 15:00 / 16:00</dd>' +
        '<dt>容量</dt><dd>每时段 6 人，已约 4 人</dd><dt>冲突检查</dt><dd>与《现代教育技术应用》课堂任务不冲突</dd></dl>',
      foot: '<button class="btn" data-close>取消</button><button class="btn primary" id="osceOk">确认预约</button>'
    });
    var ok = document.getElementById('osceOk');
    ok && ok.addEventListener('click', function () { FL._modalClose(); FL.toast('预约成功：11 月 20 日 14:00 · A 区 3 号考场'); });
  });
};

/* ============================================================ 任务与提醒 */
FL.views['student/tasks'] = function () {
  var list = [
    { week: '第三周', title: '素质教育观与材料分析——教师资格职业理念专项',
      desc: '聚焦素质教育观、学生观、教师观三大职业理念：从「以人为本」的学生观出发，结合历年材料分析真题，训练审题、提取要点与理论对照的作答路径，形成可直接迁移的答题框架。',
      progress: 100, time: '2026-05-31 23:33', grad: 'linear-gradient(135deg,#5b8cf7,#8b6cf5)', icon: 'target' },
    { week: '第二周', title: '学习动机理论与课堂应用——让学习真正发生',
      desc: '系统学习成就动机、归因理论、自我效能感与马斯洛需要层次，结合中学课堂真实情境，设计激发学习动机的教学策略，并能解释「习得性无助」的成因与干预方式。',
      progress: 100, time: '2026-05-31 23:28', grad: 'linear-gradient(135deg,#3b82f6,#38bdf8)', icon: 'spark' },
    { week: '第一周', title: '综合素质导学与考试认识——摸清教资考试全貌',
      desc: '从考试科目、题型结构、分值分布到评分规则，完整认识教师资格证笔试与面试；对照大纲梳理五个模块的复习优先级，建立个人备考时间表与阶段性目标。',
      progress: 100, time: '2026-06-07 11:28', grad: 'linear-gradient(135deg,#22b8cf,#0ea5e9)', icon: 'book' },
    { week: '', title: '现代教育技术应用 · 信息化教学设计实践',
      desc: '依托《现代教育技术应用》课程，完成一份信息化教学设计：确定教学目标与重难点，选择合适的数字资源与工具，设计课堂互动与评价方式，并提交可演示的课件。',
      progress: 45, time: '2026-06-05 20:16', grad: 'linear-gradient(135deg,#0ea5e9,#2563eb)', icon: 'layers' },
    { week: '', title: '中学英语教学设计工作坊',
      desc: '围绕听说读写不同课型，完成单元整体教学设计；通过同伴互评与微格演练，打磨教学环节、板书与课堂用语，形成一份可复用的教学设计模板。',
      progress: 0, time: '', grad: 'linear-gradient(135deg,#14b8a6,#059669)', icon: 'edit' },
    { week: '', title: '“双减”背景下的作业设计调研【新】',
      desc: '在本节课前，学生需要完成一次小调研：了解「双减」政策对作业设计、课后服务与家校协同的影响，收集 3 个真实案例，整理成一份调研报告，为课堂讨论做准备。',
      progress: 0, time: '', grad: 'linear-gradient(135deg,#818cf8,#6366f1)', icon: 'chart' }
  ];

  return '<div class="page-head">' +
      '<div><div class="eyebrow">学习 · 课程任务</div><h1>学习任务</h1></div>' +
      '<div class="head-actions"><button class="btn" id="newTask">' + FL.icon('plus') + '新建任务</button></div>' +
    '</div>' +

    '<div class="task-list">' +
      list.map(function (t, i) {
        return '<div class="task-item">' +
            '<div class="task-thumb" style="background:' + t.grad + '">' +
              '<span class="task-thumb-tag">课程任务</span>' +
              '<b>任务</b><em>TASK</em>' +
              '<span class="task-thumb-ico">' + FL.icon(t.icon) + '</span>' +
            '</div>' +
            '<div class="task-body">' +
              '<h3>' + (t.week ? t.week + ' ' : '') + FL.esc(t.title) + '</h3>' +
              '<p>' + FL.esc(t.desc) + '</p>' +
              '<div class="task-meta">' +
                '<span class="task-meta-k">进度</span>' +
                '<span class="task-bar"><i style="width:' + t.progress + '%"></i></span>' +
                '<span class="task-pct">' + t.progress.toFixed(2) + '%</span>' +
                (t.time ? '<span class="task-time">' + FL.icon('clock') + '最近学习时间：' + t.time + '</span>' : '') +
              '</div>' +
            '</div>' +
            '<button class="task-go" data-go="' + i + '">进入学习</button>' +
          '</div>';
      }).join('') +
    '</div>';
};

FL.mount['student/tasks'] = function (root) {
  root.querySelectorAll('[data-go]').forEach(function (b) {
    b.addEventListener('click', function () {
      FL.toast('已进入学习页面（演示）');
    });
  });
  var nt = document.getElementById('newTask');
  nt && nt.addEventListener('click', function () {
    FL.modal({
      eyebrow: '新建任务',
      title: '记录一件要完成的学习任务',
      body: '<div class="field"><label>任务名称</label><input class="input" value="教资综合素质 · 材料分析专项"></div>' +
        '<div class="field" style="margin-top:12px"><label>截止时间</label><input class="input" value="2026-12-15 23:59"></div>',
      foot: '<button class="btn" data-close>取消</button><button class="btn primary" data-close>创建</button>'
    });
  });
};

/* ============================================================ 科研探索 */
FL.views['student/research'] = function () {
  var r = FL.data.research;
  return '<div class="page-head">' +
      '<div><div class="eyebrow">学习 · 科研</div><h1>科研导航</h1></div>' +
      '<div class="head-actions"><a class="btn primary" href="' + FL.researchUrl + '" target="_blank" rel="noopener">' + FL.icon('arrow') + '进入科研导航平台</a></div>' +
    '</div>' +

    '<div class="panel" style="margin-bottom:16px"><div class="panel-body">' +
      '<div class="row" style="gap:10px;flex-wrap:wrap">' +
        '<div class="search" style="margin:0;flex:1;width:auto;height:40px">' + FL.icon('search') +
          '<input id="rq" placeholder="例如：民族地区教师专业发展" aria-label="科研检索"></div>' +
        '<button class="btn primary" id="rsearch">检索</button>' +
      '</div>' +
      '<div class="row" style="gap:8px;margin-top:14px;flex-wrap:wrap">' +
        '<span style="font-size:11px;color:var(--faint)">我的追踪</span>' +
        r.tracks.map(function (t) { return '<span class="tag line">' + t + '</span>'; }).join('') +
      '</div>' +
    '</div></div>' +

    '<div class="grid g-main">' +
      '<div class="panel"><div class="panel-head"><h3>与你所学相关的文献</h3><span class="tag">按考点关联排序</span></div>' +
        '<div class="list">' + r.hot.map(function (h) {
          return '<button class="list-item" data-paper="' + FL.esc(h.title) + '">' +
            '<div class="li-main"><div class="li-title">' + FL.esc(h.title) + '</div>' +
              '<div class="li-sub">' + FL.esc(h.src) + '</div>' +
              '<div class="li-sub" style="color:var(--cinnabar);margin-top:4px">' + FL.esc(h.rel) + '</div></div>' +
            '<span class="li-val">速读 →</span></button>';
        }).join('') + '</div>' +
      '</div>' +
      '<div class="stack">' +
        '<div class="panel"><div class="panel-head"><h3>知识星链</h3></div><div class="panel-body">' +
          '<p style="font-size:12.5px;color:var(--muted);line-height:1.85">把读过的文献、课堂笔记与考点连成一张个人知识网。' +
            '所有引用保留出处，智能生成内容会标注是否可溯源。</p>' +
          '<div class="cov-legend" style="margin-top:14px"><span><em style="background:var(--indigo)"></em>已收藏 12 篇</span><span><em style="background:var(--s-warn)"></em>待读 5 篇</span></div>' +
          '<button class="btn" style="width:100%;margin-top:14px" id="starChain">打开知识星链</button></div></div>' +
        '<div class="panel"><div class="panel-head"><h3>科研训练机会</h3></div><div class="panel-body">' +
          '<div class="list-item" style="padding:10px 0"><div class="li-main"><div class="li-title">本科生科研训练项目（2027 春）</div>' +
            '<div class="li-sub">学习心理方向 · 指导教师 王雪峰</div></div><span class="tag warn">申报中</span></div>' +
          '<div class="list-item" style="padding:10px 0;border-bottom:none"><div class="li-main"><div class="li-title">乡村学校教学调查实践</div>' +
            '<div class="li-sub">教育实习基地联盟 · 寒假实践</div></div><span class="tag line">即将开放</span></div>' +
        '</div></div>' +
      '</div>' +
    '</div>';
};

FL.mount['student/research'] = function (root) {
  var b = document.getElementById('rsearch');
  b && b.addEventListener('click', function () {
    var q = document.getElementById('rq').value.trim();
    FL.toast(q ? '已检索「' + q + '」，命中 3 篇相关文献（演示）' : '请输入检索词');
  });
  root.querySelectorAll('[data-paper]').forEach(function (el) {
    el.addEventListener('click', function () {
      FL.modal({
        eyebrow: 'AI 速读',
        title: el.getAttribute('data-paper'),
        body: '<p style="font-size:12.5px;line-height:1.9;color:var(--ink-2)">该文追踪内蒙古地区中小学教师近五年的专业发展路径，' +
          '比较了校地协同教研与校本研修两种模式的成效差异。样本来自 3 个盟市，随访 24 个月。</p>' +
          '<div class="src"><b>与本课程的关系</b>关联考点「教师职业角色的转变与专业发展」；关联课程《教师口语艺术》第 1 章；关联资源《现代教育技术应用》数字教材 P.214—P.226。</div>',
        foot: '<button class="btn" data-close>关闭</button><button class="btn primary" id="fav">收藏到知识星链</button>'
      });
      var f = document.getElementById('fav');
      f && f.addEventListener('click', function () { FL._modalClose(); FL.toast('已收藏，可在知识星链中引用'); });
    });
  });
  var ai = document.getElementById('askAI');
  ai && ai.addEventListener('click', function () {
    FL.modal({
      eyebrow: '白泽科学助手',
      title: '你可以这样问',
      body: '<div class="src"><b>示例问题</b>「我学完学习心理后，有哪些考点在文献里还有争议？」<br>「帮我找 3 篇关于学习动机干预的中文综述，并说明与教材结论的差异。」<br>「我做的教学研究适合投哪些期刊？」</div>',
      foot: '<button class="btn primary" data-close>开始提问</button>'
    });
  });
  var sc = document.getElementById('starChain');
  sc && sc.addEventListener('click', function () { FL.toast('知识星链已打开（演示）'); });
};

/* ============================================================ 个人空间（超星版式） */
FL.views['student/space'] = function () {
  var u = FL.data.user.student;
  var o = FL.data.outline;
  var tab = FL.state.spaceTab || 'home';
  var e = FL.exam('secondary');
  var my = FL.data.myCourses.map(function (id) { return FL.course(id); }).filter(Boolean);

  var navItems = [
    ['home', '首页', 'home'],
    ['courses', '我的课程', 'book'],
    ['tasks', '学习任务', 'check'],
    ['fav', '我的收藏', 'flag'],
    ['stats', '学习数据', 'chart'],
    ['internship', '教育实习', 'pin', true],
    ['exam', '考证中心', 'target', 'sep'],
    ['outline', '教师资格证考试大纲', 'grid', true],
    ['knowledge', '课程与教材', 'book'],
    ['portal', '返回门户', 'home']
  ];

  function navHTML() {
    return navItems.map(function (n) {
      return (n[3] === 'sep' ? '<i class="sp-nav-sep"></i>' : '') +
        '<button class="sp-nav-i' + (tab === n[0] ? ' on' : '') + '" data-sp="' + n[0] + '">' +
          FL.icon(n[2]) + '<span>' + n[1] + '</span>' +
          (n[3] && n[3] !== 'sep' ? '<i class="sp-dot"></i>' : '') +
        '</button>';
    }).join('');
  }

  function statusPill(s) {
    var map = { ok: ['已掌握', 'ok'], warn: ['待巩固', 'warn'], bad: ['薄弱', 'bad'], none: ['未测', 'none'] };
    var v = map[s] || map.none;
    return '<span class="tag ' + v[1] + ' sm">' + v[0] + '</span>';
  }

  function homeHTML() {
    return '<section class="sp-hello">' +
        '<div>' +
          '<h2>' + u.name + '，下午好</h2>' +
          '<p>距 ' + e.dateLabel + ' 还有 <b>' + e.days + '</b> 天，今天先从薄弱考点开始。</p>' +
        '</div>' +
        '<button class="btn primary" id="spGoOutline">' + FL.icon('target') + '查看教资考试大纲</button>' +
      '</section>' +

      '<div class="sp-stats">' +
        [['距教资笔试', e.days, '天', '2027 年 3 月 · 上半年笔试'],
         ['已掌握考点', e.mastered, '/' + e.total, '掌握度 ' + FL.pct(e.mastered, e.total) + '%'],
         ['今日学习', 45, '分钟', '较昨日 +12 分钟'],
         ['今日待办', 4, '项', '1 项今天 21:00 前']].map(function (s) {
          return '<div class="sp-stat"><span>' + s[0] + '</span>' +
              '<b>' + s[1] + '<em>' + s[2] + '</em></b>' +
              '<i>' + s[3] + '</i></div>';
        }).join('') +
      '</div>' +

      '<div class="sp-grid">' +
        '<div class="sp-card sp-card-main">' +
          '<div class="sp-card-h"><h3>我的课程</h3><a class="sp-more" href="#/student/knowledge">全部课程' + FL.icon('arrow') + '</a></div>' +
          '<div class="sp-courses">' +
            my.map(function (c) {
              return '<a class="sp-course" href="#/student/knowledge">' +
                  '<span class="sp-course-cover" style="background-image:url(\'assets/course-cover.jpg\')"></span>' +
                  '<span class="sp-course-b"><b>' + FL.esc(c.name) + '</b>' +
                    '<em>' + FL.esc(c.teacher) + ' · ' + FL.esc(c.type) + '</em>' +
                    '<span class="sp-course-tags"><i>' + (c.level === '国家级' ? '国家级' : '自治区级') + '</i><i>' + FL.esc(c.college) + '</i></span>' +
                  '</span></a>';
            }).join('') +
          '</div>' +
        '</div>' +

        '<div class="sp-card">' +
          '<div class="sp-card-h"><h3>教师资格证考试大纲</h3><button class="sp-more" id="spGoOutline2">查看全部' + FL.icon('arrow') + '</button></div>' +
          '<div class="sp-outline-preview">' +
            o.middle.map(function (s) {
              var total = s.chapters.reduce(function (a, c) { return a + c.points; }, 0);
              var done = s.chapters.filter(function (c) { return c.state === 'ok'; }).reduce(function (a, c) { return a + c.points; }, 0);
              return '<div class="sp-ol-row"><span class="sp-ol-code">' + s.code + '</span>' +
                  '<div class="sp-ol-main"><b>' + s.subject + '</b><em>' + s.chapters.length + ' 章 · ' + total + ' 个考点</em></div>' +
                  '<div class="sp-ol-bar"><i style="width:' + FL.pct(done, total) + '%"></i></div>' +
                  '<span class="sp-ol-num">' + FL.pct(done, total) + '%</span></div>';
            }).join('') +
          '</div>' +
        '</div>' +

        '<div class="sp-card">' +
          '<div class="sp-card-h"><h3>学习任务</h3><a class="sp-more" href="#/student/tasks">全部' + FL.icon('arrow') + '</a></div>' +
          '<div class="sp-tasks">' +
            FL.data.tasks.filter(function (t) { return !t.done; }).slice(0, 4).map(function (t) {
              return '<a class="sp-task" href="#/student/tasks">' +
                  '<span class="tag ' + (t.tagCls || 'line') + ' sm">' + t.tag + '</span>' +
                  '<span class="sp-task-b"><b>' + FL.esc(t.title) + '</b><em>' + FL.esc(t.due) + '</em></span></a>';
            }).join('') +
          '</div>' +
        '</div>' +

        '<div class="sp-card">' +
          '<div class="sp-card-h"><h3>通知公告</h3><span class="tag line sm">3 条</span></div>' +
          '<div class="sp-notices">' +
            FL.data.notices.map(function (n) {
              return '<div class="sp-notice"><span class="sp-nd"></span><div><b>' + FL.esc(n.text) + '</b>' +
                  '<em>' + n.tag + ' · ' + n.time + '</em></div></div>';
            }).join('') +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function outlineHTML() {
    return '<section class="sp-hello sp-hello-ol">' +
        '<div>' +
          '<div class="eyebrow">' + o.edition + '</div>' +
          '<h2>' + o.title + '</h2>' +
          '<p>按教师资格证笔试科目整理，可直接对照考点掌握情况安排复习。</p>' +
        '</div>' +
        '<a class="btn" href="#/student/exam">' + FL.icon('target') + '进入考证中心</a>' +
      '</section>' +

      '<div class="sp-levels">' +
        o.levels.map(function (l) {
          return '<div class="sp-level' + (l.name === '中学' ? ' on' : '') + '">' +
              '<div class="sp-level-h"><b>' + l.name + '</b><span>' + l.code + '</span></div>' +
              '<p>' + l.subjects + '</p>' +
              '<em>' + l.note + '</em></div>';
        }).join('') +
      '</div>' +

      '<div class="sp-ol-subjects">' +
        o.middle.map(function (s) {
          var total = s.chapters.reduce(function (a, c) { return a + c.points; }, 0);
          return '<div class="sp-ol-subject">' +
              '<div class="sp-ol-subject-h">' +
                '<div><span class="sp-ol-code">' + s.code + '</span><b>' + s.subject + '</b></div>' +
                '<div class="sp-ol-meta">' + s.minutes + ' 分钟 · 满分 ' + s.score + ' · ' + total + ' 个考点</div>' +
              '</div>' +
              '<div class="sp-chapters">' +
                s.chapters.map(function (c, i) {
                  return '<div class="sp-chapter">' +
                      '<span class="sp-ch-no">' + (i + 1) + '</span>' +
                      '<div class="sp-ch-b"><b>' + c.name + '</b><em>' + c.detail + '</em></div>' +
                      '<span class="sp-ch-pts">' + c.points + ' 考点</span>' +
                      (c.state === 'none' ? '<span class="tag none sm">未测</span>' : '<span class="tag ' + c.state + ' sm">正确率 ' + c.acc + '%</span>') +
                    '</div>';
                }).join('') +
              '</div>' +
            '</div>';
        }).join('') +
      '</div>' +

      '<div class="sp-note">' +
        FL.icon('shield') +
        '<div><b>大纲说明</b><p>以上科目结构依据《中小学教师资格考试大纲（2024 年版）》整理。' +
        '综合素质与教育知识与能力为公共科目，学科知识与教学能力按报考学科选择；面试另设结构化问答、试讲与答辩环节。</p></div>' +
      '</div>';
  }

  function internshipHTML() {
    var bases = FL.data.affiliates.hospitals.slice(0, 4);
    var tasks = [
      { title: '教育见习听课记录（第 6 周）', due: '2026-12-09 截止', state: '待提交' },
      { title: '微格教学试讲 · 10 分钟片段', due: '2026-12-12 截止', state: '待提交' },
      { title: '教学设计作业 · 《背影》第 2 课时', due: '2026-12-03 截止', state: '已完成' },
      { title: '教育实习心得（第一阶段）', due: '2026-11-28 截止', state: '已完成' }
    ];

    return '<section class="sp-hello sp-hello-ol">' +
        '<div>' +
          '<div class="eyebrow">教育实践 · 校地协同</div>' +
          '<h2>教育实习</h2>' +
          '<p>查看双选结果、实习安排、实践任务与过程评价，实习记录同步进入个人成长档案。</p>' +
        '</div>' +
        '<a class="btn primary" href="#/gateway">' + FL.icon('pin') + '进入教育实习双选</a>' +
      '</section>' +

      '<div class="sp-stats">' +
        [['双选状态', '已匹配', '', '内蒙古师范大学附属中学'],
         ['实习阶段', '第 6 周', '', '教学实习 · 2026 秋季'],
         ['任务完成', '4 / 6', '项', '待提交 2 项'],
         ['综合评分', '88', '分', '指导教师过程评价']].map(function (s) {
          return '<div class="sp-stat"><span>' + s[0] + '</span>' +
              '<b>' + s[1] + '<em>' + s[2] + '</em></b>' +
              '<i>' + s[3] + '</i></div>';
        }).join('') +
      '</div>' +

      '<div class="sp-grid">' +
        '<div class="sp-card sp-card-main">' +
          '<div class="sp-card-h"><h3>实习任务进度</h3><a class="sp-more" href="#/student/tasks">全部任务' + FL.icon('arrow') + '</a></div>' +
          '<div class="sp-tasks">' +
            tasks.map(function (t) {
              return '<a class="sp-task" href="#/student/tasks">' +
                  '<span class="tag ' + (t.state === '已完成' ? 'ok' : 'line') + ' sm">' + t.state + '</span>' +
                  '<span class="sp-task-b"><b>' + FL.esc(t.title) + '</b><em>' + t.due + '</em></span></a>';
            }).join('') +
          '</div>' +
        '</div>' +

        '<div class="sp-card">' +
          '<div class="sp-card-h"><h3>实习安排</h3><span class="tag line sm">2026 秋季</span></div>' +
          '<div class="sp-notices">' +
            [['校内准备', '已完成', '11-10 — 11-14'],
             ['教育见习', '进行中', '11-17 — 12-12'],
             ['教学实习', '进行中', '12-15 — 01-16'],
             ['实习总结', '未开始', '01-19 — 01-23']].map(function (x) {
              return '<div class="sp-notice"><span class="sp-nd"></span><div><b>' + x[0] + ' · ' + x[1] + '</b><em>' + x[2] + '</em></div></div>';
            }).join('') +
          '</div>' +
        '</div>' +

        '<div class="sp-card">' +
          '<div class="sp-card-h"><h3>双选单位</h3><a class="sp-more" href="#/gateway">查看全部' + FL.icon('arrow') + '</a></div>' +
          '<div class="sp-tasks">' +
            bases.map(function (b) {
              return '<a class="sp-task" href="#/gateway">' +
                  '<span class="tag line sm">' + b.type + '</span>' +
                  '<span class="sp-task-b"><b>' + FL.esc(b.name) + '</b><em>' + b.county + ' · ' + b.focus + '</em></span></a>';
            }).join('') +
          '</div>' +
        '</div>' +

        '<div class="sp-card">' +
          '<div class="sp-card-h"><h3>实习评价</h3><span class="tag ok sm">过程性评价</span></div>' +
          '<div class="sp-outline-preview">' +
            [['师德表现', 92], ['教学准备', 86], ['课堂实施', 84], ['反思改进', 88]].map(function (r) {
              return '<div class="sp-ol-row"><span class="sp-ol-code">' + r[0] + '</span>' +
                  '<div class="sp-ol-bar"><i style="width:' + r[1] + '%"></i></div>' +
                  '<span class="sp-ol-num">' + r[1] + '%</span></div>';
            }).join('') +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="sp-note">' +
        FL.icon('pin') +
        '<div><b>实习说明</b><p>教育实习双选结果将同步至个人空间；任务提交、指导评价和实习总结统一归档，作为师范生实践能力达成度的重要依据。</p></div>' +
      '</div>';
  }

  return '<div class="space">' +
      '<header class="sp-top">' +
        '<a class="sp-brand" href="#/portal">' + FL.emblem() +
          '<div><b>内蒙古师范大学</b><span>未来学习中心 · 个人空间</span></div></a>' +
        '<div class="sp-search" id="spSearch">' + FL.icon('search') +
          '<input readonly placeholder="搜索课程、考点、资源" aria-label="搜索"><kbd>Ctrl K</kbd></div>' +
        '<div class="sp-top-r">' +
          '<button class="sp-icon" id="spNoticeBtn" aria-label="通知">' + FL.icon('bell') + '<i></i></button>' +
          '<a class="sp-me" href="#/student/home"><span>' + FL.avatarHTML(u) + '</span>' +
            '<div><b>' + u.name + '</b><em>' + u.meta + '</em></div></a>' +
        '</div>' +
      '</header>' +

      '<div class="sp-wrap">' +
        '<aside class="sp-side">' +
          '<div class="sp-side-user">' +
            '<span class="sp-avatar">' + FL.avatarHTML(u) + '</span>' +
            '<div><b>' + u.name + '</b><em>' + u.meta + '</em></div>' +
          '</div>' +
          '<nav class="sp-nav" aria-label="个人空间导航">' + navHTML() + '</nav>' +
        '</aside>' +

        '<main class="sp-main">' + (tab === 'outline' ? outlineHTML() : tab === 'internship' ? internshipHTML() : homeHTML()) + '</main>' +
      '</div>' +
    '</div>';
};

FL.mount['student/space'] = function (root) {
  root.querySelectorAll('[data-sp]').forEach(function (b) {
    b.addEventListener('click', function () {
      var key = b.getAttribute('data-sp');
      if (key === 'outline') {
        FL.state.spaceTab = 'outline';
        FL.render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      if (key === 'home') {
        FL.state.spaceTab = 'home';
        FL.render();
        return;
      }
      if (key === 'internship') {
        FL.state.spaceTab = 'internship';
        FL.render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      if (key === 'courses') { location.hash = '#/student/courses'; return; }
      if (key === 'exam') { location.hash = '#/student/exam'; return; }
      if (key === 'knowledge') { location.hash = '#/student/knowledge'; return; }
      if (key === 'portal') { location.hash = '#/portal'; return; }
      if (key === 'tasks') { location.hash = '#/student/tasks'; return; }
      if (key === 'fav') { FL.toast('我的收藏：已收藏 12 篇文献、6 个考点（演示）'); return; }
      if (key === 'stats') { FL.toast('学习数据：近 30 天累计学习 26 小时（演示）'); return; }
    });
  });
  ['spGoOutline', 'spGoOutline2'].forEach(function (id) {
    var b = document.getElementById(id);
    b && b.addEventListener('click', function () {
      FL.state.spaceTab = 'outline';
      FL.render();
    });
  });
  var s = document.getElementById('spSearch');
  s && s.addEventListener('click', FL.openSearch);
  var nb = document.getElementById('spNoticeBtn');
  nb && nb.addEventListener('click', function () { FL.toast('通知：3 条未读（演示）'); });
};

/* ------------------------------------------------------------ 共用：考点弹窗 */
function bindPoints(root) {
  root.querySelectorAll('[data-point]').forEach(function (el) {
    el.addEventListener('click', function () {
      var id = el.getAttribute('data-point');
      var p = FL.data.points.filter(function (x) { return x.id === id; })[0];
      if (!p) return;
      var label = { bad: '薄弱', warn: '待巩固', none: '未测', ok: '达标' }[p.status];
      FL.modal({
        eyebrow: '考点详情',
        title: p.name,
        body: '<div class="row" style="gap:8px;margin-bottom:14px"><span class="status-pill" data-s="' + p.status + '">' + label + '</span>' +
          '<span class="tag line">' + p.imp + '频考点</span><span class="tag">' + FL.esc(p.module) + '</span></div>' +
          '<dl class="kv">' +
            '<dt>作答数据</dt><dd>' + (p.n ? p.n + ' 题 · 正确率 ' + Math.round(p.acc * 100) + '%' : '暂无作答数据，状态为「未测」') + '</dd>' +
            '<dt>对应章节</dt><dd>' + FL.esc(p.chapter) + '</dd>' +
            '<dt>相关课程</dt><dd>' + p.courses.join('、') + '</dd>' +
          '</dl>' +
          '<div class="src"><b>大纲依据</b>' + FL.esc(p.source) + '<br>图谱版本：2024 版 · 审核：教育科学学院教育学教研室</div>',
        foot: '<button class="btn" data-close>关闭</button><button class="btn primary" id="ptPractice">' +
          (p.status === 'none' ? '开始首次自测' : '练习该考点') + '</button>'
      });
      var b = document.getElementById('ptPractice');
      b && b.addEventListener('click', function () {
        FL._modalClose();
        FL.toast(p.status === 'none' ? '已生成 10 题自测（演示）' : '已按该考点抽题 15 道（演示）');
      });
    });
  });
}

/* ============================================================ 模拟考试 */
function mockState() {
  if (!FL.state.mock) {
    var ex = FL.exam(FL.state.examId || 'secondary');
    FL.state.mock = {
      step: 'config',
      cfg: { examId: ex.id, modules: mockModules(ex), scope: 'weak', diff: '全部', count: 10 },
      paper: [], answers: {}, flags: {}, cur: 0, startedAt: 0, durationMs: 0, submitted: false
    };
  }
  return FL.state.mock;
}

function mockModule(exam) {
  var best = exam.modules[0];
  var max = -1;
  exam.modules.forEach(function (m) {
    var n = FL.data.questions.filter(function (q) { return q.group === m.name; }).length;
    if (n > max) { max = n; best = m; }
  });
  return best.name;
}

function mockModules(exam) {
  var counts = exam.modules.map(function (m) {
    return { name: m.name, n: FL.data.questions.filter(function (q) { return q.group === m.name; }).length };
  }).filter(function (m) { return m.n > 0; });
  if (!counts.length) return [exam.modules[0].name];
  var total = counts.reduce(function (a, m) { return a + m.n; }, 0);
  if (total < 6) return counts.map(function (m) { return m.name; });
  return [mockModule(exam)];
}

function mockPoint(id) {
  return FL.data.points.filter(function (p) { return p.id === id; })[0];
}

function mockPick(cfg) {
  var rank = { bad: 0, warn: 1, none: 2, ok: 3 };
  var list = FL.data.questions.filter(function (q) {
    if (cfg.modules.length && cfg.modules.indexOf(q.group) === -1) return false;
    if (cfg.diff !== '全部' && q.diff !== cfg.diff) return false;
    if (cfg.scope === 'high' && q.imp !== '高') return false;
    return true;
  });
  if (cfg.scope === 'weak') {
    list.sort(function (a, b) {
      var pa = mockPoint(a.point), pb = mockPoint(b.point);
      return (rank[pa ? pa.status : 'none'] || 3) - (rank[pb ? pb.status : 'none'] || 3);
    });
  }
  return list;
}

function mockClock(ms) {
  var sec = Math.max(0, Math.floor(ms / 1000));
  var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
  return (h ? h + ':' : '') + (m < 10 ? '0' + m : m) + ':' + (s < 10 ? '0' + s : s);
}

FL.views['student/mock'] = function () {
  var s = mockState();
  var stepIndex = s.step === 'config' ? 0 : s.step === 'taking' ? 1 : 2;
  var steps = '<div class="steps">' +
    ['组卷配置', '在线作答', '成绩报告'].map(function (t, i) {
      return '<div class="step ' + (i === stepIndex ? 'on' : i < stepIndex ? 'done' : '') + '"><b>' + (i < stepIndex ? '✓' : i + 1) + '</b>' + t + '</div>';
    }).join('') + '</div>';

  if (s.step === 'taking') return mockTaking(s, steps);
  if (s.step === 'report') return mockReport(s, steps);
  return mockConfig(s, steps);
};

function mockConfig(s, steps) {
  var cfg = s.cfg;
  var x = FL.exam(cfg.examId);
  var picked = mockPick(cfg);
  var paper = picked.slice(0, cfg.count);
  var minutes = paper.length * 3;
  var byModule = {};
  paper.forEach(function (q) { byModule[q.module] = (byModule[q.module] || 0) + 1; });
  var pointSet = {};
  paper.forEach(function (q) { pointSet[q.point] = 1; });
  var total = FL.data.questions.length;

  return '<div class="page-head">' +
      '<div><div class="eyebrow">模拟考试 · ' + x.name + '</div><h1>组卷与全真模考</h1></div>' +
      '<div class="head-actions"><a class="btn" href="#/student/exam">' + FL.icon('target') + '返回考证中心</a></div>' +
    '</div>' + steps +
    '<div class="grid g-main">' +
      '<div class="panel">' +
        '<div class="panel-head"><h3>组卷设置</h3><span class="tag line">题库 ' + total + ' 题</span></div>' +
        '<div class="panel-body">' +
          '<div class="form-grid">' +
            '<div class="field"><label>考试类别</label>' +
              '<select class="select" id="mockExam">' + FL.data.exams.map(function (e) {
                return '<option value="' + e.id + '"' + (e.id === cfg.examId ? ' selected' : '') + '>' + e.name + '</option>';
              }).join('') + '</select></div>' +
            '<div class="field"><label>题量</label><div class="chip-row" id="mockCount">' +
              [6, 10, 12].map(function (n) {
                return '<button class="chip' + (cfg.count === n ? ' on' : '') + '" data-count="' + n + '">' + n + ' 题</button>';
              }).join('') + '</div></div>' +
          '</div>' +
          '<div class="field" style="margin-top:18px"><label>考试模块</label><div class="chip-row" id="mockModules">' +
            x.modules.map(function (m) {
              var on = cfg.modules.indexOf(m.name) > -1;
              var qn = FL.data.questions.filter(function (q) { return q.group === m.name; }).length;
              return '<button class="chip' + (on ? ' on' : '') + '" data-module="' + m.name + '">' + m.name +
                '<i>' + qn + ' 题</i></button>';
            }).join('') + '</div></div>' +
          '<div class="field" style="margin-top:18px"><label>组卷范围</label><div class="seg" id="mockScope">' +
            [['weak', '薄弱优先'], ['high', '高频考点'], ['all', '全大纲']].map(function (p) {
              return '<button class="' + (cfg.scope === p[0] ? 'on' : '') + '" data-scope="' + p[0] + '">' + p[1] + '</button>';
            }).join('') + '</div></div>' +
          '<div class="field" style="margin-top:18px"><label>难度</label><div class="seg" id="mockDiff">' +
            ['全部', '易', '中', '难'].map(function (d) {
              return '<button class="' + (cfg.diff === d ? 'on' : '') + '" data-diff="' + d + '">' + d + '</button>';
            }).join('') + '</div></div>' +
        '</div>' +
      '</div>' +
      '<div class="stack">' +
        '<div class="panel">' +
          '<div class="panel-head"><h3>试卷预览</h3><span class="tag ' + (paper.length ? 'ok' : 'bad') + '">' +
            (paper.length ? '可组 ' + paper.length + ' 题' : '无可用试题') + '</span></div>' +
          '<div class="panel-body">' +
            '<div class="row" style="gap:22px;align-items:flex-end">' +
              '<div><div class="k-label" style="font-size:11.5px;color:var(--muted)">预计用时</div>' +
                '<div class="num" style="font-family:var(--serif);font-size:30px;line-height:1.2">' + minutes + '<small style="font-size:12px;color:var(--muted)"> 分钟</small></div></div>' +
              '<div><div class="k-label" style="font-size:11.5px;color:var(--muted)">涉及考点</div>' +
                '<div class="num" style="font-family:var(--serif);font-size:30px;line-height:1.2">' + Object.keys(pointSet).length + '<small style="font-size:12px;color:var(--muted)"> 个</small></div></div>' +
            '</div>' +
            '<div style="margin-top:18px;padding-top:14px;border-top:1px solid var(--line)">' +
              (paper.length ? Object.keys(byModule).map(function (m) {
                return '<div class="row" style="justify-content:space-between;font-size:12.5px;padding:6px 0">' +
                  '<span>' + m + '</span><span class="mono">' + byModule[m] + ' 题</span></div>';
              }).join('') : '<div style="font-size:12.5px;color:var(--muted);padding:6px 0">调整模块或难度后重新组卷。</div>') +
            '</div>' +
            '<button class="btn primary" id="mockStart" style="width:100%;margin-top:18px"' + (paper.length ? '' : ' disabled') + '>' +
              FL.icon('play') + '开始作答</button>' +
          '</div>' +
        '</div>' +
        '<div class="panel">' +
          '<div class="panel-head"><h3>涉及考点</h3><span class="tag line">' + picked.length + ' 题可用</span></div>' +
          '<div class="list">' +
            (paper.length ? paper.slice(0, 5).map(function (q) {
              var p = mockPoint(q.point);
              var lbl = p ? ({ bad: '薄弱', warn: '待巩固', none: '未测', ok: '达标' }[p.status]) : '达标';
              return '<div class="list-item"><span class="tag ' + (p && p.status === 'bad' ? 'bad' : p && p.status === 'warn' ? 'warn' : 'line') + ' sm">' +
                lbl + '</span>' +
                '<div class="li-main"><div class="li-title" style="font-size:12.5px">' + FL.esc(p ? p.name : '') + '</div>' +
                '<div class="li-sub">' + q.type + ' · ' + q.module + ' · ' + q.diff + '</div></div></div>';
            }).join('') : '<div class="empty" style="padding:26px 20px"><b>当前条件无题</b></div>') +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
}

function mockTaking(s, steps) {
  var q = s.paper[s.cur];
  var p = mockPoint(q.point);
  var answered = Object.keys(s.answers).length;
  var chosen = s.answers[q.id];
  var x = FL.exam(s.cfg.examId);
  return steps +
    '<div class="mock-bar">' +
      '<div class="mb-left"><span class="tag line">作答中</span><b>' + x.short + ' · ' + q.module + '</b>' +
        '<span style="color:var(--faint)">第 ' + (s.cur + 1) + ' / ' + s.paper.length + ' 题</span></div>' +
      '<div class="row"><span class="timer" id="mockTimer">--:--</span>' +
        '<button class="btn primary" id="mockSubmit">' + FL.icon('check') + '交卷</button></div>' +
    '</div>' +
    '<div class="grid g-main">' +
      '<div class="q-card">' +
        '<div class="q-meta"><span class="tag line">' + q.type + '</span><span class="tag ' + (q.diff === '难' ? 'bad' : q.diff === '中' ? 'warn' : 'ok') + '">' + q.diff + '</span>' +
          '<span>' + FL.esc(p ? p.name : q.module) + '</span></div>' +
        '<div class="q-stem">' + FL.esc(q.stem) + '</div>' +
        '<div class="opt-list" id="mockOpts">' + q.opts.map(function (o, i) {
          return '<button class="opt' + (chosen === i ? ' on' : '') + '" data-opt="' + i + '">' +
            '<span class="opt-k">' + 'ABCDE'[i] + '</span><span>' + FL.esc(o) + '</span></button>';
        }).join('') + '</div>' +
        '<div class="q-foot">' +
          '<button class="btn" id="mockPrev"' + (s.cur === 0 ? ' disabled' : '') + '>上一题</button>' +
          '<div class="row" style="gap:8px">' +
            '<button class="btn' + (s.flags[q.id] ? ' primary' : '') + '" id="mockFlag">' + FL.icon('flag') + (s.flags[q.id] ? '已标记' : '标记') + '</button>' +
            '<button class="btn" id="mockNext"' + (s.cur === s.paper.length - 1 ? ' disabled' : '') + '>下一题</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="stack">' +
        '<div class="panel">' +
          '<div class="panel-head"><h3>答题卡</h3><span class="tag line" id="mockCountTag">已答 ' + answered + ' / ' + s.paper.length + '</span></div>' +
          '<div class="panel-body">' +
            '<div class="sheet" id="mockSheet">' + s.paper.map(function (item, i) {
              var cls = (i === s.cur ? ' cur' : '') + (s.answers[item.id] !== undefined ? ' done' : '') + (s.flags[item.id] ? ' flag' : '');
              return '<button class="' + cls.trim() + '" data-jump="' + i + '">' + (i + 1) + '</button>';
            }).join('') + '</div>' +
            '<div class="sheet-legend"><span><em style="background:var(--indigo);border-color:var(--indigo)"></em>已答</span>' +
              '<span><em></em>未答</span><span><em style="background:var(--s-warn);border-color:var(--s-warn)"></em>标记</span></div>' +
          '</div>' +
        '</div>' +
        '<div class="panel"><div class="panel-body">' +
          '<div class="row" style="justify-content:space-between;font-size:12.5px;padding:4px 0"><span style="color:var(--muted)">题型</span><span class="mono">' + q.type + '</span></div>' +
          '<div class="row" style="justify-content:space-between;font-size:12.5px;padding:4px 0"><span style="color:var(--muted)">考点</span><span style="text-align:right;max-width:66%">' + FL.esc(p ? p.name : '') + '</span></div>' +
          '<div class="row" style="justify-content:space-between;font-size:12.5px;padding:4px 0"><span style="color:var(--muted)">答题进度</span><span class="mono">' + answered + ' / ' + s.paper.length + '</span></div>' +
          '<div class="bar-track" style="margin-top:8px"><i class="ok" style="width:' + FL.pct(answered, s.paper.length) + '%"></i></div>' +
        '</div></div>' +
      '</div>' +
    '</div>';
}

function mockGrade(s) {
  var correct = 0;
  s.paper.forEach(function (q) {
    if (s.answers[q.id] === q.answer) correct++;
  });
  s.correctCount = correct;
  s.score = Math.round(correct / s.paper.length * 600);
  s.elapsedMs = Math.min(s.durationMs || 1, Date.now() - s.startedAt);
  var byPoint = {};
  s.paper.forEach(function (q) {
    var p = mockPoint(q.point);
    var rec = byPoint[q.point] = byPoint[q.point] || { name: p ? p.name : q.module, module: p ? p.module : q.module, n: 0, ok: 0 };
    rec.n++;
    if (s.answers[q.id] === q.answer) rec.ok++;
  });
  s.attr = Object.keys(byPoint).map(function (k) { return byPoint[k]; }).sort(function (a, b) {
    return a.ok / a.n - b.ok / b.n;
  });
  if (!s.submitted) {
    s.paper.forEach(function (q) {
      if (s.answers[q.id] === q.answer) return;
      var w = FL.data.wrongbook.filter(function (x) { return x.qid === q.id; })[0];
      if (w) { w.count++; w.last = '2026-11-16'; w.source = '第四次全真模考'; w.status = 'bad'; }
      else FL.data.wrongbook.unshift({ qid: q.id, point: q.point, count: 1, last: '2026-11-16', source: '第四次全真模考', status: 'bad' });
    });
    s.submitted = true;
  }
  s.step = 'report';
  FL.render();
}

function mockReport(s, steps) {
  var wrong = s.paper.filter(function (q) { return s.answers[q.id] !== q.answer; });
  var pass = s.score >= 360;
  return steps +
    '<div class="score-band" style="margin-bottom:16px">' +
      '<div><div class="sb-label">本卷得分</div><div class="sb-score">' + s.score + '<small> / 600</small></div></div>' +
      '<div class="sb-meta">' +
        '<div>正确 <b>' + s.correctCount + '</b> / ' + s.paper.length + ' 题 · 正确率 <b>' + FL.pct(s.correctCount, s.paper.length) + '%</b></div>' +
        '<div>用时 <b>' + mockClock(s.elapsedMs) + '</b> · 覆盖考点 <b>' + s.attr.length + '</b> 个</div>' +
      '</div>' +
      '<div class="sb-pass">' + FL.icon(pass ? 'check' : 'flag') + (pass ? '达到 360 分线' : '未达 360 分线') + '</div>' +
    '</div>' +
    '<div class="grid g-main" style="margin-bottom:16px">' +
      '<div class="panel">' +
        '<div class="panel-head"><h3>考点归因</h3><span class="tag line">按正确率升序</span></div>' +
        '<div class="panel-body">' +
          s.attr.map(function (a) {
            var rate = FL.pct(a.ok, a.n);
            return '<div style="padding:9px 0;border-top:1px dashed var(--line)">' +
              '<div class="row" style="justify-content:space-between;gap:10px">' +
                '<span style="font-size:12.5px">' + FL.esc(a.name) + '</span>' +
                '<span class="mono" style="font-size:11.5px">' + a.ok + '/' + a.n + ' · ' + rate + '%</span></div>' +
              '<div class="bar-track" style="margin-top:6px"><i class="' + (rate < 50 ? 'bad' : rate < 80 ? 'warn' : 'ok') + '" style="width:' + rate + '%"></i></div></div>';
          }).join('') +
        '</div>' +
      '</div>' +
      '<div class="panel">' +
        '<div class="panel-head"><h3>本次错题</h3><span class="tag ' + (wrong.length ? 'bad' : 'ok') + '">' + wrong.length + ' 题</span></div>' +
        '<div class="list">' +
          (wrong.length ? wrong.map(function (q) {
            var p = mockPoint(q.point);
            return '<div class="list-item"><span class="tag bad sm">' + q.type + '</span>' +
              '<div class="li-main"><div class="li-title" style="font-size:12.5px">' + FL.esc(p ? p.name : q.module) + '</div>' +
              '<div class="li-sub">正确答案 ' + 'ABCDE'[q.answer] + ' · 你的答案 ' + (s.answers[q.id] === undefined ? '未答' : 'ABCDE'[s.answers[q.id]]) + '</div></div></div>';
          }).join('') : '<div class="empty" style="padding:30px 20px"><b>全部正确</b></div>') +
        '</div>' +
        '<div class="panel-body" style="border-top:1px solid var(--line)">' +
          '<a class="btn primary" href="#/student/wrong" style="width:100%">' + FL.icon('flag') + '进入错题本</a>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '<div class="panel">' +
      '<div class="panel-head"><h3>逐题解析</h3><span class="sub">点击展开答案与解析</span></div>' +
      '<div class="res-list">' + s.paper.map(function (q, i) {
        var mine = s.answers[q.id];
        var ok = mine === q.answer;
        var p = mockPoint(q.point);
        return '<details class="res"' + (!ok && i < 3 ? ' open' : '') + '>' +
          '<summary><span class="res-no">' + (i + 1) + '</span>' +
            '<span class="tag ' + (ok ? 'ok' : 'bad') + ' sm">' + (ok ? '正确' : '错误') + '</span>' +
            '<div class="res-main"><div class="res-title">' + FL.esc(q.stem) + '</div>' +
              '<div class="res-sub">' + q.type + ' · ' + FL.esc(p ? p.name : q.module) + ' · ' + q.diff + '</div></div>' +
            '<span class="res-ans">' + (mine === undefined ? '未答' : 'ABCDE'[mine]) + ' → ' + 'ABCDE'[q.answer] + '</span></summary>' +
          '<div class="res-body">' + FL.esc(q.explain) +
            '<div class="src"><b>考点</b>' + FL.esc(p ? p.name : '') + ' · ' + FL.esc(q.module) + '</div>' +
          '</div>' +
        '</details>';
      }).join('') + '</div>' +
      '<div class="panel-body" style="border-top:1px solid var(--line);display:flex;gap:8px;flex-wrap:wrap">' +
        '<button class="btn primary" id="mockAgain">' + FL.icon('refresh') + '再考一次</button>' +
        '<button class="btn" id="mockBack">返回考证中心</button>' +
      '</div>' +
    '</div>';
}

FL.mount['student/mock'] = function (root) {
  var s = mockState();
  if (s.step === 'config') {
    var ex = document.getElementById('mockExam');
    ex && ex.addEventListener('change', function () {
      s.cfg.examId = ex.value;
      s.cfg.modules = mockModules(FL.exam(ex.value));
      FL.render();
    });
    document.getElementById('mockCount').addEventListener('click', function (e) {
      var b = e.target.closest('[data-count]');
      if (!b) return;
      s.cfg.count = +b.getAttribute('data-count');
      FL.render();
    });
    document.getElementById('mockModules').addEventListener('click', function (e) {
      var b = e.target.closest('[data-module]');
      if (!b) return;
      var m = b.getAttribute('data-module');
      var i = s.cfg.modules.indexOf(m);
      if (i > -1) s.cfg.modules.splice(i, 1);
      else s.cfg.modules.push(m);
      if (!s.cfg.modules.length) s.cfg.modules = [m];
      FL.render();
    });
    document.getElementById('mockScope').addEventListener('click', function (e) {
      var b = e.target.closest('[data-scope]');
      if (!b) return;
      s.cfg.scope = b.getAttribute('data-scope');
      FL.render();
    });
    document.getElementById('mockDiff').addEventListener('click', function (e) {
      var b = e.target.closest('[data-diff]');
      if (!b) return;
      s.cfg.diff = b.getAttribute('data-diff');
      FL.render();
    });
    var start = document.getElementById('mockStart');
    start && start.addEventListener('click', function () {
      var paper = mockPick(s.cfg).slice(0, s.cfg.count);
      if (!paper.length) { FL.toast('当前条件下没有可用试题'); return; }
      s.paper = paper;
      s.answers = {};
      s.flags = {};
      s.cur = 0;
      s.startedAt = Date.now();
      s.durationMs = paper.length * 3 * 60000;
      s.submitted = false;
      s.step = 'taking';
      FL.render();
    });
    return;
  }

  if (s.step === 'taking') {
    var q = s.paper[s.cur];
    var timer = document.getElementById('mockTimer');
    var tick = function () {
      var left = s.durationMs - (Date.now() - s.startedAt);
      if (timer) {
        timer.textContent = mockClock(left);
        timer.classList.toggle('warn', left < 5 * 60000);
      }
      if (left <= 0) {
        clearInterval(FL._mockTimer);
        FL._mockTimer = null;
        FL.toast('考试时间到，已自动交卷');
        mockGrade(s);
      }
    };
    tick();
    FL._mockTimer = setInterval(tick, 1000);

    document.getElementById('mockOpts').addEventListener('click', function (e) {
      var b = e.target.closest('[data-opt]');
      if (!b) return;
      s.answers[q.id] = +b.getAttribute('data-opt');
      document.querySelectorAll('#mockOpts .opt').forEach(function (o) { o.classList.remove('on'); });
      b.classList.add('on');
      var sheetBtn = document.querySelector('#mockSheet [data-jump="' + s.cur + '"]');
      sheetBtn && sheetBtn.classList.add('done');
      var answered = Object.keys(s.answers).length;
      var tag = document.getElementById('mockCountTag');
      tag && (tag.textContent = '已答 ' + answered + ' / ' + s.paper.length);
    });
    document.getElementById('mockPrev').addEventListener('click', function () {
      if (s.cur > 0) { s.cur--; FL.render(); }
    });
    document.getElementById('mockNext').addEventListener('click', function () {
      if (s.cur < s.paper.length - 1) { s.cur++; FL.render(); }
    });
    document.getElementById('mockFlag').addEventListener('click', function () {
      s.flags[q.id] = !s.flags[q.id];
      FL.render();
    });
    document.getElementById('mockSheet').addEventListener('click', function (e) {
      var b = e.target.closest('[data-jump]');
      if (!b) return;
      s.cur = +b.getAttribute('data-jump');
      FL.render();
    });
    document.getElementById('mockSubmit').addEventListener('click', function () {
      var answered = Object.keys(s.answers).length;
      var left = s.paper.length - answered;
      FL.modal({
        eyebrow: '交卷确认',
        title: left ? '还有 ' + left + ' 题未作答' : '确认提交试卷',
        body: '<dl class="kv"><dt>已答</dt><dd>' + answered + ' / ' + s.paper.length + ' 题</dd>' +
          '<dt>标记</dt><dd>' + Object.keys(s.flags).filter(function (k) { return s.flags[k]; }).length + ' 题</dd>' +
          '<dt>剩余时间</dt><dd class="mono">' + mockClock(s.durationMs - (Date.now() - s.startedAt)) + '</dd></dl>',
        foot: '<button class="btn" data-close>继续作答</button><button class="btn primary" id="mockGo">确认交卷</button>'
      });
      var go = document.getElementById('mockGo');
      go && go.addEventListener('click', function () {
        FL._modalClose();
        mockGrade(s);
      });
    });
    return;
  }

  var again = document.getElementById('mockAgain');
  again && again.addEventListener('click', function () {
    s.step = 'config';
    s.paper = [];
    s.answers = {};
    s.flags = {};
    s.submitted = false;
    s.correctCount = 0;
    FL.render();
  });
  var back = document.getElementById('mockBack');
  back && back.addEventListener('click', function () { location.hash = '#/student/exam'; });
};

/* ============================================================ 错题本 */
function wrongStats() {
  var wb = FL.data.wrongbook;
  return {
    pending: wb.filter(function (w) { return w.status === 'bad'; }).length,
    review: wb.filter(function (w) { return w.status === 'warn'; }).length,
    mastered: wb.filter(function (w) { return w.status === 'ok'; }).length,
    points: Object.keys(wb.reduce(function (m, w) { m[w.point] = 1; return m; }, {})).length
  };
}

FL.views['student/wrong'] = function () {
  var f = FL.state.wrongFilter || 'all';
  var wb = FL.data.wrongbook.filter(function (w) { return f === 'all' ? true : w.status === f; });
  var st = wrongStats();
  var plan = FL.data.reviewPlan;
  var planDone = plan.reduce(function (a, p) { return a + p.done; }, 0);
  var planTotal = plan.reduce(function (a, p) { return a + p.points; }, 0);

  return '<div class="page-head">' +
      '<div><div class="eyebrow">考证中心 · 错题</div><h1>错题本与复习计划</h1></div>' +
      '<div class="head-actions"><a class="btn" href="#/student/exam">' + FL.icon('target') + '考证中心</a>' +
        '<a class="btn primary" href="#/student/mock">' + FL.icon('play') + '专项重练</a></div>' +
    '</div>' +

    '<div class="kpi-row" style="margin-bottom:16px">' +
      '<div class="kpi"><div class="k-label">待重练</div><div class="k-value">' + st.pending + '<small>题</small></div><div class="k-foot">错误 2 次及以上优先</div></div>' +
      '<div class="kpi"><div class="k-label">待巩固</div><div class="k-value">' + st.review + '<small>题</small></div><div class="k-foot">最近一次答错</div></div>' +
      '<div class="kpi"><div class="k-label">已掌握</div><div class="k-value">' + st.mastered + '<small>题</small></div><div class="k-foot">连续两次答对</div></div>' +
      '<div class="kpi"><div class="k-label">覆盖考点</div><div class="k-value">' + st.points + '<small>个</small></div><div class="k-foot">按考点归集，不做单题堆积</div></div>' +
    '</div>' +

    '<div class="grid g-main">' +
      '<div class="panel">' +
        '<div class="panel-head"><h3>错题清单</h3>' +
          '<div class="seg" id="wrongSeg">' +
            [['all', '全部'], ['bad', '待重练'], ['warn', '待巩固'], ['ok', '已掌握']].map(function (p) {
              return '<button class="' + (f === p[0] ? 'on' : '') + '" data-w="' + p[0] + '">' + p[1] + '</button>';
            }).join('') + '</div></div>' +
        '<div class="list">' +
          (wb.length ? wb.map(function (w) {
            var q = FL.data.questions.filter(function (x) { return x.id === w.qid; })[0];
            var p = mockPoint(w.point);
            var label = { bad: '待重练', warn: '待巩固', ok: '已掌握' }[w.status];
            return '<button class="list-item" data-redo="' + w.qid + '">' +
              '<span class="status-pill" data-s="' + w.status + '">' + label + '</span>' +
              '<div class="li-main"><div class="li-title">' + FL.esc(q ? q.stem : '') + '</div>' +
                '<div class="li-sub">' + FL.esc(p ? p.name : '') + ' · 错 ' + w.count + ' 次 · 最近 ' + w.last + ' · ' + w.source + '</div></div>' +
              '<span class="li-val">重做 →</span></button>';
          }).join('') : '<div class="empty"><b>该状态下暂无错题</b></div>') +
        '</div>' +
      '</div>' +
      '<div class="stack">' +
        '<div class="panel">' +
          '<div class="panel-head"><h3>复习计划</h3><span class="tag line">' + planDone + ' / ' + planTotal + ' 考点</span></div>' +
          '<div class="panel-body">' +
            plan.map(function (p, i) {
              var rate = p.points ? FL.pct(p.done, p.points) : (i === 0 ? 30 : 0);
              return '<div style="padding:10px 0;border-bottom:' + (i === plan.length - 1 ? 'none' : '1px dashed var(--line)') + '">' +
                '<div class="row" style="justify-content:space-between"><span style="font-size:12.5px"><b style="font-weight:600">' + p.week + '</b> · ' + p.focus + '</span>' +
                '<span class="mono" style="font-size:11px">' + p.hours + ' h</span></div>' +
                '<div class="row" style="justify-content:space-between;margin-top:3px"><span style="font-size:11px;color:var(--faint)">' + p.range + ' · ' + p.points + ' 个考点</span>' +
                '<span style="font-size:11px;color:var(--faint)">' + rate + '%</span></div>' +
                '<div class="bar-track" style="margin-top:6px"><i class="' + (rate >= 60 ? 'ok' : rate > 0 ? 'warn' : '') + '" style="width:' + rate + '%"></i></div></div>';
            }).join('') +
            '<button class="btn" id="planEdit" style="width:100%;margin-top:14px">调整复习计划</button>' +
          '</div>' +
        '</div>' +
        '<div class="panel">' +
          '<div class="panel-head"><h3>本周强化</h3><a class="btn ghost sm" href="#/student/mock">组卷</a></div>' +
          '<div class="list">' +
            FL.data.points.filter(function (p) { return p.status === 'bad'; }).slice(0, 3).map(function (p) {
              return '<div class="list-item"><span class="tag bad sm">薄弱</span>' +
                '<div class="li-main"><div class="li-title" style="font-size:12.5px">' + FL.esc(p.name) + '</div>' +
                '<div class="li-sub">' + FL.esc(p.module) + ' · 正确率 ' + Math.round(p.acc * 100) + '%</div></div></div>';
            }).join('') +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
};

FL.mount['student/wrong'] = function (root) {
  document.getElementById('wrongSeg').addEventListener('click', function (e) {
    var b = e.target.closest('[data-w]');
    if (!b) return;
    FL.state.wrongFilter = b.getAttribute('data-w');
    FL.render();
  });
  root.querySelectorAll('[data-redo]').forEach(function (b) {
    b.addEventListener('click', function () {
      openRedo(b.getAttribute('data-redo'));
    });
  });
  var pe = document.getElementById('planEdit');
  pe && pe.addEventListener('click', function () {
    FL.modal({
      eyebrow: '复习计划',
      title: '按薄弱考点重新排期',
      body: '<div class="form-grid">' +
          '<div class="field"><label>每周可用时长</label><select class="select"><option>8 小时</option><option>10 小时</option><option>12 小时</option></select></div>' +
          '<div class="field"><label>计划周期</label><select class="select"><option>4 周</option><option>6 周</option><option>8 周</option></select></div>' +
        '</div>' +
        '<div class="chip-row" style="margin-top:16px">' +
          ['职业理念', '学习心理', '德育', '班级管理', '教育法律法规'].map(function (t, i) {
            return '<button class="chip' + (i < 3 ? ' on' : '') + '">' + t + '</button>';
          }).join('') + '</div>',
      foot: '<button class="btn" data-close>取消</button><button class="btn primary" id="planSave">生成计划</button>'
    });
    var save = document.getElementById('planSave');
    save && save.addEventListener('click', function () {
      FL._modalClose();
      FL.toast('复习计划已更新，同步到任务与提醒');
    });
  });
};

function openRedo(qid) {
  var q = FL.data.questions.filter(function (x) { return x.id === qid; })[0];
  if (!q) return;
  var w = FL.data.wrongbook.filter(function (x) { return x.qid === qid; })[0];
  var p = mockPoint(q.point);
  FL.modal({
    eyebrow: '错题重做 · ' + (p ? p.name : q.module),
    title: q.type + ' · ' + q.module,
    body: '<div class="q-stem" style="font-size:14.5px;margin-bottom:16px">' + FL.esc(q.stem) + '</div>' +
      '<div class="opt-list" id="redoOpts">' + q.opts.map(function (o, i) {
        return '<button class="opt" data-ropt="' + i + '"><span class="opt-k">' + 'ABCDE'[i] + '</span><span>' + FL.esc(o) + '</span></button>';
      }).join('') + '</div>' +
      '<div id="redoFb" style="margin-top:14px"></div>',
    foot: '<button class="btn" data-close>关闭</button>' +
      '<a class="btn primary" href="#/student/mock" data-close>同类题强化</a>'
  });
  document.getElementById('redoOpts').addEventListener('click', function (e) {
    var b = e.target.closest('[data-ropt]');
    if (!b || document.getElementById('redoFb').getAttribute('data-done')) return;
    var pick = +b.getAttribute('data-ropt');
    document.querySelectorAll('#redoOpts .opt').forEach(function (o) {
      var i = +o.getAttribute('data-ropt');
      o.disabled = true;
      if (i === q.answer) o.classList.add('right');
      if (i === pick && pick !== q.answer) o.classList.add('wrong');
      o.classList.remove('on');
    });
    var fb = document.getElementById('redoFb');
    fb.setAttribute('data-done', '1');
    fb.innerHTML = '<div class="' + (pick === q.answer ? 'tag ok' : 'tag bad') + '" style="margin-bottom:10px">' +
      (pick === q.answer ? '回答正确，已标记为掌握' : '回答错误，已加入待重练') + '</div>' +
      '<div style="font-size:12.5px;line-height:1.9;color:var(--ink-2)">' + FL.esc(q.explain) + '</div>';
    if (w) {
      if (pick === q.answer) { w.status = 'ok'; }
      else { w.status = 'bad'; w.count++; w.last = '2026-11-16'; }
    }
    FL.toast(pick === q.answer ? '该考点连续答对，状态更新为已掌握' : '已记录，错题次数 +1');
  });
}

/* ============================================================ 课程与教材（课程卡片墙 · 覆盖前面定义） */
FL.views['student/knowledge'] = function () {
  var tab = FL.state.kTab || 'learn';
  var kw = (FL.state.kw || '').trim();
  var list = FL.data.realCourses.filter(function (c) {
    return !kw || (c.name + c.teacher + c.college).indexOf(kw) > -1;
  });

  function card(c) {
    var top = c.level.indexOf('国家级') > -1;
    return '<a class="kc-card" href="https://xueyinonline.com/detail/' + c.id + '" target="_blank" rel="noopener">' +
        '<span class="kc-cover" style="background-image:url(\'' + c.cover + '\')">' +
          '<i class="kc-badge">' + (tab === 'teach' ? '教' : '学') + '</i>' +
          (c.level ? '<i class="kc-flag' + (top ? ' top' : '') + '">' +
            (top ? '✦ 国家级一流课程' : '✦ 智慧课程') + '</i>' : '') +
        '</span>' +
        '<b class="kc-title">' + FL.esc(c.name) + '</b>' +
        '<em class="kc-author">' + FL.esc(c.teacher) + '</em>' +
        '<em class="kc-dim">' + FL.esc(c.college) + ' · ' + FL.esc(c.term) + '</em>' +
      '</a>';
  }

  return '<div class="kc-tabs">' +
      [['learn', '我学的课'], ['teach', '我教的课']].map(function (t) {
        return '<button class="kc-tab' + (tab === t[0] ? ' on' : '') + '" data-ktab="' + t[0] + '">' + t[1] + '</button>';
      }).join('') +
    '</div>' +

    '<div class="kc-bar">' +
      '<button class="btn primary" id="kcNew">' + FL.icon('plus') + '新建课程</button>' +
      '<button class="btn" id="kcFolder">新建文件夹</button>' +
      '<div class="search" style="margin-left:auto;width:250px;height:36px">' + FL.icon('search') +
        '<input id="kcSearch" placeholder="搜索课程或教师" value="' + FL.esc(kw) + '" aria-label="搜索课程"></div>' +
    '</div>' +

    '<div class="kc-count" aria-hidden="true">&nbsp;</div>' +

    '<div class="kc-grid">' + list.map(card).join('') + '</div>';
};

FL.mount['student/knowledge'] = function (root) {
  root.querySelectorAll('[data-ktab]').forEach(function (b) {
    b.addEventListener('click', function () {
      FL.state.kTab = b.getAttribute('data-ktab');
      FL.render();
    });
  });
  var inp = document.getElementById('kcSearch');
  inp && inp.addEventListener('input', function () {
    var v = inp.value;
    clearTimeout(FL._kcTimer);
    FL._kcTimer = setTimeout(function () { FL.state.kw = v; FL.render(); }, 260);
  });
  var nc = document.getElementById('kcNew');
  nc && nc.addEventListener('click', function () { FL.toast('新建课程（演示）'); });
  var nf = document.getElementById('kcFolder');
  nf && nf.addEventListener('click', function () { FL.toast('已新建文件夹（演示）'); });
};

/* ============================================================ 学生工作台（教务AI助手版 · 覆盖前面定义） */
FL.views['student/home'] = function () {
  var u = FL.data.user.student;
  var e = FL.exam('secondary');
  var tabName = FL.state.wbTab || 'growth';

  var wbTasks = [
    { t: '教育见习听课记录（第 6 周）', due: '2026-12-09 截止', course: '《教育学原理》', state: '待提交', cover: 'assets/covers/265870010.jpg' },
    { t: '微格教学试讲 · 10 分钟片段', due: '2026-12-12 截止', course: '《中学英语教学设计》', state: '待提交', cover: 'assets/covers/266073039.jpg' },
    { t: '三笔字训练 · 粉笔字 20 字', due: '2026-12-15 截止', course: '《教师口语艺术》', state: '待提交', cover: 'assets/covers/267387971.jpg' },
    { t: '教资综合素质 · 材料分析专项', due: '2026-12-06 截止', course: '教资备考', state: '已完成', cover: 'assets/covers/266072892.jpg' },
    { t: '教学设计作业 · 《背影》第 2 课时', due: '2026-12-03 截止', course: '《语文课程与教学论》', state: '已完成', cover: 'assets/covers/265863820.jpg' },
    { t: '教育实习心得（第一阶段）', due: '2026-11-28 截止', course: '教育实践', state: '已完成', cover: 'assets/covers/265947110.jpg' }
  ];

  var apps = [
    ['教资报名', 'edit', 'a1'], ['我的课表', 'grid', 'a2'], ['我的作业', 'doc', 'a3'], ['我的考试', 'check', 'a4'],
    ['成绩查询', 'chart', 'a5'], ['教育见习', 'pin', 'a6'], ['教育实习', 'flag', 'a7'], ['微格教室预约', 'clock', 'a8'],
    ['三笔字训练', 'edit', 'a9'], ['教学技能测评', 'target', 'a10'], ['学籍信息', 'user', 'a11'], ['学生评教', 'list', 'a12']
  ];

  var chips = [
    ['教案生成', 'doc'], ['教育知识问答', 'book'], ['错题集练习任务', 'flag'],
    ['个人学情分析', 'chart'], ['文献助手', 'spark'], ['更多', 'grid']
  ];

  var radar = FL.chart({
    tooltip: {},
    radar: {
      center: ['50%', '54%'], radius: '62%',
      indicator: [
        { name: '师德规范', max: 100 }, { name: '教学能力', max: 100 },
        { name: '班级管理', max: 100 }, { name: '综合育人', max: 100 },
        { name: '教研反思', max: 100 }, { name: '数字素养', max: 100 }
      ],
      axisName: { color: '#6b7d93', fontSize: 10 },
      splitLine: { lineStyle: { color: '#e6eef9' } },
      splitArea: { areaStyle: { color: ['#fbfdff', '#f4f8fd'] } },
      axisLine: { lineStyle: { color: '#e6eef9' } }
    },
    series: [{
      type: 'radar', symbolSize: 4,
      data: [{ value: [88, 76, 71, 74, 68, 82], name: '我的达成度',
        lineStyle: { color: '#3b6fd4', width: 2 },
        itemStyle: { color: '#3b6fd4' },
        areaStyle: { color: 'rgba(59,111,212,.18)' } }]
    }]
  }, 250);

  return '<div class="wb">' +
      '<div class="wb-main">' +
        '<section class="wb-ai">' +
          '<div class="wb-ai-txt">' +
            '<h2>师小助</h2>' +
            '<div class="wb-tabs">' +
              [['growth', '学习成长'], ['cert', '教资备考'], ['practice', '教育实践'], ['career', '职业发展']].map(function (t) {
                return '<button class="wb-tab' + (tabName === t[0] ? ' on' : '') + '" data-wbt="' + t[0] + '">' + t[1] + '</button>';
              }).join('') +
            '</div>' +
            '<div class="wb-chips">' +
              chips.map(function (c) {
                return '<button class="wb-chip" data-wbchip="' + c[0] + '">' + FL.icon(c[1]) + c[0] + '</button>';
              }).join('') +
            '</div>' +
            '<div class="wb-input">' +
              '<textarea placeholder="可以向我提出任何问题，例如：帮我梳理教育知识与能力的复习顺序" aria-label="向师小助提问"></textarea>' +
              '<div class="wb-input-b">' +
                '<button class="wb-think">' + FL.icon('spark') + '深度思考</button>' +
                '<div class="wb-input-tools">' +
                  '<button aria-label="上传图片">' + FL.icon('grid') + '</button>' +
                  '<button aria-label="上传文件">' + FL.icon('doc') + '</button>' +
                  '<button aria-label="语音输入">' + FL.icon('play') + '</button>' +
                  '<button class="wb-send" id="wbSend" aria-label="发送">' + FL.icon('arrow') + '</button>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<span class="wb-ai-mascot">' +
            '<img src="assets/mascot-shixiaozhu.png" alt="师小助">' +
            '<em>师小助</em>' +
          '</span>' +
        '</section>' +

        '<section class="wb-block">' +
          '<div class="wb-block-h"><h3>我的任务</h3><a href="#/student/tasks">更多' + FL.icon('arrow') + '</a></div>' +
          '<div class="wb-tasks">' +
            wbTasks.map(function (k) {
              return '<div class="wb-task">' +
                  '<span class="wb-task-thumb" style="background-image:url(\'' + k.cover + '\')"></span>' +
                  '<div class="wb-task-b">' +
                    '<b>' + FL.esc(k.t) + '</b>' +
                    '<span class="wb-task-meta">' +
                      '<i class="' + (k.state === '已完成' ? 'done' : 'todo') + '">' + k.state + '</i>' +
                      '<em>' + k.due + '</em>' +
                      '<u>' + FL.esc(k.course) + '</u>' +
                    '</span>' +
                  '</div>' +
                '</div>';
            }).join('') +
          '</div>' +
        '</section>' +

        '<section class="wb-block">' +
          '<div class="wb-block-h">' +
            '<h3>应用中心</h3>' +
            '<div class="wb-app-tabs">' +
              ['常用', '最近使用', '师范生服务'].map(function (t, i) {
                return '<button class="' + (i === 2 ? 'on' : '') + '">' + t + '</button>';
              }).join('') +
            '</div>' +
            '<a href="#/student/exam">更多' + FL.icon('arrow') + '</a>' +
          '</div>' +
          '<div class="wb-apps">' +
            apps.map(function (a, i) {
              return '<button class="wb-app" data-app="' + a[2] + '">' +
                  '<span class="wb-app-ico c' + (i % 6) + '">' + FL.icon(a[1]) + '</span>' +
                  '<b>' + a[0] + '</b></button>';
            }).join('') +
          '</div>' +
        '</section>' +
      '</div>' +

      '<aside class="wb-side">' +
        '<section class="wb-card">' +
          '<div class="wb-profile">' +
            '<span class="wb-avatar">' + FL.avatarHTML(u) + '</span>' +
            '<div><b>' + u.name + '</b>' +
              '<em>2023110301 ｜ 文学院</em>' +
              '<em>汉语言文学（师范） ｜ 2023 级 3 班</em></div>' +
          '</div>' +
          '<div class="wb-nums">' +
            [['平均学分绩点', '3.72'], ['专业排名', '12 / 286'], ['已修学分', '132 / 156'], ['不及格', '0 门']].map(function (n) {
              return '<div><em>' + n[0] + '</em><b>' + n[1] + '</b></div>';
            }).join('') +
          '</div>' +
          '<div class="wb-credit">' +
            '<div class="wb-credit-h"><span>学分完成进度</span><b>84.6%</b></div>' +
            '<div class="wb-credit-bar"><i style="width:84.6%"></i></div>' +
          '</div>' +
        '</section>' +

        '<section class="wb-card">' +
          '<div class="wb-card-h"><h3>专业能力达成度</h3><a href="#/student/exam">更多' + FL.icon('arrow') + '</a></div>' +
          '<div class="wb-radar">' + radar + '</div>' +
          '<div class="wb-ability">' +
            [['教学能力', 76], ['班级管理', 71], ['综合育人', 74], ['数字素养', 82]].map(function (a) {
              return '<div class="wb-ability-row"><span>' + a[0] + '</span>' +
                  '<i class="wb-ability-bar"><em style="width:' + a[1] + '%"></em></i>' +
                  '<b>' + a[1] + '%</b></div>';
            }).join('') +
          '</div>' +
        '</section>' +

        '<section class="wb-card wb-ai-analysis">' +
          '<div class="wb-card-h"><h3>AI 智能分析</h3><span class="tag line sm">' + e.short + '</span></div>' +
          '<p class="wb-analysis-tip">你在「职业理念」与「德育」模块表现相对薄弱，建议优先补齐后进入全真模考。</p>' +
          '<div class="wb-weak-h">薄弱知识点</div>' +
          [['素质教育观与材料分析', 51, '《教育学原理》'],
           ['德育原则与德育方法', 47, '《教育心理学》'],
           ['教案设计与教学目标撰写', 45, '《中学英语教学设计》']].map(function (w, i) {
            return '<div class="wb-weak"><i class="wk' + i + '">' + (i + 1) + '</i>' +
                '<span>' + w[0] + '</span>' +
                '<b>掌握率 ' + w[1] + '%</b>' +
                '<u>' + w[2] + '</u></div>';
          }).join('') +
          '<div class="wb-weak-h">推荐学习内容</div>' +
          [['教育知识与能力 · 德育专项精讲', '视频 · 28 分钟', 'assets/covers/266072892.jpg'],
           ['综合素质 · 材料分析答题模板', '学习任务 · 6 个任务点', 'assets/covers/267387971.jpg'],
           ['教学设计从入门到实践', '知识梳理文档 · 26 分钟', 'assets/covers/265863820.jpg']].map(function (r) {
            return '<a class="wb-rec" href="#/student/knowledge">' +
                '<span class="wb-rec-thumb" style="background-image:url(\'' + r[2] + '\')"></span>' +
                '<span class="wb-rec-b"><b>' + r[0] + '</b><em>' + r[1] + '</em></span></a>';
          }).join('') +
        '</section>' +
      '</aside>' +
    '</div>';
};

FL.mount['student/home'] = function (root) {
  root.querySelectorAll('[data-wbt]').forEach(function (b) {
    b.addEventListener('click', function () {
      FL.state.wbTab = b.getAttribute('data-wbt');
      FL.render();
    });
  });
  root.querySelectorAll('[data-wbchip]').forEach(function (b) {
    b.addEventListener('click', function () { FL.toast('师小助：' + b.getAttribute('data-wbchip') + '（演示）'); });
  });
  root.querySelectorAll('[data-app]').forEach(function (b) {
    b.addEventListener('click', function () { FL.toast(b.innerText.trim() + '（演示）'); });
  });
  var send = document.getElementById('wbSend');
  send && send.addEventListener('click', function () {
    var ta = root.querySelector('.wb-input textarea');
    FL.toast(ta && ta.value.trim() ? '已发送给师小助（演示）' : '请输入问题后再发送');
  });
};

/* ============================================================ 教育实习 */
FL.views['student/internship'] = function () {
  var bases = FL.data.affiliates.hospitals;
  var tasks = [
    { title: '教育见习听课记录（第 6 周）', due: '2026-12-09', state: '待提交', cls: 'line' },
    { title: '微格教学试讲 · 10 分钟片段', due: '2026-12-12', state: '待提交', cls: 'line' },
    { title: '教学设计作业 · 《背影》第 2 课时', due: '2026-12-03', state: '已完成', cls: 'ok' },
    { title: '教育实习心得（第一阶段）', due: '2026-11-28', state: '已完成', cls: 'ok' }
  ];

  return '<div class="page-head">' +
      '<div><div class="eyebrow">考证 · 教育实践</div><h1>教育实习</h1></div>' +
      '<div class="head-actions">' +
        '<a class="btn" href="#/student/tasks">' + FL.icon('check') + '实习任务</a>' +
        '<a class="btn primary" href="#/gateway">' + FL.icon('pin') + '进入教育实习双选</a>' +
      '</div>' +
    '</div>' +

    '<div class="kpi-row" style="margin-bottom:16px">' +
      '<div class="kpi"><div class="k-label">双选状态</div><div class="k-value" style="font-size:22px">已匹配</div><div class="k-foot">内蒙古师范大学附属中学</div></div>' +
      '<div class="kpi"><div class="k-label">实习阶段</div><div class="k-value">第 6<small>周</small></div><div class="k-foot">教学实习 · 2026 秋季</div></div>' +
      '<div class="kpi"><div class="k-label">任务完成</div><div class="k-value">4<small>/ 6 项</small></div><div class="k-foot">待提交 2 项</div></div>' +
      '<div class="kpi"><div class="k-label">综合评分</div><div class="k-value">88<small>分</small></div><div class="k-foot">指导教师过程评价</div></div>' +
    '</div>' +

    '<div class="grid g-main" style="margin-bottom:16px;align-items:start">' +
      '<div class="panel">' +
        '<div class="panel-head"><h3>实习任务进度</h3><a class="btn ghost sm" href="#/student/tasks">全部任务</a></div>' +
        '<div class="panel-body tight"><table class="tbl">' +
          '<thead><tr><th>任务</th><th>截止时间</th><th>状态</th></tr></thead><tbody>' +
          tasks.map(function (t) {
            return '<tr><td><b style="font-weight:600">' + FL.esc(t.title) + '</b></td>' +
              '<td class="num" style="color:var(--muted)">' + t.due + '</td>' +
              '<td><span class="tag ' + t.cls + '">' + t.state + '</span></td></tr>';
          }).join('') +
        '</tbody></table></div>' +
      '</div>' +

      '<div class="panel">' +
        '<div class="panel-head"><h3>实习安排</h3><span class="tag line">2026 秋季</span></div>' +
        '<div class="list">' +
          [['校内准备', '已完成', '11-10 — 11-14'], ['教育见习', '进行中', '11-17 — 12-12'],
           ['教学实习', '进行中', '12-15 — 01-16'], ['实习总结', '未开始', '01-19 — 01-23']].map(function (x) {
            return '<div class="list-item"><span class="tag ' + (x[1] === '已完成' ? 'ok' : 'line') + '">' + x[1] + '</span>' +
              '<div class="li-main"><div class="li-title">' + x[0] + '</div><div class="li-sub">' + x[2] + '</div></div></div>';
          }).join('') +
        '</div>' +
      '</div>' +
    '</div>' +

    '<div class="grid g-main" style="align-items:start">' +
      '<div class="panel">' +
        '<div class="panel-head"><h3>教育实习双选单位</h3><a class="btn ghost sm" href="#/gateway">双选管理</a></div>' +
        '<div class="panel-body tight"><table class="tbl">' +
          '<thead><tr><th>学校</th><th>盟市</th><th>类型</th><th>指导教师</th><th>特色方向</th></tr></thead><tbody>' +
          bases.map(function (b) {
            return '<tr><td><b style="font-weight:600">' + FL.esc(b.name) + '</b></td>' +
              '<td>' + b.county + '</td><td><span class="tag sm line">' + b.type + '</span></td>' +
              '<td class="num">' + b.teachers + '</td><td style="color:var(--muted)">' + b.focus + '</td></tr>';
          }).join('') +
        '</tbody></table></div>' +
      '</div>' +

      '<div class="panel">' +
        '<div class="panel-head"><h3>过程性评价</h3><span class="tag ok">88 分</span></div>' +
        '<div class="panel-body">' +
          [['师德表现', 92], ['教学准备', 86], ['课堂实施', 84], ['反思改进', 88]].map(function (r) {
            return '<div class="row" style="justify-content:space-between;padding:8px 0"><span>' + r[0] + '</span>' +
              '<div style="display:flex;align-items:center;gap:8px"><div class="bar-track" style="width:110px"><i class="ok" style="width:' + r[1] + '%"></i></div>' +
              '<b class="num">' + r[1] + '</b></div></div>';
          }).join('') +
        '</div>' +
      '</div>' +
    '</div>';
};

