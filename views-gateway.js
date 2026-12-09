/* 视图 · 校地协同与教育实习双选专区（跨角色共享） */

FL.views.gateway = function () {
  var langs = ['全部', '中文', '蒙古文', 'English'];
  var cur = FL.state.lang || '全部';
  var packs = FL.data.gateway.packs.filter(function (p) {
    return cur === '全部' || p.langs.indexOf(cur) > -1;
  });

  return '<div class="page-head">' +
      '<div><div class="eyebrow">校地协同 · 教育实习</div><h1>校地协同：教育实习双选</h1></div>' +
      '<div class="head-actions"><a class="btn" href="#/portal">' + FL.icon('home') + '返回门户</a>' +
        '<button class="btn primary" id="newPack">' + FL.icon('plus') + '发起教育实习双选</button></div>' +
    '</div>' +

    '<div class="gate-map" style="margin-bottom:16px">' +
      '<div class="gm-img" style="background-image:url(\'assets/gateway.jpg\')"></div>' +
      '<div class="gm-inner">' +
        '<h4>双选合作节点</h4><div class="gm-sub">教育实习基地 · 旗县教学点 · 盟市教研单位</div>' +
        '<div class="gate-nodes">' +
          FL.data.gateway.nodes.map(function (n) {
            return '<div class="gate-node"><b>' + n.place + '</b><span>' + n.org + '</span>' +
              '<div class="gn-stat"><span>在学 <b>' + n.people + '</b> 人</span><span>资源包 <b>' + n.packs + '</b> 个</span></div></div>';
          }).join('') +
        '</div>' +
      '</div>' +
    '</div>' +

    '<div class="panel" style="margin-bottom:16px">' +
      '<div class="panel-head"><h3>教育实习双选单位</h3>' +
        '<span class="tag line">' + FL.data.affiliates.hospitals.length + ' 所 · 覆盖 12 个盟市</span></div>' +
      '<div class="panel-body tight"><table class="tbl">' +
        '<thead><tr><th>学校</th><th>所在盟市</th><th>类型</th><th>班级数</th><th>指导教师</th><th>实习学生</th><th>特色方向</th></tr></thead><tbody>' +
        FL.data.affiliates.hospitals.map(function (h) {
          return '<tr><td><b style="font-weight:600">' + FL.esc(h.name) + '</b></td>' +
            '<td>' + h.county + '</td><td><span class="tag sm line">' + h.type + '</span></td>' +
            '<td class="num">' + h.beds + '</td><td class="num">' + h.teachers + '</td>' +
            '<td class="num">' + h.interns + '</td><td style="color:var(--muted)">' + h.focus + '</td></tr>';
        }).join('') +
      '</tbody></table></div>' +
    '</div>' +

    '<div class="grid g-main">' +
      '<div class="panel">' +
        '<div class="panel-head"><h3>资源包<span class="sub">' + packs.length + ' 个</span></h3>' +
          '<div class="lang-chips" id="langChips">' +
            langs.map(function (l) {
              return '<button class="' + (cur === l ? 'on' : '') + '" data-lang="' + l + '">' + l + '</button>';
            }).join('') +
          '</div></div>' +
        '<div class="panel-body tight">' +
          (packs.length ? '<table class="tbl"><thead><tr><th>资源包</th><th>语种</th><th>资源数</th><th>授权对象</th><th>状态</th><th>有效期</th></tr></thead><tbody>' +
            packs.map(function (p) {
              return '<tr><td><b style="font-weight:600">' + FL.esc(p.name) + '</b></td>' +
                '<td>' + p.langs.map(function (l) { return '<span class="tag sm line" style="margin-right:3px">' + l + '</span>'; }).join('') + '</td>' +
                '<td class="num">' + p.items + '</td><td>' + p.audience + '</td>' +
                '<td><span class="tag ' + (p.state === '已授权' ? 'ok' : 'warn') + '">' + p.state + '</span></td>' +
                '<td class="num" style="color:var(--muted)">' + p.valid + '</td></tr>';
            }).join('') + '</tbody></table>'
            : '<div class="empty"><b>该语种暂无资源包</b></div>') +
        '</div>' +
      '</div>' +

      '<div class="stack">' +
        '<div class="panel"><div class="panel-head"><h3>授权范围</h3></div><div class="panel-body">' +
          '<div class="row" style="justify-content:space-between;font-size:12.5px;padding:7px 0"><span>授权方式</span><span>按资源包 · 设有效期</span></div>' +
          '<div class="row" style="justify-content:space-between;font-size:12.5px;padding:7px 0"><span>到期处理</span><span>自动回收，不静默续期</span></div>' +
          '<div class="row" style="justify-content:space-between;font-size:12.5px;padding:7px 0"><span>数据隔离</span><span>独立数据域</span></div>' +
          '<div class="row" style="justify-content:space-between;font-size:12.5px;padding:7px 0"><span>禁止包含</span><span>成绩 · 学情 · 未脱敏试题</span></div>' +
        '</div></div>' +
        '<div class="panel"><div class="panel-head"><h3>乡村教育与旗县教学点</h3></div><div class="panel-body">' +
          '<div class="row" style="gap:6px;flex-wrap:wrap;margin-top:12px">' +
            FL.data.counties.map(function (c) {
              return '<span class="tag sm line">' + c.short + ' · ' + c.res + '</span>';
            }).join('') +
          '</div>' +
          '<button class="btn" style="width:100%;margin-top:14px" id="grass">查看乡村教学能力包</button>' +
        '</div></div>' +
      '</div>' +
    '</div>' +

    '<div class="grid g-main" style="margin-top:16px">' +
      '<div class="panel"><div class="panel-head"><h3>区域基础教育关注点</h3></div>' +
        '<div class="panel-body tight"><table class="tbl">' +
          '<thead><tr><th>主题</th><th>主要情境</th><th>支持重点</th><th>对应资源</th></tr></thead><tbody>' +
          [['复式教学', '牧区小班额与混龄教学', '分层任务与自主学习设计', '乡村教育案例库'],
           ['留守儿童支持', '青壮年外出务工家庭', '学习习惯与心理支持', '心理健康教育专题包'],
           ['双语教学', '民族地区国家通用语言教学', '语言衔接与课堂表达', '双语教学资源包'],
           ['心理健康', '青春期情绪与行为问题', '筛查、辅导与家校协同', '心理健康教育专题包']].map(function (r) {
            return '<tr><td><b style="font-weight:600">' + r[0] + '</b></td><td>' + r[1] + '</td>' +
              '<td style="color:var(--muted)">' + r[2] + '</td><td>' + r[3] + '</td></tr>';
          }).join('') +
        '</tbody></table></div>' +
      '</div>' +

      '<div class="panel"><div class="panel-head"><h3>课堂教学常用语对照<span class="sub">中文 · English · Монгол</span></h3></div>' +
        '<div class="panel-body tight"><table class="tbl">' +
          '<thead><tr><th>中文</th><th>English</th><th>蒙古语</th></tr></thead><tbody>' +
          FL.data.crossLang.map(function (w) {
            return '<tr><td>' + w.cn + '</td><td>' + w.en + '</td><td>' + w.mn + '</td></tr>';
          }).join('') +
        '</tbody></table></div>' +
      '</div>' +
    '</div>';

};

FL.mount.gateway = function (root) {
  var chips = document.getElementById('langChips');
  chips && chips.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    FL.state.lang = b.getAttribute('data-lang');
    FL.render();
  });
  var ap = document.getElementById('apply');
  ap && ap.addEventListener('click', function () {
    FL.modal({
      eyebrow: '联盟账号',
      title: '申请联盟账号与资源包授权',
      body: '<dl class="kv"><dt>机构类型</dt><dd>教育实习基地 / 盟市教研单位 / 中小学 / 旗县教学点</dd>' +
        '<dt>所需资源包</dt><dd>国家通用语言文字教学资源包、教师资格考试冲刺包</dd>' +
        '<dt>有效期</dt><dd>默认 1 年，到期自动回收</dd><dt>审批</dt><dd>校级审批 → 生成机构账号</dd></dl>',
      foot: '<button class="btn" data-close>取消</button><button class="btn primary" id="apOk">提交申请</button>'
    });
    var ok = document.getElementById('apOk');
    ok && ok.addEventListener('click', function () { FL._modalClose(); FL.toast('已提交申请，等待校级审批'); });
  });
  var np = document.getElementById('newPack');
  np && np.addEventListener('click', function () {
    FL.modal({
      eyebrow: '教育实习双选',
      title: '发起教育实习双选',
      body: '<dl class="kv"><dt>实习类型</dt><dd>教育见习 / 教学实习 / 顶岗实习</dd>' +
        '<dt>双选对象</dt><dd>师范生 / 教育实习基地 / 旗县教学点</dd><dt>双选周期</dt><dd>岗位发布 → 学生报名 → 基地确认</dd></dl>' +
        '<p style="font-size:11.5px;color:var(--faint);margin-top:12px;line-height:1.8">双选结果将同步至学生个人空间的教育实习板块与指导教师工作台。</p>',
      foot: '<button class="btn primary" data-close>知道了</button>'
    });
  });
  var g = document.getElementById('grass');
  g && g.addEventListener('click', function () {
    FL.modal({
      eyebrow: '基层能力包',
      title: '乡村学校全科教学能力包',
      body: '<div class="src"><b>包含模块</b>复式教学组织 · 留守儿童支持 · 国家通用语言文字教学 · 心理健康教育 · 课程资源应用 · 乡村教研</div>',
      foot: '<button class="btn primary" data-close>关闭</button>'
    });
  });
};
