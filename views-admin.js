/* 视图 · 管理端 */

/* ============================================================ 管理工作台 */
FL.views['admin/home'] = function () {
  var cs = FL.data.colleges;
  var attended = cs.reduce(function (a, c) { return a + c.attended; }, 0);
  var passed = cs.reduce(function (a, c) { return a + c.passed; }, 0);
  var overall = FL.pct(passed, attended);
  var ap = FL.data.approvals;
  var exams = FL.data.examPass;
  var run = FL.data.ops.courses.slice(0, 4).map(function (o) {
    var c = FL.data.courses.filter(function (x) { return x.id === o.id; })[0] || { name: o.id };
    return { name: c.name, attendance: o.attendance, active: o.active, forum: o.forum };
  });

  return '<div class="page-head">' +
      '<div><div class="eyebrow">管理者 · 个人工作台</div><h1>赵明远，今天的治理待办</h1></div>' +
      '<div class="head-actions">' +
        '<a class="btn" href="#/admin/approvals">' + FL.icon('check') + '待审批 ' + ap.length + ' 项</a>' +
        '<a class="btn primary" href="#/admin/outcome">' + FL.icon('target') + '通过率总览</a>' +
      '</div>' +
    '</div>' +

    '<div class="kpi-row" style="margin-bottom:16px">' +
      '<div class="kpi"><div class="k-label">待审批事项</div><div class="k-value">' + ap.length + '<small>项</small></div>' +
        '<div class="k-foot">1 项 11-18 到期</div></div>' +
      '<div class="kpi"><div class="k-label">校级通过率</div><div class="k-value">' + overall + '<small>%</small></div>' +
        '<div class="k-foot"><span class="up">+2.8pp</span> 较上一考试年度</div></div>' +
      '<div class="kpi"><div class="k-label">运行异常</div><div class="k-value">2<small>项</small></div>' +
        '<div class="k-foot">资源访问与作业提交各 1 项</div></div>' +
      '<div class="kpi"><div class="k-label">本月报表</div><div class="k-value">6<small>份</small></div>' +
        '<div class="k-foot">质量月报已生成待发布</div></div>' +
    '</div>' +

    '<div class="grid g-main" style="margin-bottom:16px;align-items:start">' +
      '<div class="panel"><div class="panel-head"><h3>待审批事项</h3><a class="btn ghost sm" href="#/admin/approvals">全部</a></div>' +
        '<div class="list">' +
          ap.map(function (a) {
            return '<a class="list-item" href="#/admin/approvals">' +
              '<span class="tag warn">' + a.type + '</span>' +
              '<div class="li-main"><div class="li-title">' + a.title + '</div>' +
                '<div class="li-sub">' + a.from + ' · ' + a.due + ' 到期 · ' + a.impact + '</div></div>' +
              '<span class="li-val" style="font-size:11px;color:var(--muted)">' + a.date + '</span></a>';
          }).join('') +
        '</div>' +
      '</div>' +
      '<div class="panel"><div class="panel-head"><h3>四类考试通过率</h3><a class="btn ghost sm" href="#/admin/outcome">分析</a></div>' +
        '<div class="list">' +
          exams.map(function (e) {
            return '<a class="list-item" href="#/admin/outcome">' +
              '<div class="li-main"><div class="li-title">' + e.name + '</div>' +
                '<div class="li-sub">参考 ' + e.attended + ' 人 · 通过 ' + e.passed + ' 人</div></div>' +
              '<span class="li-val" style="font-size:14px;color:var(--ink)">' + e.rate + '%</span>' +
              '<span class="tag ' + (e.delta > 0 ? 'ok' : 'bad') + ' sm">' + (e.delta > 0 ? '+' : '') + e.delta + 'pp</span></a>';
          }).join('') +
        '</div>' +
      '</div>' +
    '</div>' +

    '<div class="grid g-side" style="margin-bottom:16px">' +
      '<div class="panel"><div class="panel-head"><h3>教学运行监测</h3><a class="btn ghost sm" href="#/admin/ops">运行数据</a></div>' +
        '<div class="panel-body">' + FL.barChart(run.map(function (r) {
          return { name: r.name, sub: '到课 ' + r.attendance + '% · 活跃 ' + r.active + '%',
            val: r.attendance, tone: r.attendance >= 90 ? 'ok' : 'warn' };
        }), { height: run.length * 42 + 6 }) + '</div>' +
      '</div>' +
      '<div class="panel"><div class="panel-head"><h3>治理入口</h3><span class="tag line">常用</span></div>' +
        '<div class="panel-body"><div class="wb-links">' +
          '<a class="wb-link" href="#/admin/outcome">' + FL.icon('target') + '<b>四类考试通过率</b><span>校级与分学院成效</span></a>' +
          '<a class="wb-link" href="#/admin/ops">' + FL.icon('chart') + '<b>教学运行数据</b><span>课程运行与活跃度</span></a>' +
          '<a class="wb-link" href="#/admin/resources">' + FL.icon('doc') + '<b>资源池治理</b><span>接入、上架与检索</span></a>' +
          '<a class="wb-link" href="#/admin/data">' + FL.icon('list') + '<b>数据与质量报告</b><span>报表生成与发布</span></a>' +
        '</div></div>' +
      '</div>' +
    '</div>' +

    FL.aiStrip('admin');
};

/* ============================================================ 四类考试通过率 */
FL.views['admin/outcome'] = function () {
  var cs = FL.data.colleges;
  var sel = FL.state.collegeFilter || 'all';
  var totalAttended = cs.reduce(function (a, c) { return a + c.attended; }, 0);
  var totalPassed = cs.reduce(function (a, c) { return a + c.passed; }, 0);
  var overall = FL.pct(totalPassed, totalAttended);
  var exams = FL.data.examPass;
  var avgRate = Math.round(exams.reduce(function (a, e) { return a + e.rate; }, 0) / exams.length);
  var passedExams = exams.filter(function (e) { return e.rate >= 75; }).length;
  var rows = FL.data.collegeWeak.filter(function (w) { return sel === 'all' || w.college === sel; });
  var maxWeak = 0.68;

  return '<div class="page-head">' +
      '<div><div class="eyebrow">质量与成效 · 2026 考试年度</div><h1>四类考试通过率总览</h1></div>' +
      '<div class="head-actions">' +
        '<select class="select" id="collegeFilter" aria-label="按学院筛选">' +
          '<option value="all"' + (sel === 'all' ? ' selected' : '') + '>全部学院</option>' +
          cs.filter(function (c) { return c.rate !== null; }).map(function (c) {
            return '<option' + (sel === c.name ? ' selected' : '') + '>' + c.name + '</option>';
          }).join('') +
        '</select>' +
        '<a class="btn" href="#/admin/approvals">待审批 ' + FL.data.approvals.length + ' 项</a>' +
        '<button class="btn primary" id="export">' + FL.icon('doc') + '导出质量报告</button>' +
      '</div>' +
    '</div>' +

    '<div class="kpi-row" style="margin-bottom:16px">' +
      '<div class="kpi"><div class="k-label">校级通过率</div><div class="k-value">' + overall + '<small>%</small></div>' +
        '<div class="k-foot"><span class="up">+2.8pp</span> 较上一考试年度</div></div>' +
      '<div class="kpi"><div class="k-label">四类考试平均通过率</div><div class="k-value">' + avgRate + '<small>%</small></div>' +
        '<div class="k-foot">' + passedExams + ' / 4 类达到 75% 目标</div></div>' +
      '<div class="kpi"><div class="k-label">报名 / 参考</div><div class="k-value">' + totalAttended + '<small>人</small></div>' +
        '<div class="k-foot">报名 674 人 · 缺考 32 人</div></div>' +
      '<div class="kpi"><div class="k-label">通过人数</div><div class="k-value">' + totalPassed + '<small>人</small></div>' +
        '<div class="k-foot">课程覆盖度均值 64%</div></div>' +
    '</div>' +

    '<div class="grid g-main" style="margin-bottom:16px">' +
      '<div class="panel"><div class="panel-head"><h3>通过率趋势</h3><span class="tag line">2022—2026 考试年度</span></div>' +
        '<div class="panel-body">' + FL.lineChart(FL.data.trend, 560, 200) + '</div>' +
      '</div>' +
      '<div class="panel"><div class="panel-head"><h3>分考试类别</h3><span class="tag line">2026</span></div>' +
        '<div class="list">' +
          exams.map(function (e) {
            return '<div class="list-item">' +
              '<div class="li-main"><div class="li-title">' + e.name + '</div>' +
                '<div class="li-sub">参考 ' + e.attended + ' 人 · 通过 ' + e.passed + ' 人</div></div>' +
              '<span class="li-val" style="font-size:14px;color:var(--ink)">' + e.rate + '%</span>' +
              '<span class="tag ' + (e.delta > 0 ? 'ok' : 'bad') + ' sm">' + (e.delta > 0 ? '+' : '') + e.delta + 'pp</span></div>';
          }).join('') +
        '</div></div>' +
    '</div>' +

    '<div class="grid g-side" style="margin-bottom:16px">' +
      '<div class="panel"><div class="panel-head"><h3>分学院通过率</h3><span class="tag">2026</span></div>' +
        '<div class="panel-body">' + FL.barChart(cs.filter(function (c) { return c.rate !== null; }).map(function (c) {
          return { name: c.name, sub: c.passed + ' / ' + c.attended + ' 人', val: c.rate,
            tone: c.rate >= 80 ? 'ok' : c.rate >= 75 ? '' : 'warn' };
        }), { height: cs.filter(function (c) { return c.rate !== null; }).length * 42 + 6 }) +
        '<div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--line)">' +
          '<div class="row" style="justify-content:space-between;font-size:12.5px"><span style="color:var(--muted)">计算机科学技术学院</span>' +
            '<span class="tag none">无师范类考生</span></div>' +
        '</div></div>' +
      '</div>' +
      '<div class="panel"><div class="panel-head"><h3>集体薄弱考点<span class="sub">归因</span></h3>' +
        '<button class="btn sm" id="assign">' + FL.icon('flag') + '形成改进事项</button></div>' +
        '<div class="panel-body tight"><table class="tbl">' +
          '<thead><tr><th>考点</th><th>涉及学院</th><th>薄弱占比</th><th>课程覆盖</th><th>建议</th></tr></thead><tbody>' +
          rows.slice(0, 6).map(function (w) {
            return '<tr><td><b style="font-weight:600">' + w.point + '</b></td><td>' + w.college + '</td>' +
              '<td><div style="display:flex;align-items:center;gap:8px"><div class="bar-track" style="width:60px"><i class="bad" style="width:' + (w.weakRate / maxWeak * 100) + '%"></i></div>' +
              '<span class="num">' + Math.round(w.weakRate * 100) + '%</span></div></td>' +
              '<td><span class="tag ' + (w.cov === '未覆盖' ? 'bad' : w.cov === '部分覆盖' ? 'warn' : 'ok') + '">' + w.cov + '</span></td>' +
              '<td style="color:var(--muted)">' + (w.cov === '未覆盖' ? '补课程内容' : w.cov === '部分覆盖' ? '补强讲解时长' : '增加情境练习') + '</td></tr>';
          }).join('') +
        '</tbody></table></div>' +
      '</div>' +
    '</div>' +

    '<div class="panel">' +
      '<div class="panel-head"><h3>学院运行明细</h3><span class="tag line">参考 / 通过 / 覆盖度</span></div>' +
      '<div class="panel-body tight"><table class="tbl">' +
        '<thead><tr><th>学院</th><th>参考</th><th>通过</th><th>通过率</th><th>覆盖度</th><th>同比</th></tr></thead><tbody>' +
        cs.map(function (c) {
          return '<tr><td><b style="font-weight:600">' + c.name + '</b></td><td class="num">' + (c.attended || '—') + '</td>' +
            '<td class="num">' + (c.passed || '—') + '</td>' +
            '<td class="num">' + (c.rate === null ? '—' : c.rate + '%') + '</td>' +
            '<td class="num">' + c.cov + '%</td>' +
            '<td>' + (c.delta === null ? '<span class="tag none">—</span>' :
              '<span class="tag ' + (c.delta > 0 ? 'ok' : 'bad') + '">' + (c.delta > 0 ? '+' : '') + c.delta + 'pp</span>') + '</td></tr>';
        }).join('') +
      '</tbody></table></div>' +
    '</div>' +

    '<div style="margin-top:16px">' + FL.aiStrip('admin') + '</div>';
};

FL.mount['admin/outcome'] = function (root) {
  var sel = document.getElementById('collegeFilter');
  sel && sel.addEventListener('change', function () {
    FL.state.collegeFilter = sel.value;
    FL.render();
  });
  var ex = document.getElementById('export');
  ex && ex.addEventListener('click', function () { FL.toast('质量报告已生成（演示）'); });
  var a = document.getElementById('assign');
  a && a.addEventListener('click', function () {
    FL.modal({
      eyebrow: '教学改进事项',
      title: '形成改进事项并指派',
      body: '<dl class="kv"><dt>事项</dt><dd>补强「学习动机理论及其激发策略」相关教学</dd>' +
        '<dt>指派对象</dt><dd>教育科学学院 · 教育心理学课程组</dd><dt>期望完成</dt><dd>2026 年 12 月 15 日</dd>' +
        '<dt>验收说明</dt><dd>课程新增该考点映射并完成 1 次课堂讲授，班级正确率提升至年级均值以上</dd></dl>',
      foot: '<button class="btn" data-close>取消</button><button class="btn primary" id="assignOk">指 派</button>'
    });
    var ok = document.getElementById('assignOk');
    ok && ok.addEventListener('click', function () { FL._modalClose(); FL.toast('已指派，学院与课程负责人将在待办中心收到', 2600); });
  });
};

/* ============================================================ 待审批事项 */
FL.views['admin/approvals'] = function () {
  var all = FL.data.approvals;
  var f = FL.state.approvalFilter || '全部';
  var types = ['全部', '资源上架', '对外授权', '映射变更', '题库送审'];
  var rows = all.filter(function (a) { return f === '全部' || a.type === f; });

  return '<div class="page-head">' +
      '<div><div class="eyebrow">治理 · 审批</div><h1>待审批事项</h1></div>' +
      '<div class="head-actions"><button class="btn" id="auditLog">' + FL.icon('list') + '审批日志</button></div>' +
    '</div>' +

    '<div class="subtabs">' +
      types.map(function (t) {
        return '<a class="' + (t === f ? 'on' : '') + '" href="#/admin/approvals" data-apf="' + t + '">' + t + '</a>';
      }).join('') +
    '</div>' +

    '<div class="kpi-row" style="margin-bottom:16px">' +
      '<div class="kpi"><div class="k-label">待审批</div><div class="k-value">' + all.length + '<small>项</small></div><div class="k-foot">最晚 11-17 到期</div></div>' +
      '<div class="kpi"><div class="k-label">今日新增</div><div class="k-value">2<small>项</small></div><div class="k-foot">资源上架 · 对外授权</div></div>' +
      '<div class="kpi"><div class="k-label">平均处理时长</div><div class="k-value">1.6<small>天</small></div><div class="k-foot">目标 2 天内</div></div>' +
      '<div class="kpi"><div class="k-label">本月已办</div><div class="k-value">18<small>项</small></div><div class="k-foot">通过 15 · 驳回 3</div></div>' +
    '</div>' +

    '<div class="panel"><div class="panel-head"><h3>待办清单</h3><span class="tag line">' + rows.length + ' 项</span></div>' +
      '<div class="panel-body tight"><table class="tbl">' +
        '<thead><tr><th>类型</th><th>事项</th><th>提交方</th><th>提交</th><th>时限</th><th>影响范围</th><th>操作</th></tr></thead><tbody>' +
        rows.map(function (a) {
          return '<tr><td><span class="tag ' + (a.type === '对外授权' ? 'warn' : a.type === '题库送审' ? 'ok' : 'line') + ' sm">' + a.type + '</span></td>' +
            '<td><b style="font-weight:600">' + FL.esc(a.title) + '</b></td>' +
            '<td style="color:var(--muted)">' + FL.esc(a.from) + '</td>' +
            '<td class="mono">' + a.date + '</td><td class="mono">' + a.due + '</td>' +
            '<td style="color:var(--muted)">' + FL.esc(a.impact) + '</td>' +
            '<td><button class="btn sm" data-ap="' + a.id + '">审批</button></td></tr>';
        }).join('') +
      '</tbody></table></div>' +
    '</div>';
};

FL.mount['admin/approvals'] = function (root) {
  root.querySelectorAll('[data-apf]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      FL.state.approvalFilter = a.getAttribute('data-apf');
      FL.render();
    });
  });
  root.querySelectorAll('[data-ap]').forEach(function (b) {
    b.addEventListener('click', function () {
      var a = FL.data.approvals.filter(function (x) { return x.id === b.getAttribute('data-ap'); })[0];
      FL.modal({
        eyebrow: a.type + ' · 审批',
        title: a.title,
        body: '<dl class="kv"><dt>提交方</dt><dd>' + FL.esc(a.from) + '</dd>' +
          '<dt>提交时间</dt><dd>' + a.date + ' · 时限 ' + a.due + '</dd>' +
          '<dt>影响范围</dt><dd>' + FL.esc(a.impact) + '</dd>' +
          '<dt>审批意见</dt><dd><textarea class="comment" placeholder="可填写意见，驳回时必填"></textarea></dd></dl>',
        foot: '<button class="btn" id="apReject">驳回</button><button class="btn primary" id="apOk">通过</button>'
      });
      var ok = document.getElementById('apOk');
      ok && ok.addEventListener('click', function () { FL._modalClose(); FL.toast('已通过审批，变更已记录审计日志'); });
      var rj = document.getElementById('apReject');
      rj && rj.addEventListener('click', function () { FL._modalClose(); FL.toast('已驳回，提交方可修改后重新提交'); });
    });
  });
  var al = document.getElementById('auditLog');
  al && al.addEventListener('click', function () { FL.toast('审批日志：本月 18 条记录（演示）'); });
};

/* ============================================================ 资源治理 */
FL.views['admin/resources'] = function () {
  var q = (FL.state.resQ || '').trim();
  var st = FL.state.resState || '全部';
  var list = FL.data.resources.filter(function (r) {
    var okQ = !q || (r.name + r.college + r.owner + r.type).indexOf(q) > -1;
    var okS = st === '全部' || r.state === st;
    return okQ && okS;
  });
  var counts = { '已上架': 0, '已接入': 0, '待审核': 0, '接入异常': 0 };
  FL.data.resources.forEach(function (r) { counts[r.state] = (counts[r.state] || 0) + 1; });

  return '<div class="page-head">' +
      '<div><div class="eyebrow">基础底座 · 资源</div><h1>资源池接入与治理</h1></div>' +
      '<div class="head-actions"><a class="btn" href="#/portal">' + FL.icon('home') + '返回门户</a>' +
        '<button class="btn primary" id="addRes">' + FL.icon('plus') + '新增接入</button></div>' +
    '</div>' +

    '<div class="kpi-row" style="margin-bottom:16px">' +
      '<div class="kpi"><div class="k-label">已上架</div><div class="k-value">' + counts['已上架'] + '<small>项</small></div><div class="k-foot">可被检索与调用</div></div>' +
      '<div class="kpi"><div class="k-label">待审核</div><div class="k-value">' + counts['待审核'] + '<small>项</small></div><div class="k-foot">含 1 项对外授权</div></div>' +
      '<div class="kpi"><div class="k-label">接入异常</div><div class="k-value" style="color:var(--s-bad)">' + counts['接入异常'] + '<small>项</small></div><div class="k-foot">地址失效 · 已通知负责人</div></div>' +
      '<div class="kpi"><div class="k-label">资源总数</div><div class="k-value">' + FL.data.resources.length + '<small>项</small></div><div class="k-foot">示意清单，实际含 58 门课程</div></div>' +
    '</div>' +

    '<div class="panel">' +
      '<div class="panel-head"><h3>资源清单</h3>' +
        '<div class="row" style="gap:8px">' +
          '<div class="search" style="margin:0;width:220px;height:30px">' + FL.icon('search') +
            '<input id="resQ" placeholder="搜索资源或负责人" value="' + FL.esc(q) + '" aria-label="搜索资源"></div>' +
          '<div class="seg" id="resSeg">' +
            ['全部', '已上架', '待审核', '接入异常'].map(function (s) {
              return '<button class="' + (st === s ? 'on' : '') + '" data-st="' + s + '">' + s + '</button>';
            }).join('') +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="panel-body tight">' +
        (list.length ? '<table class="tbl"><thead><tr><th>资源名称</th><th>类型</th><th>归属</th><th>负责人</th><th>状态</th><th>更新</th><th></th></tr></thead><tbody>' +
          list.map(function (r) {
            var cls = r.state === '已上架' ? 'ok' : r.state === '待审核' ? 'warn' : r.state === '接入异常' ? 'bad' : 'line';
            return '<tr><td><b style="font-weight:600">' + FL.esc(r.name) + '</b></td><td>' + r.type + '</td>' +
              '<td>' + r.college + '</td><td>' + r.owner + '</td>' +
              '<td><span class="tag ' + cls + '">' + r.state + '</span></td>' +
              '<td class="num" style="color:var(--muted)">' + r.update + '</td>' +
              '<td><button class="btn sm ghost" data-res="' + FL.esc(r.name) + '">' + (r.state === '接入异常' ? '处理' : '详情') + '</button></td></tr>';
          }).join('') + '</tbody></table>'
          : '<div class="empty"><b>没有符合条件的资源</b><p>调整关键词或状态筛选。若刚提交接入，可能需要等待审核。</p></div>') +
      '</div>' +
    '</div>';

};

FL.mount['admin/resources'] = function (root) {
  var q = document.getElementById('resQ');
  q && q.addEventListener('input', function () {
    FL.state.resQ = q.value;
    var list = FL.data.resources.filter(function (r) {
      var okQ = !q.value.trim() || (r.name + r.college + r.owner + r.type).indexOf(q.value.trim()) > -1;
      var okS = (FL.state.resState || '全部') === '全部' || r.state === FL.state.resState;
      return okQ && okS;
    });
    var body = root.querySelector('.panel-body.tight');
    if (!list.length) {
      body.innerHTML = '<div class="empty"><b>没有符合条件的资源</b><p>调整关键词或状态筛选。</p></div>';
      return;
    }
    body.innerHTML = '<table class="tbl"><thead><tr><th>资源名称</th><th>类型</th><th>归属</th><th>负责人</th><th>状态</th><th>更新</th><th></th></tr></thead><tbody>' +
      list.map(function (r) {
        var cls = r.state === '已上架' ? 'ok' : r.state === '待审核' ? 'warn' : r.state === '接入异常' ? 'bad' : 'line';
        return '<tr><td><b style="font-weight:600">' + FL.esc(r.name) + '</b></td><td>' + r.type + '</td>' +
          '<td>' + r.college + '</td><td>' + r.owner + '</td><td><span class="tag ' + cls + '">' + r.state + '</span></td>' +
          '<td class="num" style="color:var(--muted)">' + r.update + '</td>' +
          '<td><button class="btn sm ghost" data-res="' + FL.esc(r.name) + '">' + (r.state === '接入异常' ? '处理' : '详情') + '</button></td></tr>';
      }).join('') + '</tbody></table>';
  });
  var seg = document.getElementById('resSeg');
  seg && seg.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    FL.state.resState = b.getAttribute('data-st');
    FL.render();
  });
  root.addEventListener('click', function (e) {
    var b = e.target.closest('[data-res]');
    if (!b) return;
    var name = b.getAttribute('data-res');
      var r = FL.data.resources.filter(function (x) { return x.name === name; })[0];
      FL.modal({
        eyebrow: '资源详情',
        title: name,
        body: '<dl class="kv"><dt>类型</dt><dd>' + r.type + '</dd><dt>归属</dt><dd>' + r.college + '</dd>' +
          '<dt>负责人</dt><dd>' + r.owner + '</dd><dt>状态</dt><dd>' + r.state + '</dd>' +
          '<dt>最近更新</dt><dd>' + r.update + '</dd></dl>' +
          (r.state === '接入异常'
            ? '<div class="note warn" style="margin-top:14px"><span>' + FL.icon('clock') + '</span><div>资源地址不可达。元数据保留并标记失效，已通知负责人 ' + r.owner + '。在恢复前该资源不参与检索结果。</div></div>'
            : '<div class="src"><b>接入要求</b>资源须具备完整元数据：名称、归属学院、归属专业、资源类型、负责人、访问地址、适用对象、语种、状态。</div>'),
        foot: r.state === '接入异常'
          ? '<button class="btn" data-close>关闭</button><button class="btn primary" id="fixRes">重新检测</button>'
          : '<button class="btn primary" data-close>知道了</button>'
      });
      var fx = document.getElementById('fixRes');
      fx && fx.addEventListener('click', function () { FL._modalClose(); FL.toast('已重新检测：地址仍不可达，已升级为运营待办'); });
  });
  var add = document.getElementById('addRes');
  add && add.addEventListener('click', function () { FL.toast('接入向导：需先完成元数据校验（演示）'); });
};

/* ============================================================ 数据与质量报告 */
FL.views['admin/data'] = function () {
  return '<div class="page-head">' +
      '<div><div class="eyebrow">基础底座 · 数据</div><h1>数据与质量报告</h1></div>' +
      '<div class="head-actions"><a class="btn" href="#/portal">' + FL.icon('home') + '返回门户</a>' +
        '<button class="btn primary" id="genReport">' + FL.icon('doc') + '生成本期报告</button></div>' +
    '</div>' +

    '<div class="grid g-4" style="margin-bottom:16px">' +
      metricCard('课程覆盖度', 64, '%', '8 门核心课程加权', 'ok') +
      metricCard('题库完备度', 71, '%', '按考点题量下限测算', 'warn') +
      metricCard('模考参与率', 92, '%', '本学年 4 次模考', 'ok') +
      metricCard('数据完整度', 88, '%', '通过结果核对率', 'warn') +
    '</div>' +

    '<div class="grid g-main">' +
      '<div class="panel"><div class="panel-head"><h3>质量报告</h3><span class="tag line">按考试年度</span></div>' +
        '<div class="list">' +
          '<button class="list-item" data-report="2026"><div class="li-main"><div class="li-title">2026 考试年度 · 师范生培养质量报告</div>' +
            '<div class="li-sub">含四类考试通过率、考点归因、课程覆盖度与改进事项</div></div><span class="tag ok">已生成</span></button>' +
          '<button class="list-item" data-report="2025"><div class="li-main"><div class="li-title">2025 考试年度 · 质量报告</div></div><span class="tag ok">已归档</span></button>' +
          '<button class="list-item" data-report="mid"><div class="li-main"><div class="li-title">2026 秋季学期 · 期中教学运行简报</div>' +
            '<div class="li-sub">课程运行、资源使用、模考组织</div></div><span class="tag warn">待生成</span></button>' +
        '</div>' +
      '</div>' +
      '<div class="stack">' +
        '<div class="panel"><div class="panel-head"><h3>数据缺口</h3></div><div class="panel-body">' +
          '<div class="list-item" style="padding:9px 0"><div class="li-main"><div class="li-title">教师资格报名数据未接入</div>' +
            '<div class="li-sub">当前依赖学生自填 + 学院核对</div></div><span class="tag warn">待决策</span></div>' +
          '<div class="list-item" style="padding:9px 0;border-bottom:none"><div class="li-main"><div class="li-title">2 门课程尚未建立考点映射</div>' +
            '<div class="li-sub">教师口语艺术、数学分析 · 显示「尚未建立」而非 0%</div></div><span class="tag none">跟进中</span></div>' +
        '</div></div>' +
      '</div>' +
    '</div>';

  function metricCard(label, v, unit, foot, cls) {
    return '<div class="panel"><div class="panel-body" style="padding:16px 18px">' +
      '<div class="k-label" style="font-size:11.5px;color:var(--muted)">' + label + '</div>' +
      '<div style="display:flex;align-items:center;gap:14px;margin-top:6px">' +
        FL.ring(v, { size: 62, stroke: 5, color: cls === 'warn' ? 'var(--s-warn)' : 'var(--s-ok)' }) +
        '<div><div class="num" style="font-size:24px;line-height:1">' + v + '<span style="font-size:12px;color:var(--muted)">' + unit + '</span></div>' +
        '<div style="font-size:10.5px;color:var(--faint);margin-top:4px">' + foot + '</div></div>' +
      '</div></div></div>';
  }
};

FL.mount['admin/data'] = function (root) {
  var g = document.getElementById('genReport');
  g && g.addEventListener('click', function () { FL.toast('期中简报生成中：将包含 4 个学院、8 门课程、12 项指标'); });
  root.querySelectorAll('[data-report]').forEach(function (b) {
    b.addEventListener('click', function () {
      var y = b.getAttribute('data-report');
      if (y === 'mid') { FL.toast('已加入生成队列（演示）'); return; }
      FL.modal({
        eyebrow: '质量报告',
        title: y + ' 考试年度 · 师范生培养质量报告',
        body: '<p style="font-size:12.5px;color:var(--muted);line-height:1.9">报告共 6 章：培养概况、四类考试通过率、考点归因、课程覆盖度、改进事项。</p>' +
          '<div class="src"><b>关键结论</b>校级通过率 78.9%（+2.8pp）；文学院覆盖度 64%，仍有 23 个责任考点未覆盖；' +
          '计算机科学技术学院不参与通过率统计，其课程覆盖度单独考核。</div>',
        foot: '<button class="btn" data-close>关闭</button><button class="btn primary" id="dlReport">导出 PDF</button>'
      });
      var d = document.getElementById('dlReport');
      d && d.addEventListener('click', function () { FL._modalClose(); FL.toast('已导出（演示环境不生成文件）'); });
    });
  });
};

/* ============================================================ 教学运行数据 */
FL.views['admin/ops'] = function () {
  var ops = FL.data.ops;
  var attAvg = (ops.courses.reduce(function (a, c) { return a + c.attendance; }, 0) / ops.courses.length).toFixed(1);
  var hwAvg = (ops.courses.reduce(function (a, c) { return a + c.homework; }, 0) / ops.courses.length).toFixed(1);
  var active = ops.courses.reduce(function (a, c) { return a + c.active; }, 0);
  var baseTotal = FL.data.affiliates.summary.reduce(function (a, s) { return a + s.n; }, 0);

  return '<div class="page-head">' +
      '<div><div class="eyebrow">教学运行 · 2026 秋季学期</div><h1>教学运行数据</h1></div>' +
      '<div class="head-actions"><a class="btn" href="#/admin/outcome">' + FL.icon('target') + '四类考试通过率</a>' +
        '<button class="btn primary" id="opsExport">' + FL.icon('doc') + '导出运行简报</button></div>' +
    '</div>' +

    '<div class="kpi-row" style="margin-bottom:16px">' +
      '<div class="kpi"><div class="k-label">开课门数</div><div class="k-value">' + ops.courses.length + '<small>门</small></div><div class="k-foot">四个学院 · 第 11 教学周</div></div>' +
      '<div class="kpi"><div class="k-label">周活跃人次</div><div class="k-value">' + active.toLocaleString() + '<small>人次</small></div><div class="k-foot">较上周 +4.6%</div></div>' +
      '<div class="kpi"><div class="k-label">平均到课率</div><div class="k-value">' + attAvg + '<small>%</small></div><div class="k-foot">线下与直播合计</div></div>' +
      '<div class="kpi"><div class="k-label">作业提交率</div><div class="k-value">' + hwAvg + '<small>%</small></div><div class="k-foot">已批阅 76.2%</div></div>' +
    '</div>' +

    '<div class="grid g-main" style="margin-bottom:16px">' +
      '<div class="panel">' +
        '<div class="panel-head"><h3>课程运行明细</h3><span class="tag line">按到课率排序</span></div>' +
        '<div class="panel-body tight"><table class="tbl"><thead><tr><th>课程</th><th>教师</th><th>学生</th><th>到课率</th><th>作业</th><th>资源访问</th></tr></thead><tbody>' +
          ops.courses.slice().sort(function (a, b) { return b.attendance - a.attendance; }).map(function (o) {
            var c = FL.data.courses.filter(function (x) { return x.id === o.id; })[0];
            return '<tr><td><b style="font-weight:600">' + (c ? c.name : o.id) + '</b></td>' +
              '<td>' + (c ? FL.esc(c.teacher) : '—') + '</td>' +
              '<td class="num">' + (c ? c.students : '—') + '</td>' +
              '<td><div class="metric-cell"><div class="mini-track' + (o.attendance < 85 ? ' warn' : '') + '"><i style="width:' + o.attendance + '%"></i></div>' +
                '<span class="mono" style="font-size:11.5px">' + o.attendance + '%</span></div></td>' +
              '<td class="num">' + o.homework + '%</td>' +
              '<td class="num">' + o.video.toLocaleString() + '</td></tr>';
          }).join('') +
        '</tbody></table></div>' +
      '</div>' +
      '<div class="stack">' +
        '<div class="panel">' +
          '<div class="panel-head"><h3>模考组织</h3><span class="tag line">2026 秋季</span></div>' +
          '<div class="panel-body">' + ops.mocks.map(function (m) {
            if (m.state) {
              return '<div style="padding:9px 0;border-bottom:1px dashed var(--line)">' +
                '<div class="row" style="justify-content:space-between"><span style="font-size:12.5px">' + m.name + '</span><span class="tag line">待开考</span></div>' +
                '<div class="li-sub" style="font-size:11px;color:var(--faint);margin-top:3px">' + m.date + ' · 已报名 386 人</div></div>';
            }
            return '<div style="padding:9px 0;border-bottom:1px dashed var(--line)">' +
              '<div class="row" style="justify-content:space-between"><span style="font-size:12.5px">' + m.name + '</span>' +
                '<span class="mono" style="font-size:11.5px">' + m.n + ' 人</span></div>' +
              '<div class="row" style="justify-content:space-between;margin-top:4px;font-size:11px;color:var(--faint)">' +
                '<span>' + m.date + ' · 均分 ' + m.avg + '</span><span>过线率 ' + m.pass + '%</span></div>' +
              '<div class="bar-track" style="margin-top:6px"><i class="' + (m.pass >= 60 ? 'ok' : m.pass >= 45 ? 'warn' : 'bad') + '" style="width:' + m.pass + '%"></i></div></div>';
          }).join('') +
          '<button class="btn" id="opMock" style="width:100%;margin-top:14px">组织下一场模考</button></div>' +
        '</div>' +
        '<div class="panel">' +
          '<div class="panel-head"><h3>周运行趋势</h3><span class="sub">近 4 周</span></div>' +
          '<div class="panel-body">' + ops.weeks.map(function (w) {
            return '<div class="row" style="justify-content:space-between;font-size:12px;padding:6px 0">' +
              '<span style="color:var(--muted)">' + w.label + '</span>' +
              '<span class="mono">到课 ' + w.attendance + '% · 作业 ' + w.homework + '% · 活跃 ' + w.active + '%</span></div>';
          }).join('') +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>' +

    '<div class="grid g-main" style="margin-top:16px">' +
      '<div class="panel">' +
        '<div class="panel-head"><h3>实践教学基地</h3><span class="tag line">5 类 · ' + baseTotal + ' 个</span></div>' +
        '<div class="panel-body tight"><table class="tbl">' +
          '<thead><tr><th>基地类型</th><th>数量</th><th>说明</th></tr></thead><tbody>' +
          FL.data.affiliates.summary.map(function (s) {
            return '<tr><td><b style="font-weight:600">' + s.type + '</b></td><td class="num">' + s.n + '</td>' +
              '<td style="color:var(--muted)">' + s.foot + '</td></tr>';
          }).join('') +
        '</tbody></table></div>' +
      '</div>' +
      '<div class="panel">' +
        '<div class="panel-head"><h3>实习基地联盟</h3><a class="btn ghost sm" href="#/gateway">全部</a></div>' +
        '<div class="panel-body tight"><table class="tbl">' +
          '<thead><tr><th>学校</th><th>所在盟市</th><th>指导教师</th><th>实习学生</th></tr></thead><tbody>' +
          FL.data.affiliates.hospitals.map(function (h) {
            return '<tr><td><b style="font-weight:600">' + FL.esc(h.name) + '</b></td><td>' + h.county + '</td>' +
              '<td class="num">' + h.teachers + '</td><td class="num">' + h.interns + '</td></tr>';
          }).join('') +
        '</tbody></table></div>' +
      '</div>' +
    '</div>';
};

FL.mount['admin/ops'] = function (root) {
  var ex = document.getElementById('opsExport');
  ex && ex.addEventListener('click', function () { FL.toast('运行简报已生成（演示），含课程、资源、模考三类数据'); });
  var om = document.getElementById('opMock');
  om && om.addEventListener('click', function () {
    FL.modal({
      eyebrow: '模考组织',
      title: '第四次全真模考',
      body: '<dl class="kv"><dt>时间</dt><dd>2026-11-22 09:00 — 11:30</dd>' +
        '<dt>对象</dt><dd>2023 级汉语言文学（师范）、教育学、英语（师范）</dd>' +
        '<dt>题量</dt><dd>600 题 · 按考试大纲比例组卷</dd>' +
        '<dt>已报名</dt><dd>386 人</dd></dl>',
      foot: '<button class="btn" data-close>取消</button><button class="btn primary" id="opMockOk">确认发布</button>'
    });
    var ok = document.getElementById('opMockOk');
    ok && ok.addEventListener('click', function () { FL._modalClose(); FL.toast('已发布模考通知，学生端任务同步生成'); });
  });
};

/* ============================================================ 专业建设与评估 */
FL.views['admin/evaluation'] = function () {
  var ev = FL.data.evaluation;
  var f = FL.state.evalCollege || 'all';
  var majors = ev.majors.filter(function (m) { return f === 'all' || m.college === f; });
  var totalInd = majors.length * ev.defs.length;
  var metInd = 0;
  majors.forEach(function (m) { metInd += m.values.filter(function (v, i) { return v >= ev.defs[i].min; }).length; });
  var avg = majors.length ? Math.round(majors.reduce(function (a, m) { return a + m.score; }, 0) / majors.length) : 0;
  var names = {};
  majors.forEach(function (m) { names[m.name] = 1; });
  var gaps = ev.gaps.filter(function (g) { return f === 'all' || names[g.major]; });

  return '<div class="page-head">' +
      '<div><div class="eyebrow">专业建设 · 认证与评估</div><h1>专业建设与评估指标</h1></div>' +
      '<div class="head-actions"><button class="btn primary" id="evalExport">' + FL.icon('doc') + '导出评估台账</button></div>' +
    '</div>' +

    '<div class="row" style="justify-content:space-between;margin-bottom:16px;gap:12px;flex-wrap:wrap">' +
      '<div class="seg" id="evalCollege">' +
        [['all', '全部学院'], ['文学院', '文学院'], ['教育科学学院', '教育科学学院'], ['外国语学院', '外国语学院']].map(function (p) {
          return '<button class="' + (f === p[0] ? 'on' : '') + '" data-ec="' + p[0] + '">' + p[1] + '</button>';
        }).join('') + '</div>' +
      '<span class="tag line">' + majors.length + ' 个专业 · ' + ev.defs.length + ' 项认证指标</span>' +
    '</div>' +

    '<div class="kpi-row" style="margin-bottom:16px">' +
      '<div class="kpi"><div class="k-label">参评专业</div><div class="k-value">' + majors.length + '<small>个</small></div><div class="k-foot">汉语言文学（师范）、教育学、英语（师范）、小学教育</div></div>' +
      '<div class="kpi"><div class="k-label">指标达成</div><div class="k-value">' + metInd + '<small>/ ' + totalInd + '</small></div><div class="k-foot">达成率 ' + FL.pct(metInd, totalInd) + '%</div></div>' +
      '<div class="kpi"><div class="k-label">待改进项</div><div class="k-value">' + gaps.length + '<small>项</small></div><div class="k-foot">已明确责任单位与时限</div></div>' +
      '<div class="kpi"><div class="k-label">平均达成分</div><div class="k-value">' + avg + '<small>分</small></div><div class="k-foot">按专业自评加权</div></div>' +
    '</div>' +

    '<div class="grid g-2" style="margin-bottom:16px">' + majors.map(function (m) {
      var met = m.values.filter(function (v, i) { return v >= ev.defs[i].min; }).length;
      return '<div class="panel"><div class="panel-head">' +
          '<h3>' + m.name + '<span class="sub">' + m.college + '</span></h3>' +
          '<span class="tag line">' + m.review + '</span></div>' +
        '<div class="panel-body">' +
          '<div class="eval-score" style="margin-bottom:14px">' +
            FL.ring(m.score, { size: 66, stroke: 5, color: m.score >= 80 ? 'var(--s-ok)' : m.score >= 75 ? 'var(--s-warn)' : 'var(--s-bad)' }) +
            '<div><div class="es-val">' + m.score + '<small> / 100</small></div>' +
              '<div style="font-size:11px;color:var(--faint);margin-top:3px">' + m.cert + '</div>' +
              '<div style="font-size:11px;color:var(--muted);margin-top:2px">指标达成 ' + met + ' / ' + ev.defs.length + '</div></div>' +
          '</div>' +
          ev.defs.map(function (d, i) {
            var ok = m.values[i] >= d.min;
            var val = m.values[i] + (d.unit || '');
            return '<div class="row" style="justify-content:space-between;gap:10px;padding:7px 0;border-top:1px dashed var(--line);font-size:12px">' +
              '<span style="color:var(--ink-2)">' + d.name + '</span>' +
              '<span class="row" style="gap:8px"><span class="mono" style="font-size:11px;color:var(--faint)">' + val + '</span>' +
                '<span class="tag ' + (ok ? 'ok' : 'bad') + ' sm">' + (ok ? '达成' : '差距') + '</span></span></div>';
          }).join('') +
        '</div></div>';
    }).join('') + '</div>' +

    '<div class="panel">' +
      '<div class="panel-head"><h3>差距与改进</h3><span class="tag warn">' + gaps.length + ' 项</span></div>' +
      '<div class="panel-body tight"><table class="tbl"><thead><tr><th>指标</th><th>专业</th><th>差距</th><th>改进动作</th><th>责任单位</th><th>时限</th><th></th></tr></thead><tbody>' +
        (gaps.length ? gaps.map(function (g) {
          return '<tr><td>' + g.item + '</td><td>' + g.major + '</td><td><span class="tag bad sm">' + g.gap + '</span></td>' +
            '<td>' + g.action + '</td><td>' + g.owner + '</td><td class="mono">' + g.due + '</td>' +
            '<td><button class="btn ghost sm" data-gap="' + g.item + '">建任务</button></td></tr>';
        }).join('') : '<tr><td colspan="7" style="text-align:center;color:var(--faint);padding:24px">该学院暂无差距项</td></tr>') +
      '</tbody></table></div>' +
    '</div>';
};

FL.mount['admin/evaluation'] = function (root) {
  document.getElementById('evalCollege').addEventListener('click', function (e) {
    var b = e.target.closest('[data-ec]');
    if (!b) return;
    FL.state.evalCollege = b.getAttribute('data-ec');
    FL.render();
  });
  root.querySelectorAll('[data-gap]').forEach(function (b) {
    b.addEventListener('click', function () {
      FL.modal({
        eyebrow: '改进任务',
        title: b.getAttribute('data-gap'),
        body: '<div class="form-grid">' +
            '<div class="field"><label>责任单位</label><select class="select"><option>教育科学学院</option><option>外国语学院</option><option>教务处</option></select></div>' +
            '<div class="field"><label>完成时限</label><select class="select"><option>2026-12-20</option><option>2026-12-31</option><option>2027-01-15</option></select></div>' +
          '</div>' +
          '<div class="field" style="margin-top:14px"><label>改进动作</label>' +
            '<textarea class="comment">' + FL.esc(b.closest('tr').children[3].textContent) + '</textarea></div>',
        foot: '<button class="btn" data-close>取消</button><button class="btn primary" id="gapOk">生成任务</button>'
      });
      var ok = document.getElementById('gapOk');
      ok && ok.addEventListener('click', function () { FL._modalClose(); FL.toast('已生成改进任务并通知责任单位'); });
    });
  });
  var ex = document.getElementById('evalExport');
  ex && ex.addEventListener('click', function () { FL.toast('评估台账已导出（演示），含指标、差距与改进任务'); });
};

