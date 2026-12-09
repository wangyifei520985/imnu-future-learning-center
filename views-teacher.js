/* 视图 · 教师端 */

/* ============================================================ 教师工作台 */
FL.views['teacher/home'] = function () {
  var u = FL.data.user.teacher;
  var cs = FL.data.courses.filter(function (c) { return FL.data.myCourses.indexOf(c.id) > -1; });
  var pend = FL.data.submissions.filter(function (s) { return s.status === 'pending'; });
  var activeTab = FL.state.tbTab || 'prepare';
  var studentCount = FL.data.classes.reduce(function (n, k) { return n + k.n; }, 0);

  var tasks = [
    { t: '教育见习听课记录（第 6 周）', due: '2026-12-09 截止', course: '2023 级汉语言文学 3 / 4 班', state: '已提交 82 / 98', cover: 'assets/covers/265870010.jpg' },
    { t: '阅读教学设计 · 《背影》第 2 课时', due: '2026-12-10 截止', course: '2023 级汉语言文学 3 / 4 班', state: '已提交 94 / 98', cover: 'assets/covers/265863820.jpg' },
    { t: '教资综合素质 · 材料分析专项', due: '2026-12-12 截止', course: '2023 级汉语言文学 3 / 4 班', state: '已提交 76 / 98', cover: 'assets/covers/266072892.jpg' },
    { t: '微格教学试讲 · 10 分钟片段', due: '2026-12-15 截止', course: '2023 级汉语言文学 3 / 4 班', state: '进行中 41 / 98', cover: 'assets/covers/265947110.jpg' },
    { t: '三笔字训练 · 粉笔字 20 字', due: '2026-12-18 截止', course: '2023 级汉语言文学 3 / 4 班', state: '已提交 88 / 98', cover: 'assets/covers/267387971.jpg' },
    { t: '教育实习心得（第一阶段）', due: '2026-11-28 截止', course: '2023 级汉语言文学 3 / 4 班', state: '已完成 98 / 98', cover: 'assets/covers/266326028.jpg' }
  ];

  var apps = [
    ['课程教学', 'book', '#/teacher/courses'],
    ['智慧备课', 'edit', '#/teacher/prepare'],
    ['出题组卷', 'layers', '#/teacher/paper'],
    ['试卷批阅', 'flag', '#/teacher/grading'],
    ['题库建设', 'list', '#/teacher/bank'],
    ['考点关联', 'route', '#/teacher/coverage'],
    ['辅导进度', 'chart', '#/teacher/mentoring'],
    ['教学班管理', 'user', '#/teacher/classes'],
    ['课堂分析', 'target', '#/teacher/mentoring'],
    ['数字人速课', 'play', '#/teacher/prepare'],
    ['科研导航', 'spark', '#/teacher/research'],
    ['出题记录', 'doc', '#/teacher/paper']
  ];

  var chips = [
    ['教案生成', 'doc'], ['课件制作', 'grid'], ['出题组卷', 'layers'],
    ['批阅辅助', 'flag'], ['课堂分析', 'chart'], ['更多', 'spark']
  ];

  var radar = FL.chart({
    tooltip: {},
    radar: {
      center: ['50%', '54%'], radius: '62%',
      indicator: [
        { name: '教学设计', max: 100 }, { name: '课堂组织', max: 100 },
        { name: '数字教学', max: 100 }, { name: '学情分析', max: 100 },
        { name: '教研创新', max: 100 }, { name: '课程建设', max: 100 }
      ],
      axisName: { color: '#6b7d93', fontSize: 10 },
      splitLine: { lineStyle: { color: '#e6eef9' } },
      splitArea: { areaStyle: { color: ['#fbfdff', '#f4f8fd'] } },
      axisLine: { lineStyle: { color: '#e6eef9' } }
    },
    series: [{
      type: 'radar', symbolSize: 4,
      data: [{ value: [82, 78, 86, 74, 71, 88], name: '教学能力画像',
        lineStyle: { color: '#3b6fd4', width: 2 },
        itemStyle: { color: '#3b6fd4' },
        areaStyle: { color: 'rgba(59,111,212,.18)' } }]
    }]
  }, 250);

  return '<div class="wb">' +
      '<div class="wb-main">' +
        '<section class="wb-ai">' +
          '<div class="wb-ai-txt">' +
            '<h2>教研小助</h2>' +
            '<div class="wb-tabs">' +
              [['prepare', '教学备课'], ['class', '课堂运行'], ['mentor', '学情辅导'], ['research', '教研发展']].map(function (t) {
                return '<button class="wb-tab' + (activeTab === t[0] ? ' on' : '') + '" data-tbt="' + t[0] + '">' + t[1] + '</button>';
              }).join('') +
            '</div>' +
            '<div class="wb-chips">' +
              chips.map(function (c) {
                return '<button class="wb-chip" data-tbchip="' + c[0] + '">' + FL.icon(c[1]) + c[0] + '</button>';
              }).join('') +
            '</div>' +
            '<div class="wb-input">' +
              '<textarea placeholder="可以向我提出任何问题，例如：根据 3 班薄弱考点生成《学习心理》教学方案" aria-label="向教研小助提问"></textarea>' +
              '<div class="wb-input-b">' +
                '<button class="wb-think">' + FL.icon('spark') + '深度思考</button>' +
                '<div class="wb-input-tools">' +
                  '<button aria-label="上传图片">' + FL.icon('grid') + '</button>' +
                  '<button aria-label="上传文件">' + FL.icon('doc') + '</button>' +
                  '<button aria-label="语音输入">' + FL.icon('play') + '</button>' +
                  '<button class="wb-send" id="tbSend" aria-label="发送">' + FL.icon('arrow') + '</button>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<span class="wb-ai-mascot">' +
            '<img src="assets/mascot-shixiaozhu.png" alt="教研小助">' +
            '<em>教研小助</em>' +
          '</span>' +
        '</section>' +

        '<section class="wb-block">' +
          '<div class="wb-block-h"><h3>我发布的任务</h3><a href="#/teacher/tasks">查看任务完成情况' + FL.icon('arrow') + '</a></div>' +
          '<div class="wb-tasks">' +
            tasks.map(function (k) {
              return '<div class="wb-task">' +
                  '<span class="wb-task-thumb" style="background-image:url(\'' + k.cover + '\')"></span>' +
                  '<div class="wb-task-b">' +
                    '<b>' + FL.esc(k.t) + '</b>' +
                    '<span class="wb-task-meta">' +
                      '<i class="' + (k.state.indexOf('已完成') === 0 ? 'done' : 'todo') + '">' + k.state + '</i>' +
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
              ['常用', '最近使用', '教学管理'].map(function (t, i) {
                return '<button class="' + (i === 2 ? 'on' : '') + '">' + t + '</button>';
              }).join('') +
            '</div>' +
            '<a href="#/teacher/courses">更多' + FL.icon('arrow') + '</a>' +
          '</div>' +
          '<div class="wb-apps">' +
            apps.map(function (a, i) {
              return '<a class="wb-app" href="' + a[2] + '">' +
                  '<span class="wb-app-ico c' + (i % 6) + '">' + FL.icon(a[1]) + '</span>' +
                  '<b>' + a[0] + '</b></a>';
            }).join('') +
          '</div>' +
        '</section>' +
      '</div>' +

      '<aside class="wb-side">' +
        '<section class="wb-card">' +
          '<div class="wb-profile">' +
            '<span class="wb-avatar">' + FL.avatarHTML(u) + '</span>' +
            '<div><b>' + u.name + '</b>' +
              '<em>教育学院 ｜ 课程负责人</em>' +
              '<em>教育技术学 ｜ 副教授</em></div>' +
          '</div>' +
          '<div class="wb-nums">' +
            [['本学期课程', cs.length + ' 门'], ['教学班', FL.data.classes.length + ' 个'], ['覆盖学生', studentCount + ' 人'], ['待批阅', pend.length + ' 份']].map(function (n) {
              return '<div><em>' + n[0] + '</em><b>' + n[1] + '</b></div>';
            }).join('') +
          '</div>' +
          '<div class="wb-credit">' +
            '<div class="wb-credit-h"><span>课程建设进度</span><b>84%</b></div>' +
            '<div class="wb-credit-bar"><i style="width:84%"></i></div>' +
          '</div>' +
        '</section>' +

        '<section class="wb-card">' +
          '<div class="wb-card-h"><h3>教学能力画像</h3><a href="#/teacher/research">更多' + FL.icon('arrow') + '</a></div>' +
          '<div class="wb-radar">' + radar + '</div>' +
          '<div class="wb-ability">' +
            [['课程建设', 88], ['数字教学', 86], ['教学设计', 82], ['学情分析', 74]].map(function (a) {
              return '<div class="wb-ability-row"><span>' + a[0] + '</span>' +
                  '<i class="wb-ability-bar"><em style="width:' + a[1] + '%"></em></i>' +
                  '<b>' + a[1] + '%</b></div>';
            }).join('') +
          '</div>' +
        '</section>' +

        '<section class="wb-card wb-ai-analysis">' +
          '<div class="wb-card-h"><h3>AI 教学分析</h3><span class="tag line sm">3 个教学班</span></div>' +
          '<p class="wb-analysis-tip">近两轮教学数据显示，3 班在「学习心理」与「德育」相关考点上正确率偏低，建议在下周课堂中增加情境化练习。</p>' +
          '<div class="wb-weak-h">班级薄弱知识点</div>' +
          [['学习动机理论及其激发策略', 39, '《教育心理学》'],
           ['德育原则、德育方法与途径', 47, '《现代教育技术应用》'],
           ['课堂管理与偶发事件的处理', 59, '2023 级汉语言文学 3 班']].map(function (w, i) {
            return '<div class="wb-weak"><i class="wk' + i + '">' + (i + 1) + '</i>' +
                '<span>' + w[0] + '</span>' +
                '<b>掌握率 ' + w[1] + '%</b>' +
                '<u>' + w[2] + '</u></div>';
          }).join('') +
          '<div class="wb-weak-h">推荐教学动作</div>' +
          [['按薄弱考点生成第 12 周教案草稿', 'AI 教研 · 约 2 分钟', 'assets/covers/265870010.jpg', '#/teacher/prepare'],
           ['学习心理补题与考点映射', '题库任务 · 86 / 120 题', 'assets/covers/266072892.jpg', '#/teacher/bank'],
           ['班级学情对比与教学复盘', 'AI 分析 · 3 个教学班', 'assets/covers/265947110.jpg', '#/teacher/mentoring']].map(function (r) {
            return '<a class="wb-rec" href="' + r[3] + '">' +
                '<span class="wb-rec-thumb" style="background-image:url(\'' + r[2] + '\')"></span>' +
                '<span class="wb-rec-b"><b>' + r[0] + '</b><em>' + r[1] + '</em></span></a>';
          }).join('') +
        '</section>' +
      '</aside>' +
    '</div>';
};

FL.mount['teacher/home'] = function (root) {
  root.querySelectorAll('[data-tbt]').forEach(function (b) {
    b.addEventListener('click', function () {
      FL.state.tbTab = b.getAttribute('data-tbt');
      FL.render();
    });
  });
  root.querySelectorAll('[data-tbchip]').forEach(function (b) {
    b.addEventListener('click', function () { FL.toast('教研小助：' + b.getAttribute('data-tbchip') + '（演示）'); });
  });
  var send = document.getElementById('tbSend');
  send && send.addEventListener('click', function () {
    var ta = root.querySelector('.wb-input textarea');
    FL.toast(ta && ta.value.trim() ? '已发送给教研小助（演示）' : '请输入问题后再发送');
  });
};

/* ============================================================ 我发布的任务 · 完成情况 */
FL.views['teacher/tasks'] = function () {
  var rows = [
    { name: '教育见习听课记录（第 6 周）', type: '实践记录', cls: '2023 级汉语言文学 3 / 4 班', total: 98, submitted: 82, graded: 31, due: '2026-12-09', state: '进行中' },
    { name: '阅读教学设计 · 《背影》第 2 课时', type: '教学设计', cls: '2023 级汉语言文学 3 / 4 班', total: 98, submitted: 94, graded: 62, due: '2026-12-10', state: '待批阅' },
    { name: '教资综合素质 · 材料分析专项', type: '专项练习', cls: '2023 级汉语言文学 3 / 4 班', total: 98, submitted: 76, graded: 0, due: '2026-12-12', state: '待催办' },
    { name: '微格教学试讲 · 10 分钟片段', type: '实践任务', cls: '2023 级汉语言文学 3 / 4 班', total: 98, submitted: 41, graded: 0, due: '2026-12-15', state: '待催办' },
    { name: '三笔字训练 · 粉笔字 20 字', type: '技能训练', cls: '2023 级汉语言文学 3 / 4 班', total: 98, submitted: 88, graded: 88, due: '2026-12-18', state: '进行中' },
    { name: '教育实习心得（第一阶段）', type: '实习记录', cls: '2023 级汉语言文学 3 / 4 班', total: 98, submitted: 98, graded: 98, due: '2026-11-28', state: '已完成' }
  ];
  var submitted = rows.reduce(function (n, r) { return n + r.submitted; }, 0);
  var total = rows.reduce(function (n, r) { return n + r.total; }, 0);
  var rate = FL.pct(submitted, total);

  return '<div class="page-head">' +
      '<div><div class="eyebrow">教学管理 · 任务跟踪</div><h1>我发布的任务</h1></div>' +
      '<div class="head-actions"><a class="btn" href="#/teacher/home">' + FL.icon('home') + '返回工作台</a>' +
        '<button class="btn primary" id="nudgeAll">' + FL.icon('bell') + '催办未提交学生</button></div>' +
    '</div>' +

    '<div class="kpi-row" style="margin-bottom:16px">' +
      '<div class="kpi"><div class="k-label">已发布任务</div><div class="k-value">' + rows.length + '<small>项</small></div><div class="k-foot">覆盖 2 个教学班 · 98 名学生</div></div>' +
      '<div class="kpi"><div class="k-label">平均完成率</div><div class="k-value">' + rate + '<small>%</small></div><div class="k-foot">按已提交人数统计</div></div>' +
      '<div class="kpi"><div class="k-label">已截止</div><div class="k-value">2<small>项</small></div><div class="k-foot">1 项已完成，1 项待收尾</div></div>' +
      '<div class="kpi"><div class="k-label">待催办</div><div class="k-value">2<small>项</small></div><div class="k-foot">完成率低于 80%</div></div>' +
    '</div>' +

    '<div class="panel">' +
      '<div class="panel-head"><h3>任务完成情况</h3><span class="tag line">实时汇总</span></div>' +
      '<div class="panel-body tight"><table class="tbl">' +
        '<thead><tr><th>任务</th><th>类型</th><th>发布对象</th><th>已提交</th><th>完成率</th><th>已批阅</th><th>截止时间</th><th>状态</th></tr></thead><tbody>' +
        rows.map(function (r) {
          var p = FL.pct(r.submitted, r.total);
          var tone = p >= 80 ? 'ok' : p >= 60 ? 'warn' : 'bad';
          var tag = r.state === '已完成' ? 'ok' : r.state === '待催办' ? 'bad' : r.state === '待批阅' ? 'warn' : 'line';
          return '<tr>' +
            '<td><b style="font-weight:600">' + FL.esc(r.name) + '</b></td>' +
            '<td><span class="tag sm line">' + r.type + '</span></td>' +
            '<td style="color:var(--muted)">' + r.cls + '</td>' +
            '<td class="num">' + r.submitted + ' / ' + r.total + '</td>' +
            '<td><div style="display:flex;align-items:center;gap:8px"><div class="bar-track" style="width:90px"><i class="' + tone + '" style="width:' + p + '%"></i></div><span class="num">' + p + '%</span></div></td>' +
            '<td class="num">' + r.graded + ' / ' + r.submitted + '</td>' +
            '<td class="num" style="color:var(--muted)">' + r.due + '</td>' +
            '<td><span class="tag ' + tag + '">' + r.state + '</span></td>' +
          '</tr>';
        }).join('') +
      '</tbody></table></div>' +
    '</div>' +

    '<div class="grid g-main" style="margin-top:16px">' +
      '<div class="panel"><div class="panel-head"><h3>未提交提醒</h3><span class="tag bad">2 项需处理</span></div>' +
        '<div class="list">' +
          '<div class="list-item"><span class="tag bad">材料分析</span><div class="li-main"><div class="li-title">22 名学生尚未提交</div><div class="li-sub">截止 12 月 12 日 · 建议发送站内提醒</div></div></div>' +
          '<div class="list-item"><span class="tag bad">微格试讲</span><div class="li-main"><div class="li-title">57 名学生尚未提交</div><div class="li-sub">截止 12 月 15 日 · 可预约微格教室后提交</div></div></div>' +
        '</div>' +
      '</div>' +
      '<div class="panel"><div class="panel-head"><h3>批阅进度</h3><span class="tag line">教师任务</span></div>' +
        '<div class="panel-body">' +
          '<div class="row" style="justify-content:space-between;font-size:12.5px;padding:8px 0"><span>待批阅设计任务</span><b class="num">32 份</b></div>' +
          '<div class="row" style="justify-content:space-between;font-size:12.5px;padding:8px 0"><span>已批阅并反馈</span><b class="num">62 份</b></div>' +
          '<div class="row" style="justify-content:space-between;font-size:12.5px;padding:8px 0"><span>本周批阅完成率</span><b class="num">66%</b></div>' +
        '</div>' +
      '</div>' +
    '</div>';
};

FL.mount['teacher/tasks'] = function () {
  var nudge = document.getElementById('nudgeAll');
  nudge && nudge.addEventListener('click', function () {
    FL.toast('已向 79 名未提交学生发送提醒（演示）');
  });
};

/* ============================================================ 课程教学 */
FL.views['teacher/courses'] = function () {
  var cs = FL.data.courses.filter(function (c) { return FL.data.myCourses.indexOf(c.id) > -1; });
  return '<div class="page-head">' +
      '<div><div class="eyebrow">2026 秋季学期 · 第 11 教学周</div><h1>课程教学</h1></div>' +
      '<div class="head-actions"><a class="btn" href="#/teacher/coverage">' + FL.icon('grid') + '考证与课程关联</a>' +
        '<a class="btn primary" href="#/teacher/prepare">' + FL.icon('doc') + '开始备课</a></div>' +
    '</div>' + FL.courseTabs('courses') +

    '<div class="subtabs">' +
      '<a class="on" href="#/teacher/courses">教学概览</a>' +
      '<a href="#/teacher/prepare">智慧备课</a>' +
      '<a href="#/teacher/paper">出题</a>' +
      '<a href="#/teacher/grading">批阅</a>' +
      '<a href="#/teacher/bank">题库建设</a>' +
    '</div>' +
    '<div class="kpi-row" style="margin-bottom:16px">' +
      '<div class="kpi"><div class="k-label">本学期课程</div><div class="k-value">3<small>门</small></div><div class="k-foot">现代教育技术应用 · 人工智能与教育 · 教育心理学</div></div>' +
      '<div class="kpi"><div class="k-label">待批阅</div><div class="k-value">' + FL.data.submissions.filter(function (s) { return s.status === 'pending'; }).length + '<small>份</small></div><div class="k-foot"><span class="down">1 份</span> 超过 48 小时</div></div>' +
      '<div class="kpi"><div class="k-label">待补映射</div><div class="k-value">5<small>个考点</small></div><div class="k-foot">已列入题库建设任务</div></div>' +
      '<div class="kpi"><div class="k-label">本周课时</div><div class="k-value">12<small>节</small></div><div class="k-foot">含 2 节实践课</div></div>' +
    '</div>' +

    '<div class="grid g-main" style="margin-bottom:16px">' +
      '<div class="panel"><div class="panel-head"><h3>我教的课</h3><span class="tag line">2026 秋季</span></div>' +
        '<div class="panel-body tight"><table class="tbl"><thead><tr><th>课程</th><th>教学班</th><th>关联考点</th><th>运行</th><th></th></tr></thead><tbody>' +
          cs.map(function (c) {
            return '<tr><td><b style="font-weight:600">' + c.name + '</b><div style="font-size:11px;color:var(--faint)">' + c.type + '</div></td>' +
              '<td class="num">' + c.students + ' 人</td>' +
              '<td><div style="display:flex;align-items:center;gap:8px"><div class="bar-track" style="width:74px"><i class="' + (FL.pct(c.direct, c.points) > 65 ? 'ok' : 'warn') + '" style="width:' + FL.pct(c.direct, c.points) + '%"></i></div>' +
              '<span class="num">' + FL.pct(c.direct, c.points) + '%</span></div></td>' +
              '<td><span class="tag ok">' + c.state + '</span></td>' +
              '<td><a class="btn sm ghost" href="#/teacher/coverage">查看 →</a></td></tr>';
          }).join('') +
        '</tbody></table></div>' +
      '</div>' +
      '<div class="panel"><div class="panel-head"><h3>待处理</h3><span class="tag bad">2 项今日</span></div>' +
        '<div class="list">' +
          '<button class="list-item" data-todo="1"><span class="tag bad">批阅</span><div class="li-main">' +
            '<div class="li-title">《中国古代文学》阅读教学设计 · ' + FL.data.submissions.filter(function (s) { return s.status === 'pending'; }).length + ' 份待批</div><div class="li-sub">截止 11 月 17 日 · 已逾期 1 份</div></div></button>' +
          '<button class="list-item" data-todo="2"><span class="tag warn">映射</span><div class="li-main">' +
            '<div class="li-title">5 个考点待补充课程映射</div><div class="li-sub">学院审核前不改变覆盖度结论</div></div></button>' +
          '<button class="list-item" data-todo="3"><span class="tag">备课</span><div class="li-main">' +
            '<div class="li-title">第 12 周 · 学习心理 教案未提交</div><div class="li-sub">可直接由智慧备课生成草稿</div></div></button>' +
        '</div>' +
      '</div>' +
    '</div>' +

    '<div class="panel">' +
      '<div class="panel-head"><h3>课程建设与教师发展</h3><a class="btn ghost sm" href="#/teacher/research">科研导航</a></div>' +
      '<div class="panel-body"><div class="grid g-3">' +
        '<div><div style="font-size:12px;color:var(--muted);margin-bottom:8px">课程建设</div>' +
          '<div class="row" style="justify-content:space-between;font-size:12.5px;padding:6px 0"><span>《现代教育技术应用》智慧课程</span><span class="tag ok">已上线</span></div>' +
          '<div class="row" style="justify-content:space-between;font-size:12.5px;padding:6px 0"><span>知识图谱节点</span><span class="mono">1,284</span></div>' +
          '<div class="row" style="justify-content:space-between;font-size:12.5px;padding:6px 0"><span>题库已绑考点题目</span><span class="mono">2,146</span></div></div>' +
        '<div><div style="font-size:12px;color:var(--muted);margin-bottom:8px">教师发展</div>' +
          '<div class="row" style="justify-content:space-between;font-size:12.5px;padding:6px 0"><span>教学培训学时</span><span class="mono">36 / 40</span></div>' +
          '<div class="row" style="justify-content:space-between;font-size:12.5px;padding:6px 0"><span>教学学术成果</span><span class="mono">4 项</span></div>' +
          '<div class="row" style="justify-content:space-between;font-size:12.5px;padding:6px 0"><span>数字人速课</span><span class="tag line">未启用</span></div></div>' +
        '<div><div style="font-size:12px;color:var(--muted);margin-bottom:8px">学生反馈</div>' +
          '<div class="row" style="justify-content:space-between;font-size:12.5px;padding:6px 0"><span>课堂满意度</span><span class="mono">4.6 / 5</span></div>' +
          '<div class="row" style="justify-content:space-between;font-size:12.5px;padding:6px 0"><span>资源访问</span><span class="mono">2,140 次</span></div>' +
          '<div class="row" style="justify-content:space-between;font-size:12.5px;padding:6px 0"><span>待回复答疑</span><span class="tag warn">6 条</span></div></div>' +
      '</div></div>' +
    '</div>' +
    '<div style="margin-top:16px">' + FL.aiStrip('teacher') + '</div>';
};

FL.mount['teacher/courses'] = function (root) {
  root.querySelectorAll('[data-todo]').forEach(function (b) {
    b.addEventListener('click', function () {
      var k = b.getAttribute('data-todo');
      if (k === '2') { location.hash = '#/teacher/coverage'; return; }
      if (k === '3') { location.hash = '#/teacher/prepare'; return; }
      if (k === '1') { location.hash = '#/teacher/grading'; return; }
      FL.toast('已进入批阅工作台（演示）');
    });
  });
};

/* ============================================================ 智慧备课 */
FL.views['teacher/prepare'] = function () {
  return '<div class="page-head">' +
      '<div><div class="eyebrow">课程教学 · 备课</div><h1>智慧备课</h1></div>' +
      '<div class="head-actions"><button class="btn" id="loadDraft">' + FL.icon('clock') + '载入上次草稿</button></div>' +
    '</div>' + FL.courseTabs('prepare') +

    '<div class="grid g-side">' +
      '<div class="panel"><div class="panel-head"><h3>备课参数</h3></div><div class="panel-body">' +
        '<label style="font-size:12px;color:var(--muted);display:block;margin-bottom:6px">课程</label>' +
        '<select class="select" style="width:100%;height:36px;margin-bottom:14px" id="prepCourse">' +
          '<option>现代教育技术应用</option><option>人工智能与教育</option><option>教育心理学</option></select>' +
        '<label style="font-size:12px;color:var(--muted);display:block;margin-bottom:6px">章节</label>' +
        '<select class="select" style="width:100%;height:36px;margin-bottom:14px" id="prepChapter">' +
          '<option>第七章 德育原理</option><option>第四章 教学原则与教学方法</option><option>第五章 学习动机</option></select>' +
        '<label style="font-size:12px;color:var(--muted);display:block;margin-bottom:6px">参考</label>' +
        '<div class="stack" style="gap:8px;margin-bottom:16px">' +
          checkRow('本学期学情（薄弱考点）', true) + checkRow('本课程考点覆盖缺口', true) +
          checkRow('数字教材对应章节', true) + checkRow('虚拟仿真 / 技能操作', false) +
          checkRow('内蒙古本地教学案例', true) +
        '</div>' +
        '<label style="font-size:12px;color:var(--muted);display:block;margin-bottom:6px">课时</label>' +
        '<div class="row" style="gap:8px"><span class="tag line">理论 2 学时</span><span class="tag line">实践 0 学时</span></div>' +
        '<button class="btn primary" style="width:100%;margin-top:18px;height:38px" id="genBtn">' + FL.icon('spark') + '生成教案草稿</button>' +
      '</div></div>' +

      '<div class="panel"><div class="panel-head"><h3>教案草稿</h3><span class="tag warn" id="prepState">未生成</span></div>' +
        '<div class="panel-body" id="prepOut">' + emptyPrep() + '</div></div>' +
    '</div>';

  function checkRow(t, on) {
    return '<label style="display:flex;align-items:center;gap:8px;font-size:12.5px"><span class="task-check" aria-hidden="true" style="background:' + (on ? 'var(--jade)' : 'var(--card)') + ';border-color:' + (on ? 'var(--jade)' : 'var(--line-strong)') + '">' +
      '<span style="width:11px;height:11px;color:#fff;opacity:' + (on ? 1 : 0) + '">' + FL.icon('check') + '</span></span>' + t + '</label>';
  }
  function emptyPrep() {
    return '<div class="empty"><div class="e-mark">' + FL.icon('doc') + '</div>' +
      '<b>还没有生成内容</b><p>选择课程与章节后点击「生成教案草稿」。生成结果会标注对应的教师资格考试考点与覆盖依据。</p></div>';
  }
};

FL.mount['teacher/prepare'] = function (root) {
  var btn = document.getElementById('genBtn');
  var out = document.getElementById('prepOut');
  var state = document.getElementById('prepState');
  btn && btn.addEventListener('click', function () {
    state.textContent = '生成中';
    state.className = 'tag';
    out.innerHTML = '<div class="prep-loading"><div class="wave-dots"><i></i><i></i><i></i></div><div>正在读取课程图谱与学情…</div></div>';
    setTimeout(function () {
      state.textContent = '草稿 · 待确认';
      state.className = 'tag warn';
      out.innerHTML = '<div class="prep-out">' +
        '<h4>第七章 德育原则与德育方法（2 学时）</h4>' +
        '<div class="po-meta">现代教育技术应用 · 2023 级汉语言文学（师范）3 班 / 4 班 · 生成于 2026-11-16 15:20 · 依据课程图谱 v2.3</div>' +
        '<ol>' +
          '<li><b>导入（8 分钟）</b>：从「学生课堂上与老师发生对抗」的真实情境切入，请学生先判断问题出在哪个环节。' +
            '<span class="kp">对应考点：中学生品德发展的特点与规律</span></li>' +
          '<li><b>核心讲授（35 分钟）</b>：品德结构 → 知情意行 → 德育原则。重点讲清疏导原则、因材施教原则与教育影响一致原则的适用条件。' +
            '<span class="kp">对应考点：德育原则、德育方法与途径</span></li>' +
          '<li><b>对比辨析（20 分钟）</b>：用同一段班级冲突材料，分别从德育原则与课堂管理两条线索分析处理方式。' +
            '<span class="kp">对应考点：课堂管理与偶发事件的处理</span></li>' +
          '<li><b>课堂练习（18 分钟）</b>：8 道材料分析题，来自题库中该考点下正确率最低的题目。' +
            '<span class="kp">依据：本班该考点正确率 28%，为全年级最低三项之一</span></li>' +
          '<li><b>小结与作业（9 分钟）</b>：布置 1 份德育案例评析，要求写出所用原则、依据与改进建议。</li>' +
        '</ol>' +
        '<div class="src" style="margin-top:14px"><b>内蒙古本地教学案例</b>某牧区教学点一名留守儿童因长期缺少陪伴，课堂注意力涣散、与同学冲突增多。' +
        '课堂用它同时训练三件事：留守儿童的心理支持、家校沟通的策略、以及德育原则在真实班级中的落地。</div>' +
        '<div class="src" style="margin-top:18px"><b>学情依据</b>2023 级汉语言文学（师范）3 班在「中学生品德发展的特点与规律」上的正确率为 28%（年级均值 46%）；该考点当前在《现代教育技术应用》中未被直接覆盖。</div>' +
        '<div class="row" style="margin-top:18px;gap:8px;flex-wrap:wrap">' +
          '<button class="btn primary" id="acceptPrep">采纳为课程教案</button>' +
          '<button class="btn" id="addKp">补充考点映射</button>' +
          '<button class="btn ghost" id="regen">重新生成</button>' +
        '</div>' +
      '</div>';
      var acc = document.getElementById('acceptPrep');
      acc && acc.addEventListener('click', function () { FL.toast('已提交，待课程负责人确认后进入课程'); });
      var ak = document.getElementById('addKp');
      ak && ak.addEventListener('click', function () { location.hash = '#/teacher/coverage'; });
      var rg = document.getElementById('regen');
      rg && rg.addEventListener('click', function () { btn.click(); });
    }, 900);
  });
  var ld = document.getElementById('loadDraft');
  ld && ld.addEventListener('click', function () { FL.toast('已载入 11 月 12 日草稿（演示）'); });
};

/* ============================================================ 考证与课程关联 */
FL.views['teacher/coverage'] = function () {
  var c = FL.course();
  var none = c.none;
  var linked = FL.data.points.filter(function (p) {
    return (p.courses || []).indexOf(c.name) > -1;
  });
  var uncovered = FL.data.uncovered;

  return '<div class="page-head">' +
      '<div><div class="eyebrow">考证与课程关联</div><h1>考证与课程关联看板</h1></div>' +
      '<div class="head-actions">' +
        '<select class="select" id="covCourse" aria-label="选择课程">' +
          FL.data.courses.map(function (x) {
            return '<option value="' + x.id + '"' + (x.id === c.id ? ' selected' : '') + '>' + x.name + '</option>';
          }).join('') +
        '</select>' +
        '<button class="btn primary" id="submitCov">' + FL.icon('check') + '提交映射变更</button>' +
      '</div>' +
    '</div>' +

    '<div class="kpi-row" style="margin-bottom:16px">' +
      '<div class="kpi"><div class="k-label">关联考点</div><div class="k-value">' + c.points + '<small>个</small></div><div class="k-foot">中学教师资格</div></div>' +
      '<div class="kpi"><div class="k-label">直接关联</div><div class="k-value">' + c.direct + '<small>个</small></div><div class="k-foot">课程章节直接讲授</div></div>' +
      '<div class="kpi"><div class="k-label">间接关联</div><div class="k-value">' + c.indirect + '<small>个</small></div><div class="k-foot">作为前置或支撑知识</div></div>' +
      '<div class="kpi"><div class="k-label">待补映射</div><div class="k-value" style="color:var(--s-bad)">' + none + '<small>个</small></div><div class="k-foot">尚未建立考点—知识点关系</div></div>' +
    '</div>' +

    '<div class="grid g-main" style="margin-bottom:16px">' +
      '<div class="panel"><div class="panel-head"><h3>考点—知识点—课程内容</h3>' +
        '<span class="tag line">' + linked.length + ' 条链路样本</span></div>' +
        '<div class="panel-body tight">' +
          (linked.length ? '<table class="tbl"><thead><tr><th>考点</th><th>知识点</th><th>课程内容</th><th>关系</th></tr></thead><tbody>' +
            linked.slice(0, 8).map(function (p) {
              return '<tr><td><b style="font-weight:600">' + FL.esc(p.name) + '</b></td>' +
                '<td style="color:var(--muted)">' + FL.esc(p.chapter) + '</td>' +
                '<td>' + FL.esc(c.name) + ' · ' + FL.esc(p.module) + '</td>' +
                '<td><span class="tag ' + (p.status === 'bad' ? 'warn' : 'ok') + ' sm">直接</span></td></tr>';
            }).join('') +
          '</tbody></table>' : '<div class="empty"><b>本课程尚未建立考点链路</b></div>') +
        '</div>' +
      '</div>' +
      '<div class="panel"><div class="panel-head"><h3>关联结构</h3><span class="tag line">' + c.name + '</span></div>' +
        '<div class="panel-body">' +
          FL.covBar(c.direct, c.indirect, none) + FL.covLegend(c.direct, c.indirect, none) +
          '<div class="stack" style="gap:10px;margin-top:18px;border-top:1px solid var(--line);padding-top:16px">' +
            rowKV('所属专业', c.college) + rowKV('课程类型', c.type) + rowKV('关联考试', '中学教师资格') +
            rowKV('已建链路', c.direct + c.indirect + ' 条') + rowKV('待补链路', none + ' 条') +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>' +

    '<div class="panel">' +
      '<div class="panel-head"><h3>待补映射考点<span class="sub">' + uncovered.length + ' 项</span></h3>' +
        '<span class="tag warn">可由课程组补充</span></div>' +
      '<div class="panel-body tight">' +
        (uncovered.length ? '<table class="tbl"><thead><tr><th>考点</th><th>模块</th><th>缺口原因</th><th>影响学生</th><th>优先级</th><th></th></tr></thead><tbody>' +
          uncovered.map(function (u) {
            return '<tr><td><b style="font-weight:600">' + FL.esc(u.name) + '</b></td><td>' + u.module + '</td>' +
              '<td style="color:var(--muted)">' + u.reason + '</td><td class="num">' + u.students + '</td>' +
              '<td><span class="tag ' + (u.imp === '高' ? 'bad' : u.imp === '中' ? 'warn' : 'none') + '">' + u.imp + '</span></td>' +
              '<td><button class="btn sm" data-map="' + FL.esc(u.name) + '">建立映射</button></td></tr>';
          }).join('') + '</tbody></table>'
          : '<div class="empty"><b>本课程考点链路已全部建立</b></div>') +
      '</div>' +
    '</div>';

  function rowKV(k, v) {
    return '<div class="row" style="justify-content:space-between;font-size:12.5px"><span style="color:var(--muted)">' + k + '</span><span>' + v + '</span></div>';
  }
};

FL.mount['teacher/coverage'] = function (root) {
  var sel = document.getElementById('covCourse');
  sel && sel.addEventListener('change', function () {
    FL.state.coverageCourse = sel.value;
    FL.render();
  });
  root.querySelectorAll('[data-map]').forEach(function (b) {
    b.addEventListener('click', function () {
      FL.modal({
        eyebrow: '建立映射',
        title: b.getAttribute('data-map'),
        body: '<div class="src" style="margin-top:0"><b>课程</b>' + FL.course().name + '</div>' +
          '<div class="form-grid" style="margin-top:14px">' +
            '<div class="field"><label>知识点</label><select class="select"><option>现代教育技术应用 · 第 7 章 德育原理</option><option>现代教育技术应用 · 第 4 章 教学原则</option><option>教育心理学 · 第 5 章 学习动机</option></select></div>' +
            '<div class="field"><label>关系类型</label><select class="select"><option>直接覆盖</option><option>间接覆盖</option></select></div>' +
          '</div>' +
          '<div class="field" style="margin-top:14px"><label>依据说明</label><textarea class="comment">第 3 节 诊断与危险分层（教材 P.186—P.194）</textarea></div>',
        foot: '<button class="btn" data-close>取消</button><button class="btn primary" id="mapOk">提交映射</button>'
      });
      var ok = document.getElementById('mapOk');
      ok && ok.addEventListener('click', function () { FL._modalClose(); FL.toast('已提交映射，等待学院审核'); });
    });
  });
  var sc = document.getElementById('submitCov');
  sc && sc.addEventListener('click', function () { FL.toast('映射变更已提交，学院审核后同步到证书图谱'); });
};

/* ============================================================ 学情分析 */
/* ============================================================ 辅导考证进度 */
FL.views['teacher/mentoring'] = function () {
  var cid = FL.state.classId || 'k1';
  var k = FL.data.classes.filter(function (x) { return x.id === cid; })[0];
  var dist = FL.data.dist;
  var maxN = Math.max.apply(null, dist.map(function (d) { return d.n; }));
  var mentees = FL.data.mentees;
  var total = mentees.length;
  var risk = mentees.filter(function (m) { return m.risk !== 'ok'; });
  var avg = Math.round(mentees.reduce(function (a, m) { return a + m.score; }, 0) / total);
  var signed = mentees.filter(function (m) { return m.signed === '已报名'; }).length;

  return '<div class="page-head">' +
      '<div><div class="eyebrow">辅导考证</div><h1>辅导学生考证进度</h1></div>' +
      '<div class="head-actions"><select class="select" id="classSel" aria-label="选择教学班">' +
        FL.data.classes.map(function (x) {
          return '<option value="' + x.id + '"' + (x.id === cid ? ' selected' : '') + '>' + x.name + '</option>';
        }).join('') + '</select>' +
        '<button class="btn primary" id="coachPlan">' + FL.icon('flag') + '生成辅导计划</button></div>' +
    '</div>' +

    '<div class="kpi-row" style="margin-bottom:16px">' +
      '<div class="kpi"><div class="k-label">已报名</div><div class="k-value">' + signed + '<small>/ ' + total + ' 人</small></div><div class="k-foot">未报名 ' + (total - signed) + ' 人</div></div>' +
      '<div class="kpi"><div class="k-label">模考平均分</div><div class="k-value">' + avg + '<small>分</small></div><div class="k-foot"><span class="up">' + k.trend + '</span> 较上次</div></div>' +
      '<div class="kpi"><div class="k-label">及格率（360 分线）</div><div class="k-value">' + k.pass + '<small>%</small></div><div class="k-foot">' + Math.round(k.n * k.pass / 100) + ' / ' + k.n + ' 人</div></div>' +
      '<div class="kpi"><div class="k-label">需重点关注</div><div class="k-value" style="color:var(--s-bad)">' + risk.length + '<small>人</small></div><div class="k-foot">未报名或薄弱考点 > 70</div></div>' +
    '</div>' +

    '<div class="grid g-main" style="margin-bottom:16px">' +
      '<div class="panel"><div class="panel-head"><h3>成绩分布</h3><span class="tag line">' + k.name + '</span></div>' +
        '<div class="panel-body">' +
          '<div style="display:flex;align-items:flex-end;gap:18px;height:200px;padding:10px 6px 0">' +
            dist.map(function (d) {
              var h = Math.max(6, d.n / maxN * 160);
              var bad = d.band === '60 以下';
              return '<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:8px;justify-content:flex-end">' +
                '<span class="mono" style="font-size:12px">' + d.n + '</span>' +
                '<div style="width:100%;height:' + h + 'px;background:' + (bad ? 'var(--s-bad)' : 'var(--indigo)') + ';opacity:' + (bad ? 0.85 : 0.82) + '"></div>' +
                '<span style="font-size:10.5px;color:var(--faint);white-space:nowrap">' + d.band + '</span></div>';
            }).join('') +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="panel"><div class="panel-head"><h3>重点关注</h3><span class="tag bad">' + risk.length + ' 人</span></div>' +
        '<div class="list">' +
          risk.map(function (m) {
            return '<button class="list-item" data-coach="' + m.name + '">' +
              '<span class="tag ' + (m.risk === 'bad' ? 'bad' : 'warn') + '">' + (m.risk === 'bad' ? '高风险' : '关注') + '</span>' +
              '<div class="li-main"><div class="li-title">' + m.name + ' · ' + m.exam + '</div>' +
                '<div class="li-sub">' + (m.signed === '未报名' ? '未报名' : '模考 ' + m.score) + ' · 薄弱 ' + m.weak + ' 个考点</div></div>' +
              '<span class="li-val">辅导 →</span></button>';
          }).join('') +
        '</div>' +
        '<div class="panel-body"><button class="btn" style="width:100%" id="toMentorPlan">按薄弱考点推送复习计划</button></div>' +
      '</div>' +
    '</div>' +

    '<div class="panel"><div class="panel-head"><h3>学生考证进度<span class="sub">仅本教学班 · 学号脱敏</span></h3>' +
      '<span class="tag line">' + total + ' 人</span></div>' +
      '<div class="panel-body tight"><div class="tbl-scroll"><table class="tbl">' +
        '<thead><tr><th>学生</th><th>学号</th><th>考试类别</th><th>报名</th><th>模考成绩</th><th>已掌握</th><th>薄弱考点</th><th>最近学习</th><th></th></tr></thead><tbody>' +
        mentees.map(function (m) {
          return '<tr><td><b style="font-weight:600">' + m.name + '</b></td><td class="num">' + m.no + '</td>' +
            '<td>' + m.exam + '</td>' +
            '<td><span class="tag ' + (m.signed === '已报名' ? 'ok' : 'warn') + ' sm">' + m.signed + '</span></td>' +
            '<td class="num">' + m.score + '</td><td class="num">' + m.mastered + '</td>' +
            '<td><div style="display:flex;align-items:center;gap:8px"><div class="bar-track" style="width:56px"><i class="' + (m.weak > 70 ? 'bad' : m.weak > 55 ? 'warn' : 'ok') + '" style="width:' + Math.min(100, m.weak) + '%"></i></div>' +
              '<span class="mono" style="font-size:11.5px">' + m.weak + '</span></div></td>' +
            '<td style="color:var(--muted)">' + m.last + '</td>' +
            '<td><button class="btn sm ghost" data-coach="' + m.name + '">辅导</button></td></tr>';
        }).join('') +
      '</tbody></table></div></div>' +
    '</div>';
};

FL.mount['teacher/mentoring'] = function (root) {
  var sel = document.getElementById('classSel');
  sel && sel.addEventListener('change', function () {
    FL.state.classId = sel.value;
    FL.render();
  });
  function coach(name) {
    var m = FL.data.mentees.filter(function (x) { return x.name === name; })[0];
    FL.modal({
      eyebrow: '个别辅导',
      title: m.name + ' · ' + m.exam,
      body: '<dl class="kv"><dt>报名状态</dt><dd>' + m.signed + '</dd>' +
        '<dt>最近模考</dt><dd>' + m.score + ' / 600</dd>' +
        '<dt>已掌握考点</dt><dd>' + m.mastered + ' 个</dd>' +
        '<dt>薄弱考点</dt><dd>' + m.weak + ' 个 · 集中在学习心理与德育</dd>' +
        '<dt>最近学习</dt><dd>' + m.last + '</dd></dl>' +
        '<div class="src"><b>辅导建议</b>推送「学习心理 12 个薄弱考点」专项练习；本周内完成 1 次模考；' +
        (m.signed === '未报名' ? '提醒考试报名截止时间。' : '按周跟踪正确率变化。') + '</div>',
      foot: '<button class="btn" data-close>取消</button><button class="btn primary" id="coachOk">发送辅导任务</button>'
    });
    var ok = document.getElementById('coachOk');
    ok && ok.addEventListener('click', function () { FL._modalClose(); FL.toast('已推送辅导任务，学生端同步生成待办'); });
  }
  root.querySelectorAll('[data-coach]').forEach(function (b) {
    b.addEventListener('click', function () { coach(b.getAttribute('data-coach')); });
  });
  var cp = document.getElementById('coachPlan');
  cp && cp.addEventListener('click', function () { FL.toast('已按班级薄弱考点生成 4 周辅导计划（演示）'); });
  var tp = document.getElementById('toMentorPlan');
  tp && tp.addEventListener('click', function () { FL.toast('已向 ' + FL.data.mentees.length + ' 名学生推送复习计划'); });
};

/* ============================================================ 教学班管理 */
FL.views['teacher/classes'] = function () {
  var cid = FL.state.classId || 'k1';
  var classes = FL.data.classes;
  var k = classes.filter(function (x) { return x.id === cid; })[0] || classes[0];
  return '<div class="page-head">' +
      '<div><div class="eyebrow">教学班</div><h1>教学班管理</h1></div>' +
      '<div class="head-actions"><button class="btn primary" id="newClass">' + FL.icon('plus') + '新建教学班</button></div>' +
    '</div>' +

    '<div class="grid g-side">' +
      '<div class="panel"><div class="panel-head"><h3>我的教学班</h3><span class="tag line">' + classes.length + ' 个</span></div>' +
        '<div class="list">' +
          classes.map(function (c) {
            return '<button class="list-item' + (c.id === k.id ? ' on' : '') + '" data-cls="' + c.id + '">' +
              '<div class="li-main"><div class="li-title">' + c.name + '</div>' +
                '<div class="li-sub">现代教育技术应用 · ' + c.n + ' 人</div></div>' +
              '<span class="tag ' + (c.pass >= 70 ? 'ok' : 'warn') + ' sm">' + c.pass + '%</span></button>';
          }).join('') +
        '</div>' +
      '</div>' +

      '<div class="stack">' +
        '<div class="panel"><div class="panel-head"><h3>' + k.name + '</h3>' +
          '<span class="tag ok">现代教育技术应用</span></div>' +
          '<div class="panel-body">' +
            '<div class="kpi-row" style="grid-template-columns:repeat(2,1fr)">' +
              clsKpi('学生人数', k.n + ' 人', '含 2 名重修') +
              clsKpi('模考均分', k.avg + ' 分', '较上次 ' + k.trend) +
              clsKpi('及格率', k.pass + '%', '360 分线') +
              clsKpi('最薄弱考点', '', k.top) +
            '</div>' +
            '<div class="row" style="gap:8px;margin-top:18px;border-top:1px solid var(--line);padding-top:16px">' +
              '<button class="btn" id="roster">' + FL.icon('list') + '名单与分组</button>' +
              '<button class="btn" id="importRoster">导入名单</button>' +
              '<a class="btn" href="#/teacher/mentoring">考证进度</a>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="panel"><div class="panel-head"><h3>班级运行</h3><span class="tag line">第 11 教学周</span></div>' +
          '<div class="panel-body">' +
            ['到课率 92.4%', '作业提交率 88.6%', '资源访问 1,842 次', '待批阅 4 份'].map(function (t) {
              return '<div class="row" style="justify-content:space-between;font-size:12.5px;padding:7px 0">' +
                '<span style="color:var(--muted)">' + t.split(' ')[0] + '</span><span class="mono">' + t.split(' ').slice(1).join(' ') + '</span></div>';
            }).join('') +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';

  function clsKpi(label, val, foot) {
    return '<div class="kpi"><div class="k-label">' + label + '</div>' +
      '<div class="k-value" style="font-size:' + (val ? '24px' : '14px') + ';line-height:1.4">' + (val || foot) + '</div>' +
      '<div class="k-foot">' + (val ? foot : '本班正确率低于年级均值') + '</div></div>';
  }
};

FL.mount['teacher/classes'] = function (root) {
  root.querySelectorAll('[data-cls]').forEach(function (b) {
    b.addEventListener('click', function () {
      FL.state.classId = b.getAttribute('data-cls');
      FL.render();
    });
  });
  var nc = document.getElementById('newClass');
  nc && nc.addEventListener('click', function () {
    FL.modal({
      eyebrow: '新建教学班',
      title: '新建教学班',
      body: '<div class="form-grid">' +
          '<div class="field"><label>课程</label><select class="select"><option>现代教育技术应用</option><option>人工智能与教育</option><option>教育心理学</option></select></div>' +
          '<div class="field"><label>学期</label><select class="select"><option>2026 秋季</option><option>2027 春季</option></select></div>' +
        '</div>' +
        '<div class="field" style="margin-top:14px"><label>班级名称</label><input class="input" value="2024 级汉语言文学（师范）1 班"></div>',
      foot: '<button class="btn" data-close>取消</button><button class="btn primary" id="newClassOk">创建</button>'
    });
    var ok = document.getElementById('newClassOk');
    ok && ok.addEventListener('click', function () { FL._modalClose(); FL.toast('教学班已创建（演示）'); });
  });
  var rs = document.getElementById('roster');
  rs && rs.addEventListener('click', function () { FL.toast('打开名单与分组（演示）'); });
  var ir = document.getElementById('importRoster');
  ir && ir.addEventListener('click', function () { FL.toast('支持从教务系统或 Excel 导入名单（演示）'); });
};

/* ============================================================ 题库建设 */
FL.views['teacher/bank'] = function () {
  var banks = FL.data.banks;
  var total = banks.reduce(function (a, b) { return a + b.total; }, 0);
  var bound = banks.reduce(function (a, b) { return a + b.bound; }, 0);
  var added = banks.reduce(function (a, b) { return a + b.added; }, 0);
  var unbound = total - bound;
  var types = FL.data.bankTypes;
  var maxType = Math.max.apply(null, types.map(function (t) { return Math.max(t.n, t.need); }));

  return '<div class="page-head">' +
      '<div><div class="eyebrow">课程教学 · 题库建设</div><h1>题库建设工作台</h1></div>' +
      '<div class="head-actions">' +
        '<button class="btn" id="importQ">导入题目</button>' +
        '<button class="btn" id="batchBind">' + FL.icon('grid') + '批量绑定考点</button>' +
        '<button class="btn primary" id="submitBank">' + FL.icon('check') + '提交送审</button>' +
      '</div>' +
    '</div>' + FL.courseTabs('bank') +

    '<div class="kpi-row" style="margin-bottom:16px">' +
      '<div class="kpi"><div class="k-label">题库总量</div><div class="k-value">' + total.toLocaleString() + '<small>题</small></div><div class="k-foot">覆盖四类教师资格考试</div></div>' +
      '<div class="kpi"><div class="k-label">已绑考点</div><div class="k-value">' + bound.toLocaleString() + '<small>题</small></div><div class="k-foot">绑定率 ' + FL.pct(bound, total) + '%</div></div>' +
      '<div class="kpi"><div class="k-label">未绑考点</div><div class="k-value" style="color:var(--s-bad)">' + unbound + '<small>题</small></div><div class="k-foot">不可进入模考抽题</div></div>' +
      '<div class="kpi"><div class="k-label">本年度新增</div><div class="k-value">' + added.toLocaleString() + '<small>题</small></div><div class="k-foot">按 2026 版考纲补充</div></div>' +
    '</div>' +

    '<div class="panel" style="margin-bottom:16px">' +
      '<div class="panel-head"><h3>分考试题库</h3><span class="tag line">四类考试</span></div>' +
      '<div class="panel-body tight"><table class="tbl">' +
        '<thead><tr><th>考试类别</th><th>题量</th><th>已绑考点</th><th>未绑</th><th>本年新增</th><th>最近更新</th><th></th></tr></thead><tbody>' +
        banks.map(function (b, i) {
          return '<tr><td><b style="font-weight:600">' + b.exam + '</b>' +
              '<div style="font-size:11px;color:var(--faint)">' + b.owner + '</div></td>' +
            '<td class="num">' + b.total.toLocaleString() + '</td>' +
            '<td class="num">' + b.bound.toLocaleString() + '</td>' +
            '<td class="num" style="color:' + (b.total - b.bound > 150 ? 'var(--s-bad)' : 'var(--muted)') + '">' + (b.total - b.bound) + '</td>' +
            '<td class="num">+' + b.added + '</td><td style="color:var(--muted)">' + b.update + '</td>' +
            '<td><button class="btn sm ghost" data-bank="' + i + '">绑定</button></td></tr>';
        }).join('') +
      '</tbody></table></div>' +
    '</div>' +

    '<div class="grid g-main" style="margin-bottom:16px">' +
      '<div class="panel"><div class="panel-head"><h3>题型结构</h3><span class="tag line">四类考试合计</span></div>' +
        '<div class="panel-body">' + FL.barChart(types.map(function (t) {
          var p = FL.pct(t.n, maxType);
          return { name: t.type, sub: t.n.toLocaleString() + ' / 需求 ' + t.need.toLocaleString(),
            val: p, tone: t.n >= t.need ? 'ok' : 'warn',
            text: t.n >= t.need ? '达标' : '缺 ' + (t.need - t.n) };
        }), { height: types.length * 42 + 6 }) + '</div>' +
      '</div>' +
      '<div class="panel"><div class="panel-head"><h3>建设任务</h3><span class="tag warn">' + FL.data.bankTasks.length + ' 项进行中</span></div>' +
        '<div class="list">' +
          FL.data.bankTasks.map(function (t) {
            return '<div class="list-item"><div class="li-main">' +
                '<div class="li-title">' + FL.esc(t.title) + '</div>' +
                '<div class="li-sub">' + t.owner + ' · 截止 ' + t.due + '</div>' +
                '<div class="bar-track" style="margin-top:8px"><i class="' + (t.state === '待审核' ? 'ok' : 'warn') + '" style="width:' + FL.pct(t.done, t.total) + '%"></i></div>' +
              '</div><span class="tag ' + (t.state === '待审核' ? 'ok' : 'line') + '">' + t.state + '</span></div>';
          }).join('') +
        '</div>' +
      '</div>' +
    '</div>' +

    '<div class="panel"><div class="panel-head"><h3>未绑考点题目</h3><span class="tag bad">' + unbound + ' 题</span></div>' +
      '<div class="panel-body tight"><table class="tbl">' +
        '<thead><tr><th>题号</th><th>题干摘要</th><th>题型</th><th>所属考试</th><th>建议考点</th><th></th></tr></thead><tbody>' +
        [['C-2026-4812', '李老师先引导学生回顾旧知再讲解新概念…', 'A2', '中学教资', '教学过程的基本规律'],
         ['K-2026-2761', '学生总把失败归因于「能力不足」，易导致…', 'A2', '中学教资', '学习动机理论及其激发策略'],
         ['G-2026-1903', '德育工作中「一把钥匙开一把锁」体现…', 'A3', '中学教资', '德育原则、德育方法与途径'],
         ['N-2026-2884', '教师发现学生遭受家庭暴力，应首先…', 'A2', '中学教资', '未成年人保护法中的学校保护']].map(function (r) {
          return '<tr><td class="num">' + r[0] + '</td><td>' + r[1] + '</td>' +
            '<td><span class="tag sm line">' + r[2] + '</span></td><td>' + r[3] + '</td>' +
            '<td style="color:var(--muted)">' + r[4] + '</td>' +
            '<td><button class="btn sm" data-bind="' + r[0] + '">绑定</button></td></tr>';
        }).join('') +
      '</tbody></table></div>' +
    '</div>';
};

FL.mount['teacher/bank'] = function (root) {
  function bindModal(no) {
    FL.modal({
      eyebrow: '绑定考点',
      title: '题目 ' + no,
      body: '<div class="form-grid">' +
          '<div class="field"><label>证书图谱考点</label><select class="select"><option>教学过程的基本规律</option><option>学习动机理论及其激发策略</option><option>德育原则、德育方法与途径</option></select></div>' +
          '<div class="field"><label>知识点</label><select class="select"><option>现代教育技术应用 · 第 3 章 教学过程</option><option>教育心理学 · 第 5 章 学习动机</option></select></div>' +
        '</div>',
      foot: '<button class="btn" data-close>取消</button><button class="btn primary" id="bindOk">确认绑定</button>'
    });
    var ok = document.getElementById('bindOk');
    ok && ok.addEventListener('click', function () { FL._modalClose(); FL.toast('已绑定考点（演示）'); });
  }
  root.querySelectorAll('[data-bind]').forEach(function (b) {
    b.addEventListener('click', function () { bindModal(b.getAttribute('data-bind')); });
  });
  root.querySelectorAll('[data-bank]').forEach(function (b) {
    b.addEventListener('click', function () {
      var bank = FL.data.banks[+b.getAttribute('data-bank')];
      FL.modal({
        eyebrow: '批量绑定',
        title: bank.exam,
        body: '<dl class="kv"><dt>题量</dt><dd>' + bank.total.toLocaleString() + ' 题</dd>' +
          '<dt>未绑</dt><dd>' + (bank.total - bank.bound) + ' 题</dd><dt>责任单位</dt><dd>' + bank.owner + '</dd></dl>' +
          '<div class="field" style="margin-top:14px"><label>绑定方式</label><select class="select">' +
          '<option>按章节批量绑定到考点</option><option>按知识点自动匹配</option><option>Excel 导入绑定关系</option></select></div>',
        foot: '<button class="btn" data-close>取消</button><button class="btn primary" id="batchOk">开始绑定</button>'
      });
      var ok = document.getElementById('batchOk');
      ok && ok.addEventListener('click', function () { FL._modalClose(); FL.toast('已创建批量绑定任务（演示）'); });
    });
  });
  var iq = document.getElementById('importQ');
  iq && iq.addEventListener('click', function () { FL.toast('支持 Word / Excel / 题库包导入（演示）'); });
  var bb = document.getElementById('batchBind');
  bb && bb.addEventListener('click', function () { bindModal('批量'); });
  var sb = document.getElementById('submitBank');
  sb && sb.addEventListener('click', function () { FL.toast('已提交学院与教务处审核（演示）'); });
};

/* ============================================================ 我的科研 */
FL.views['teacher/research'] = function () {
  return '<div class="page-head">' +
      '<div><div class="eyebrow">科研反哺教学</div><h1>科研导航</h1></div>' +
      '<div class="head-actions"><a class="btn primary" href="' + FL.researchUrl + '" target="_blank" rel="noopener">' + FL.icon('arrow') + '进入科研导航平台</a></div>' +
    '</div>' +

    '<div class="grid g-main" style="margin-bottom:16px">' +
      '<div class="panel"><div class="panel-head"><h3>在研项目</h3><span class="tag ok">2 项在研</span></div>' +
        '<div class="list">' +
          '<div class="list-item"><div class="li-main"><div class="li-title">民族地区中小学教师专业发展路径研究</div>' +
            '<div class="li-sub">自治区教育科学规划课题 · 2026—2028 · 主持</div></div><span class="tag line">进行中</span></div>' +
          '<div class="list-item"><div class="li-main"><div class="li-title">基于知识图谱的现代教育技术应用课程考点覆盖评价</div>' +
            '<div class="li-sub">校级教学改革项目 · 2026—2027 · 主持</div></div><span class="tag line">进行中</span></div>' +
        '</div>' +
      '</div>' +
      '<div class="panel"><div class="panel-head"><h3>教学学术</h3></div><div class="panel-body">' +
        '<div class="row" style="justify-content:space-between;font-size:12.5px;padding:7px 0"><span>教学论文</span><span class="mono">4 篇</span></div>' +
        '<div class="row" style="justify-content:space-between;font-size:12.5px;padding:7px 0"><span>教改项目</span><span class="mono">2 项</span></div>' +
        '<div class="row" style="justify-content:space-between;font-size:12.5px;padding:7px 0"><span>教学案例入库</span><span class="mono">9 个</span></div>' +
        '<div class="row" style="justify-content:space-between;font-size:12.5px;padding:7px 0"><span>指导本科生科研</span><span class="mono">6 人</span></div>' +
      '</div></div>' +
    '</div>' +

    '<div class="panel"><div class="panel-head"><h3>科研与课堂的交叉</h3><span class="tag">按所授课程关联</span></div>' +
      '<div class="panel-body tight"><table class="tbl"><thead><tr><th>研究方向</th><th>关联课程</th><th>关联考点</th><th>可转化为</th><th></th></tr></thead><tbody>' +
        '<tr><td>民族地区教师专业发展</td><td>教师口语艺术</td><td>教师职业角色的转变与专业发展</td><td>教学案例 · 课堂数据</td><td><button class="btn sm ghost" data-case="1">登记案例</button></td></tr>' +
        '<tr><td>学习动机干预研究</td><td>教育心理学</td><td>学习动机理论及其激发策略</td><td>专题讲座 · 选修模块</td><td><button class="btn sm ghost" data-case="2">登记案例</button></td></tr>' +
        '<tr><td>考点覆盖评价方法</td><td>现代教育技术应用</td><td>—（方法论）</td><td>教学论文 · 评价工具</td><td><button class="btn sm ghost" data-case="3">登记案例</button></td></tr>' +
      '</tbody></table></div>' +
    '</div>';
};

FL.mount['teacher/research'] = function (root) {
  var g = document.getElementById('grant');
  g && g.addEventListener('click', function () { FL.toast('已按「教师教育 + 民族教育」推荐 8 个基金方向（演示）'); });
  root.querySelectorAll('[data-case]').forEach(function (b) {
    b.addEventListener('click', function () {
      FL.modal({
        eyebrow: '教学案例登记',
        title: '科研成果转化为教学案例',
        body: '<dl class="kv"><dt>来源成果</dt><dd>民族地区中小学教师专业发展路径研究</dd>' +
          '<dt>适用课程</dt><dd>教师口语艺术 · 第 1 章</dd><dt>关联考点</dt><dd>教师职业角色的转变与专业发展</dd>' +
          '<dt>授权</dt><dd>仅本人与教研室可见，公开需另行授权</dd></dl>',
        foot: '<button class="btn" data-close>取消</button><button class="btn primary" id="caseOk">登记</button>'
      });
      var ok = document.getElementById('caseOk');
      ok && ok.addEventListener('click', function () { FL._modalClose(); FL.toast('已登记教学案例，待教研室审核'); });
    });
  });
};

/* ============================================================ 出题 / 批阅 */
function teacherTabs(active) {
  return FL.courseTabs(active);
}

function paperPoints(course) {
  return FL.data.points.filter(function (p) { return p.courses.indexOf(course) > -1; });
}

function paperCfg() {
  if (!FL.state.paperCfg) {
    FL.state.paperCfg = { course: '现代教育技术应用', types: ['A1', 'A2', 'A3', 'A4', 'B1'], diff: '全部', count: 10 };
  }
  return FL.state.paperCfg;
}

function paperCandidates(cfg) {
  var pts = paperPoints(cfg.course);
  var ids = pts.map(function (p) { return p.id; });
  if (FL.state.paperPoints !== undefined && FL.state.paperPoints !== null) ids = FL.state.paperPoints;
  return FL.data.questions.filter(function (q) {
    if (ids.indexOf(q.point) === -1) return false;
    if (cfg.types.length && cfg.types.indexOf(q.type) === -1) return false;
    if (cfg.diff !== '全部' && q.diff !== cfg.diff) return false;
    return true;
  });
}

FL.views['teacher/paper'] = function () {
  var cfg = paperCfg();
  var pts = paperPoints(cfg.course);
  var cand = paperCandidates(cfg);
  var off = FL.state.paperOff || {};
  var sel = cand.filter(function (q) { return !off[q.id]; });
  var weakN = sel.filter(function (q) {
    var p = FL.data.points.filter(function (x) { return x.id === q.point; })[0];
    return p && p.status === 'bad';
  }).length;

  return '<div class="page-head">' +
      '<div><div class="eyebrow">教学 · 组卷</div><h1>出题工作台</h1></div>' +
      '<div class="head-actions"><a class="btn" href="#/teacher/coverage">' + FL.icon('grid') + '考证与课程关联</a>' +
        '<a class="btn primary" href="#/teacher/grading">' + FL.icon('edit') + '去批阅</a></div>' +
    '</div>' + teacherTabs('paper') +

    '<div class="kpi-row" style="margin-bottom:16px">' +
      '<div class="kpi"><div class="k-label">本课程考点</div><div class="k-value">' + pts.length + '<small>个</small></div><div class="k-foot">' + cfg.course + ' · 大纲映射</div></div>' +
      '<div class="kpi"><div class="k-label">可出题</div><div class="k-value">' + cand.length + '<small>题</small></div><div class="k-foot">题型与难度过滤后</div></div>' +
      '<div class="kpi"><div class="k-label">已选</div><div class="k-value" id="paperSelN">' + sel.length + '<small>题</small></div><div class="k-foot">可加入课程题库</div></div>' +
      '<div class="kpi"><div class="k-label">其中薄弱考点</div><div class="k-value">' + weakN + '<small>题</small></div><div class="k-foot">优先用于专项练习</div></div>' +
    '</div>' +

    '<div class="grid g-side">' +
      '<div class="panel">' +
        '<div class="panel-head"><h3>组卷参数</h3></div>' +
        '<div class="panel-body">' +
          '<div class="field"><label>课程</label><select class="select" id="paperCourse" style="width:100%">' +
            '<option' + (cfg.course === '现代教育技术应用' ? ' selected' : '') + '>现代教育技术应用</option>' +
            '<option' + (cfg.course === '人工智能与教育' ? ' selected' : '') + '>人工智能与教育</option>' +
            '<option' + (cfg.course === '教育心理学' ? ' selected' : '') + '>教育心理学</option>' +
            '<option' + (cfg.course === '教师口语艺术' ? ' selected' : '') + '>教师口语艺术</option>' +
          '</select></div>' +
          '<div class="field" style="margin-top:16px"><label>按考点勾选</label>' +
            '<div class="chip-row" id="paperPoints" style="max-height:186px;overflow:auto">' + pts.map(function (p) {
              var pp = FL.state.paperPoints;
              var on = pp === undefined || pp === null || pp.indexOf(p.id) > -1;
              return '<button class="chip sm' + (on ? ' on' : '') + '" data-pp="' + p.id + '" title="' + FL.esc(p.name) + '">' +
                FL.esc(p.name.length > 14 ? p.name.slice(0, 14) + '…' : p.name) + '</button>';
            }).join('') + '</div>' +
            '<div class="row" style="gap:10px;margin-top:8px"><button class="btn ghost sm" id="ppAll">全选</button>' +
              '<button class="btn ghost sm" id="ppNone">清空</button></div></div>' +
          '<div class="field" style="margin-top:16px"><label>题型</label><div class="chip-row" id="paperTypes">' +
            ['A1', 'A2', 'A3', 'A4', 'B1'].map(function (t) {
              return '<button class="chip' + (cfg.types.indexOf(t) > -1 ? ' on' : '') + '" data-pt="' + t + '">' + t + '</button>';
            }).join('') + '</div></div>' +
          '<div class="field" style="margin-top:16px"><label>难度</label><div class="seg" id="paperDiff">' +
            ['全部', '易', '中', '难'].map(function (d) {
              return '<button class="' + (cfg.diff === d ? ' on' : '') + '" data-pd="' + d + '">' + d + '</button>';
            }).join('') + '</div></div>' +
        '</div>' +
      '</div>' +

      '<div class="panel">' +
        '<div class="panel-head"><h3>题目预览</h3><span class="tag line">已选 ' + sel.length + ' / ' + cand.length + ' 题</span></div>' +
        '<div class="paper-list">' +
          (cand.length ? cand.map(function (q, i) {
            var p = FL.data.points.filter(function (x) { return x.id === q.point; })[0];
            var on = !off[q.id];
            return '<div class="paper-item"><span class="pi-no">' + (i + 1) + '</span>' +
              '<button class="task-check" aria-checked="' + (on ? 'true' : 'false') + '" data-pq="' + q.id + '" aria-label="选择题目">' + FL.icon('check') + '</button>' +
              '<div class="pi-main"><div style="font-size:12.8px;line-height:1.7">' + FL.esc(q.stem) + '</div>' +
                '<div class="pi-sub">' + q.type + ' · ' + q.diff + ' · ' + FL.esc(p ? p.name : q.module) + ' · 答案 ' + 'ABCDE'[q.answer] + '</div></div>' +
              '<span class="tag ' + (p && p.status === 'bad' ? 'bad' : p && p.status === 'warn' ? 'warn' : 'ok') + ' sm">' +
                (p && p.status === 'bad' ? '薄弱' : p && p.status === 'warn' ? '待巩固' : '达标') + '</span></div>';
          }).join('') : '<div class="empty"><b>当前条件没有可用题目</b><p>调整课程、考点或题型后重试。</p></div>') +
        '</div>' +
        '<div class="panel-body" style="border-top:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">' +
          '<span style="font-size:11.5px;color:var(--faint)">题型配比 ' +
            ['A1', 'A2', 'A3', 'A4', 'B1'].map(function (t) {
              return t + ' ' + sel.filter(function (q) { return q.type === t; }).length;
            }).join(' · ') + '</span>' +
          '<div class="row" style="gap:8px">' +
            '<button class="btn" id="paperPreview">预览试卷</button>' +
            '<button class="btn primary" id="paperSave"' + (sel.length ? '' : ' disabled') + '>' + FL.icon('plus') + '加入题库</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
};

FL.mount['teacher/paper'] = function (root) {
  var cfg = paperCfg();
  document.getElementById('paperCourse').addEventListener('change', function (e) {
    cfg.course = e.target.value;
    FL.state.paperPoints = null;
    FL.state.paperOff = {};
    FL.render();
  });
  var pp = document.getElementById('paperPoints');
  pp.addEventListener('click', function (e) {
    var b = e.target.closest('[data-pp]');
    if (!b) return;
    var all = paperPoints(cfg.course).map(function (p) { return p.id; });
    var cur = FL.state.paperPoints === undefined || FL.state.paperPoints === null ? all : FL.state.paperPoints.slice();
    var id = b.getAttribute('data-pp');
    var i = cur.indexOf(id);
    if (i > -1) cur.splice(i, 1); else cur.push(id);
    FL.state.paperPoints = cur;
    FL.render();
  });
  var all = document.getElementById('ppAll');
  all.addEventListener('click', function () {
    FL.state.paperPoints = paperPoints(cfg.course).map(function (p) { return p.id; });
    FL.render();
  });
  var none = document.getElementById('ppNone');
  none.addEventListener('click', function () {
    FL.state.paperPoints = [];
    FL.render();
  });
  document.getElementById('paperTypes').addEventListener('click', function (e) {
    var b = e.target.closest('[data-pt]');
    if (!b) return;
    var t = b.getAttribute('data-pt');
    var i = cfg.types.indexOf(t);
    if (i > -1 && cfg.types.length > 1) cfg.types.splice(i, 1); else if (i === -1) cfg.types.push(t);
    FL.render();
  });
  document.getElementById('paperDiff').addEventListener('click', function (e) {
    var b = e.target.closest('[data-pd]');
    if (!b) return;
    cfg.diff = b.getAttribute('data-pd');
    FL.render();
  });
  root.querySelectorAll('[data-pq]').forEach(function (b) {
    b.addEventListener('click', function () {
      var id = b.getAttribute('data-pq');
      FL.state.paperOff = FL.state.paperOff || {};
      if (FL.state.paperOff[id]) { delete FL.state.paperOff[id]; }
      else { FL.state.paperOff[id] = true; }
      FL.render();
    });
  });
  var save = document.getElementById('paperSave');
  save && save.addEventListener('click', function () {
    var n = paperCandidates(cfg).filter(function (q) { return !(FL.state.paperOff || {})[q.id]; }).length;
    FL.toast('已将 ' + n + ' 题加入《' + cfg.course + '》课程题库（演示）');
  });
  var prev = document.getElementById('paperPreview');
  prev && prev.addEventListener('click', function () {
    var list = paperCandidates(cfg).filter(function (q) { return !(FL.state.paperOff || {})[q.id]; });
    FL.modal({
      eyebrow: '试卷预览',
      title: cfg.course + ' · ' + list.length + ' 题',
      body: list.length ? '<div class="paper-list">' + list.map(function (q, i) {
        return '<div class="paper-item"><span class="pi-no">' + (i + 1) + '</span><div class="pi-main">' +
          '<div style="font-size:12.8px;line-height:1.7">' + FL.esc(q.stem) + '</div>' +
          '<div class="pi-sub">' + q.type + ' · ' + q.diff + ' · 答案 ' + 'ABCDE'[q.answer] + '</div></div></div>';
      }).join('') + '</div>' : '<div class="empty"><b>没有选中的题目</b></div>',
      foot: '<button class="btn" data-close>关闭</button><button class="btn primary" data-close>确认</button>'
    });
  });
};

/* ============================================================ 批阅工作台 */
FL.views['teacher/grading'] = function () {
  var subs = FL.data.submissions;
  var id = FL.state.gradingSel || 'g1';
  var sub = subs.filter(function (s) { return s.id === id; })[0] || subs[0];
  var pending = subs.filter(function (s) { return s.status === 'pending'; });
  var graded = subs.filter(function (s) { return s.status === 'graded'; });
  var avg = graded.length ? Math.round(graded.reduce(function (a, s) { return a + s.score; }, 0) / graded.length) : 0;
  var hit = sub.status === 'graded' ? Math.min(96, sub.score + 6) : 62;

  return '<div class="page-head">' +
      '<div><div class="eyebrow">教学 · 批阅</div><h1>批阅工作台</h1></div>' +
      '<div class="head-actions"><button class="btn" id="batchComment">' + FL.icon('doc') + '批量评语</button>' +
        '<button class="btn" id="exportScore">' + FL.icon('doc') + '导出成绩</button></div>' +
    '</div>' + teacherTabs('grading') +

    '<div class="kpi-row" style="margin-bottom:16px">' +
      '<div class="kpi"><div class="k-label">待批阅</div><div class="k-value">' + pending.length + '<small>份</small></div><div class="k-foot">职业理念 · 学习心理 · 德育</div></div>' +
      '<div class="kpi"><div class="k-label">已批阅</div><div class="k-value">' + graded.length + '<small>份</small></div><div class="k-foot">本轮已回写成绩</div></div>' +
      '<div class="kpi"><div class="k-label">平均分</div><div class="k-value">' + avg + '<small>分</small></div><div class="k-foot">已批阅样本</div></div>' +
      '<div class="kpi"><div class="k-label">超 48 小时</div><div class="k-value">1<small>份</small></div><div class="k-foot">系统已提醒</div></div>' +
    '</div>' +

    '<div class="grid g-side">' +
      '<div class="panel">' +
        '<div class="panel-head"><h3>待批列表</h3><span class="tag line">' + subs.length + ' 份</span></div>' +
        '<div class="grade-list">' + subs.map(function (s) {
          return '<button class="list-item' + (s.id === sub.id ? ' on' : '') + '" data-sub="' + s.id + '">' +
            '<div class="li-main"><div class="li-title">' + FL.esc(s.student) + ' · ' + FL.esc(s.title) + '</div>' +
              '<div class="li-sub">' + FL.esc(s.cls) + ' · ' + s.submitted + '</div></div>' +
            (s.status === 'graded' ? '<span class="tag ok">' + s.score + ' 分</span>' : '<span class="tag warn">待批</span>') +
          '</button>';
        }).join('') + '</div>' +
      '</div>' +

      '<div class="panel">' +
        '<div class="panel-head"><h3>' + FL.esc(sub.student) + '<span class="sub">' + FL.esc(sub.title) + '</span></h3>' +
          '<span class="tag ' + (sub.status === 'graded' ? 'ok' : 'warn') + '">' + (sub.status === 'graded' ? '已批阅 ' + sub.score + ' 分' : '待批阅') + '</span></div>' +
        '<div class="panel-body">' +
          '<div style="font-size:11.5px;color:var(--faint);margin-bottom:8px">学生作答</div>' +
          '<div class="grade-answer">' + FL.esc(sub.answer) + '</div>' +
          '<div style="font-size:11.5px;color:var(--faint);margin:16px 0 8px">评分要点</div>' +
          '<div style="font-size:12.5px;line-height:1.9;color:var(--ink-2)">' + FL.esc(sub.ref) + '</div>' +
          '<div class="row" style="gap:8px;margin-top:12px"><span class="tag line">要点命中 ' + hit + '%</span>' +
            '<span class="tag line">' + (sub.status === 'graded' ? '成绩已回写' : '待回写成绩') + '</span></div>' +
          '<div class="score-line"><span style="font-size:12.5px;color:var(--muted)">评分</span>' +
            '<input class="field-num" id="gradeScore" type="number" min="0" max="100" value="' + (sub.status === 'graded' ? sub.score : 80) + '" aria-label="评分">' +
            '<span class="mono" style="font-size:11.5px;color:var(--faint)">/ 100</span>' +
            '<div class="row" style="gap:6px;margin-left:auto">' +
              [60, 70, 80, 90].map(function (n) { return '<button class="chip sm" data-score="' + n + '">' + n + '</button>'; }).join('') +
            '</div></div>' +
          '<div class="chip-row" style="margin-bottom:8px">' +
            ['目标可观测', '环节完整', '活动设计合理', '需补充评价方式'].map(function (c) {
              return '<button class="chip sm" data-cmt="' + c + '">' + c + '</button>';
            }).join('') + '</div>' +
          '<textarea class="comment" id="gradeComment" placeholder="评语将随成绩一并回写给学生">' + FL.esc(sub.comment || '') + '</textarea>' +
          '<div class="row" style="justify-content:space-between;margin-top:14px;gap:10px">' +
            '<span style="font-size:11px;color:var(--faint)">评分后自动同步至课程成绩册</span>' +
            '<button class="btn primary" id="gradeSubmit">' + FL.icon('check') + '提交评分</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
};

FL.mount['teacher/grading'] = function (root) {
  var subs = FL.data.submissions;
  var id = FL.state.gradingSel || 'g1';
  var sub = subs.filter(function (s) { return s.id === id; })[0] || subs[0];
  root.querySelectorAll('[data-sub]').forEach(function (b) {
    b.addEventListener('click', function () {
      FL.state.gradingSel = b.getAttribute('data-sub');
      FL.render();
    });
  });
  root.querySelectorAll('[data-score]').forEach(function (b) {
    b.addEventListener('click', function () {
      document.getElementById('gradeScore').value = b.getAttribute('data-score');
    });
  });
  root.querySelectorAll('[data-cmt]').forEach(function (b) {
    b.addEventListener('click', function () {
      var ta = document.getElementById('gradeComment');
      var v = ta.value.trim();
      ta.value = v ? v + '；' + b.getAttribute('data-cmt') : b.getAttribute('data-cmt');
    });
  });
  var gs = document.getElementById('gradeSubmit');
  gs && gs.addEventListener('click', function () {
    var v = parseInt(document.getElementById('gradeScore').value, 10);
    if (isNaN(v) || v < 0 || v > 100) { FL.toast('请输入 0—100 之间的分数'); return; }
    sub.score = v;
    sub.status = 'graded';
    sub.comment = document.getElementById('gradeComment').value.trim();
    FL.toast('已提交 ' + v + ' 分，成绩与评语已回写');
    FL.render();
  });
  var bc = document.getElementById('batchComment');
  bc && bc.addEventListener('click', function () {
    FL.modal({
      eyebrow: '批量评语',
      title: '应用到全部待批作业',
      body: '<div class="chip-row">' +
        ['设计完整，依据充分', '目标明确，活动设计需加强', '环节清晰，需补充评价方式', '请结合评分要点完善作答'].map(function (c) {
          return '<button class="chip" data-bc="' + c + '">' + c + '</button>';
        }).join('') + '</div>' +
        '<textarea class="comment" id="bcText" style="margin-top:14px" placeholder="可继续编辑评语"></textarea>',
      foot: '<button class="btn" data-close>取消</button><button class="btn primary" id="bcOk">应用</button>'
    });
    document.querySelectorAll('[data-bc]').forEach(function (b) {
      b.addEventListener('click', function () { document.getElementById('bcText').value = b.getAttribute('data-bc'); });
    });
    var ok = document.getElementById('bcOk');
    ok && ok.addEventListener('click', function () {
      FL._modalClose();
      FL.toast('已向 ' + FL.data.submissions.filter(function (s) { return s.status === 'pending'; }).length + ' 份待批作业写入评语');
    });
  });
  var ex = document.getElementById('exportScore');
  ex && ex.addEventListener('click', function () { FL.toast('成绩已导出为课程成绩册（演示）'); });
};

