/* 内蒙古师范大学未来学习中心 · 原型数据
   所有数据均为演示用示例，不含真实学生信息，数值不构成任何教学结论。 */

window.FL = window.FL || {};

FL.data = {
  school: {
    name: '内蒙古师范大学',
    unit: '未来学习中心',
    en: 'INNER MONGOLIA NORMAL UNIVERSITY · FUTURE LEARNING CENTER',
    colleges: ['教育科学学院', '文学院', '数学科学学院', '外国语学院']
  },

  user: {
    student: { name: '苏日娜', initial: '苏', avatar: 'assets/avatar-student.png?v=20261208b10', meta: '2023 级 汉语言文学（师范）3 班', roleLabel: '学生' },
    teacher: { name: '王雪峰', initial: '王', avatar: 'assets/avatar-teacher.png?v=20261209b1', meta: '教育学院 · 课程负责人', roleLabel: '教师' },
    admin: { name: '赵明远', initial: '赵', meta: '教务处 · 教学运行', roleLabel: '管理者' }
  },

  /* 教师个人工作台展示的课程（演示用） */
  myCourses: ['c1', 'c2', 'c5'],

  /* 两个已建成的校级大模型（门户 AI 矩阵与角色端 AI 服务共用） */
  models: {
    huishi: '慧师师范教育大模型',
    math: '数学与应用数学学科大模型'
  },

  /* 四类教师资格考试 */
  exams: [
    {
      id: 'secondary', name: '初级/高级中学教师资格', short: '中学教资', org: '教育部教育考试院',
      target: true, days: 116, dateLabel: '2027 年 3 月 · 上半年笔试',
      total: 412, mastered: 186, warn: 74, weak: 58, untested: 94,
      modules: [
        { name: '综合素质', total: 104, mastered: 56 },
        { name: '教育知识与能力', total: 118, mastered: 62 },
        { name: '学科知识与教学能力', total: 96, mastered: 41 },
        { name: '教育法律法规', total: 48, mastered: 19 },
        { name: '教学设计与实施', total: 46, mastered: 8 }
      ],
      lastScore: 361, lastTotal: 600, passLine: 360,
      records: [
        { name: '第一次全真模考', date: '2026-09-28', score: 328, total: 600, pass: false },
        { name: '第二次全真模考', date: '2026-10-26', score: 352, total: 600, pass: false },
        { name: '第三次全真模考', date: '2026-11-09', score: 361, total: 600, pass: true }
      ]
    },
    {
      id: 'primary', name: '小学教师资格', short: '小学教资', org: '教育部教育考试院',
      target: false, days: 116, dateLabel: '2027 年 3 月 · 上半年笔试',
      total: 354, mastered: 168, warn: 58, weak: 47, untested: 81,
      modules: [
        { name: '综合素质', total: 126, mastered: 62 },
        { name: '教育教学知识与能力', total: 146, mastered: 74 },
        { name: '教育教学实践能力', total: 82, mastered: 32 }
      ],
      lastScore: 0, lastTotal: 600, passLine: 360, records: []
    },
    {
      id: 'kindergarten', name: '幼儿园教师资格', short: '幼教教资', org: '教育部教育考试院',
      target: false, days: 116, dateLabel: '2027 年 3 月 · 上半年笔试',
      total: 328, mastered: 172, warn: 52, weak: 39, untested: 65,
      modules: [
        { name: '综合素质', total: 164, mastered: 92 },
        { name: '保教知识与能力', total: 164, mastered: 80 }
      ],
      lastScore: 0, lastTotal: 600, passLine: 360, records: []
    },
    {
      id: 'vocational', name: '中等职业学校教师资格', short: '中职教资', org: '教育部教育考试院',
      target: false, days: 116, dateLabel: '2027 年 3 月 · 上半年笔试',
      total: 386, mastered: 203, warn: 61, weak: 44, untested: 78,
      modules: [
        { name: '综合素质', total: 104, mastered: 60 },
        { name: '教育知识与能力', total: 108, mastered: 58 },
        { name: '专业课知识与教学能力', total: 110, mastered: 53 },
        { name: '教育教学实践能力', total: 64, mastered: 32 }
      ],
      lastScore: 0, lastTotal: 600, passLine: 360, records: []
    }
  ],

  /* 考点（中学教师资格 · 综合素质与教育知识） */
  points: [
    { id: 'p01', name: '素质教育观的基本内涵与实施要求', module: '综合素质 · 职业理念', status: 'bad', acc: 0.42, imp: '高', n: 26, chapter: '现代教育技术应用 · 第 2 章 教育目的与素质教育', courses: ['现代教育技术应用'], source: '《中小学教师资格考试大纲（中学）》2024 年版 · 综合素质 · 职业理念 · 第 1 条' },
    { id: 'p02', name: '「以人为本」的学生观', module: '综合素质 · 职业理念', status: 'warn', acc: 0.66, imp: '高', n: 31, chapter: '现代教育技术应用 · 第 3 章 学生观', courses: ['现代教育技术应用'], source: '大纲 2024 版 · 综合素质 · 职业理念 · 第 2 条' },
    { id: 'p03', name: '教师职业角色的转变与专业发展', module: '综合素质 · 职业理念', status: 'ok', acc: 0.88, imp: '中', n: 22, chapter: '教师口语艺术 · 第 1 章 教师职业角色', courses: ['教师口语艺术', '现代教育技术应用'], source: '大纲 2024 版 · 综合素质 · 职业理念 · 第 3 条' },
    { id: 'p04', name: '教师职业道德规范与职业行为准则', module: '综合素质 · 教师职业道德', status: 'bad', acc: 0.51, imp: '高', n: 18, chapter: '教师口语艺术 · 第 2 章 职业道德规范', courses: ['教师口语艺术'], source: '大纲 2024 版 · 综合素质 · 教师职业道德 · 第 1 条' },
    { id: 'p05', name: '教育机智与职业行为的恰当处理', module: '综合素质 · 教师职业道德', status: 'ok', acc: 0.81, imp: '中', n: 15, chapter: '现代教育技术应用 · 第 8 章 教育机智', courses: ['现代教育技术应用'], source: '大纲 2024 版 · 综合素质 · 教师职业道德 · 第 3 条' },
    { id: 'p06', name: '中外文化常识（文学、艺术、科技）', module: '综合素质 · 文化素养', status: 'none', acc: 0, imp: '中', n: 0, chapter: '中国古代文学 · 第 1 章 文学常识', courses: ['中国古代文学'], source: '大纲 2024 版 · 综合素质 · 文化素养 · 第 1 条' },
    { id: 'p07', name: '逻辑推理与信息处理能力', module: '综合素质 · 基本能力', status: 'warn', acc: 0.62, imp: '高', n: 16, chapter: '人工智能与教育 · 第 6 章 信息处理', courses: ['人工智能与教育'], source: '大纲 2024 版 · 综合素质 · 基本能力 · 第 2 条' },
    { id: 'p08', name: '阅读理解与写作表达能力', module: '综合素质 · 基本能力', status: 'warn', acc: 0.64, imp: '中', n: 14, chapter: '教师口语艺术 · 第 2 章 教育写作', courses: ['教师口语艺术'], source: '大纲 2024 版 · 综合素质 · 基本能力 · 第 3 条' },
    { id: 'p09', name: '教师职业理念材料分析题的作答要点', module: '综合素质 · 材料分析', status: 'ok', acc: 0.86, imp: '高', n: 12, chapter: '现代教育技术应用 · 第 9 章 案例分析', courses: ['现代教育技术应用'], source: '大纲 2024 版 · 综合素质 · 材料分析 · 第 1 条' },
    { id: 'p10', name: '教育与社会、人的发展的关系', module: '教育知识与能力 · 教育基础', status: 'warn', acc: 0.68, imp: '高', n: 24, chapter: '现代教育技术应用 · 第 1 章 教育与社会', courses: ['现代教育技术应用'], source: '大纲 2024 版 · 教育知识与能力 · 教育基础 · 第 2 条' },
    { id: 'p11', name: '我国基础教育课程改革与课程设置', module: '教育知识与能力 · 中学课程', status: 'bad', acc: 0.47, imp: '高', n: 21, chapter: '现代教育技术应用 · 第 1 章 课程改革', courses: ['现代教育技术应用'], source: '大纲 2024 版 · 教育知识与能力 · 中学课程 · 第 3 条' },
    { id: 'p12', name: '教学过程的基本规律', module: '教育知识与能力 · 中学教学', status: 'bad', acc: 0.41, imp: '高', n: 33, chapter: '现代教育技术应用 · 第 3 章 教学过程', courses: ['现代教育技术应用'], source: '大纲 2024 版 · 教育知识与能力 · 中学教学 · 第 1 条' },
    { id: 'p13', name: '教学原则与常用教学方法', module: '教育知识与能力 · 中学教学', status: 'ok', acc: 0.86, imp: '中', n: 41, chapter: '现代教育技术应用 · 第 4 章 教学原则与方法', courses: ['现代教育技术应用'], source: '大纲 2024 版 · 教育知识与能力 · 中学教学 · 第 4 条' },
    { id: 'p14', name: '学习动机理论及其激发策略', module: '教育知识与能力 · 学习心理', status: 'bad', acc: 0.39, imp: '高', n: 29, chapter: '教育心理学 · 第 4 章 学习动机', courses: ['教育心理学'], source: '大纲 2024 版 · 教育知识与能力 · 学习心理 · 第 5 条' },
    { id: 'p15', name: '学习的迁移与知识、技能的形成', module: '教育知识与能力 · 学习心理', status: 'warn', acc: 0.63, imp: '中', n: 17, chapter: '教育心理学 · 第 5 章 学习迁移', courses: ['教育心理学'], source: '大纲 2024 版 · 教育知识与能力 · 学习心理 · 第 6 条' },
    { id: 'p16', name: '中学生认知发展与青春期心理特征', module: '教育知识与能力 · 发展心理', status: 'none', acc: 0, imp: '中', n: 0, chapter: '教育心理学 · 第 2 章 发展与个体差异', courses: ['教育心理学'], source: '大纲 2024 版 · 教育知识与能力 · 发展心理 · 第 1 条' },
    { id: 'p17', name: '中学生人格发展与社会性发展', module: '教育知识与能力 · 发展心理', status: 'ok', acc: 0.91, imp: '中', n: 27, chapter: '教育心理学 · 第 3 章 人格与社会性发展', courses: ['教育心理学'], source: '大纲 2024 版 · 教育知识与能力 · 发展心理 · 第 4 条' },
    { id: 'p18', name: '中学生心理健康教育与心理辅导', module: '教育知识与能力 · 心理辅导', status: 'bad', acc: 0.55, imp: '高', n: 18, chapter: '教育心理学 · 第 8 章 心理健康教育', courses: ['教育心理学', '教师口语艺术'], source: '大纲 2024 版 · 教育知识与能力 · 心理辅导 · 第 2 条' },
    { id: 'p19', name: '中学生品德发展的特点与规律', module: '教育知识与能力 · 德育', status: 'bad', acc: 0.28, imp: '高', n: 14, chapter: '现代教育技术应用 · 第 6 章 品德发展', courses: ['现代教育技术应用'], source: '大纲 2024 版 · 教育知识与能力 · 德育 · 第 1 条' },
    { id: 'p20', name: '德育原则、德育方法与途径', module: '教育知识与能力 · 德育', status: 'warn', acc: 0.71, imp: '高', n: 19, chapter: '现代教育技术应用 · 第 7 章 德育原理', courses: ['现代教育技术应用'], source: '大纲 2024 版 · 教育知识与能力 · 德育 · 第 5 条' },
    { id: 'p21', name: '班主任工作与班集体建设', module: '教育知识与能力 · 班级管理', status: 'ok', acc: 0.86, imp: '中', n: 20, chapter: '现代教育技术应用 · 第 10 章 班主任工作', courses: ['现代教育技术应用', '教师口语艺术'], source: '大纲 2024 版 · 教育知识与能力 · 班级管理 · 第 1 条' },
    { id: 'p22', name: '课堂管理与偶发事件的处理', module: '教育知识与能力 · 班级管理', status: 'warn', acc: 0.59, imp: '高', n: 16, chapter: '现代教育技术应用 · 第 6 章 课堂管理', courses: ['现代教育技术应用'], source: '大纲 2024 版 · 教育知识与能力 · 班级管理 · 第 3 条' },
    { id: 'p23', name: '语文文本解读与阅读教学设计', module: '学科知识与教学能力 · 语文', status: 'ok', acc: 0.91, imp: '中', n: 26, chapter: '中国古代文学 · 第 2 章 阅读教学', courses: ['中国古代文学'], source: '大纲 2024 版 · 学科知识与教学能力（语文）· 阅读教学 · 第 1 条' },
    { id: 'p24', name: '写作教学设计与作文评改', module: '学科知识与教学能力 · 语文', status: 'warn', acc: 0.62, imp: '高', n: 18, chapter: '中国古代文学 · 第 4 章 写作教学', courses: ['中国古代文学', '教师口语艺术'], source: '大纲 2024 版 · 学科知识与教学能力（语文）· 写作教学 · 第 3 条' },
    { id: 'p25', name: '数学思想方法与解题教学', module: '学科知识与教学能力 · 数学', status: 'warn', acc: 0.57, imp: '高', n: 22, chapter: '数学分析 · 第 3 章 解题教学', courses: ['数学分析'], source: '大纲 2024 版 · 学科知识与教学能力（数学）· 解题教学 · 第 2 条' },
    { id: 'p26', name: '英语听说教学的课堂组织', module: '学科知识与教学能力 · 英语', status: 'none', acc: 0, imp: '低', n: 0, chapter: '中学英语教学设计 · 第 5 章 听说教学', courses: ['中学英语教学设计'], source: '大纲 2024 版 · 学科知识与教学能力（英语）· 听说教学 · 第 1 条' },
    { id: 'p27', name: '《教育法》确立的基本教育制度', module: '教育法律法规 · 教育法', status: 'ok', acc: 0.82, imp: '中', n: 20, chapter: '教育法规 · 第 1 章 教育基本制度', courses: ['现代教育技术应用'], source: '大纲 2024 版 · 综合素质 · 教育法律法规 · 第 1 条' },
    { id: 'p28', name: '《未成年人保护法》中的学校保护', module: '教育法律法规 · 未成年人保护', status: 'warn', acc: 0.64, imp: '中', n: 14, chapter: '教育法规 · 第 3 章 未成年人保护', courses: ['现代教育技术应用'], source: '大纲 2024 版 · 综合素质 · 教育法律法规 · 第 4 条' },
    { id: 'p29', name: '教案设计与教学目标撰写', module: '教学设计与实施 · 教学设计', status: 'bad', acc: 0.45, imp: '高', n: 18, chapter: '现代教育技术应用 · 第 7 章 教学设计', courses: ['现代教育技术应用', '中国古代文学'], source: '大纲 2024 版 · 综合素质 · 教学设计与实施 · 第 1 条' }
  ],

  /* 课程 */
  courses: [
    { id: 'c1', name: '现代教育技术应用', college: '教育学院', type: '线上线下混合式课程', teacher: '边琦', level: '国家级', year: '2023', terms: '2026 秋季', points: 142, direct: 96, indirect: 23, none: 23, visits: 2140, students: 148, state: '运行中' },
    { id: 'c2', name: '人工智能与教育', college: '教育学院', type: '线上课程', teacher: '张宏丽', level: '自治区级', year: '2025', terms: '2026 秋季', points: 96, direct: 61, indirect: 21, none: 14, visits: 1680, students: 148, state: '运行中' },
    { id: 'c3', name: '中国古代文学', college: '文学院', type: '线下课程', teacher: '陆有富', level: '国家级', year: '2025', terms: '2026 秋季', points: 118, direct: 74, indirect: 26, none: 18, visits: 1420, students: 148, state: '运行中' },
    { id: 'c4', name: '教师口语艺术', college: '文学院', type: '线上课程', teacher: '马晓华', level: '国家级', year: '2025', terms: '2026 秋季', points: 88, direct: 52, indirect: 19, none: 17, visits: 980, students: 96, state: '运行中' },
    { id: 'c5', name: '教育心理学', college: '心理学院', type: '线上课程', teacher: '乌云特娜', level: '自治区级', year: '2021', terms: '2026 秋季', points: 76, direct: 44, indirect: 18, none: 14, visits: 860, students: 96, state: '运行中' },
    { id: 'c6', name: '心理学导论', college: '心理学院', type: '线下课程', teacher: '七十三', level: '国家级', year: '2023', terms: '2026 秋季', points: 108, direct: 82, indirect: 14, none: 12, visits: 1960, students: 132, state: '运行中' },
    { id: 'c7', name: '中学英语教学设计', college: '外国语学院', type: '线下课程', teacher: '那日苏', level: '自治区级', year: '2025', terms: '2026 秋季', points: 92, direct: 58, indirect: 20, none: 14, visits: 740, students: 62, state: '运行中' },
    { id: 'c8', name: '数学分析', college: '数学科学学院', type: '线下课程', teacher: '吴嘎日迪', level: '国家级', year: '2023', terms: '2026 秋季', points: 64, direct: 39, indirect: 17, none: 8, visits: 3120, students: 286, state: '运行中' }
  ],

  /* 教师端：未覆盖考点（现代教育技术应用） */
  uncovered: [
    { name: '学习动机理论及其激发策略', module: '学习心理', reason: '课程章节未展开', students: 148, imp: '高' },
    { name: '德育原则、德育方法与途径', module: '德育', reason: '仅在案例中提及', students: 148, imp: '中' },
    { name: '教案设计与教学目标撰写', module: '教学设计', reason: '课时不足未讲', students: 148, imp: '高' },
    { name: '中学生心理健康教育与心理辅导', module: '心理辅导', reason: '内容缺失', students: 148, imp: '高' },
    { name: '课堂管理与偶发事件的处理', module: '班级管理', reason: '课程未覆盖', students: 96, imp: '低' }
  ],

  /* 教师端：班级 */
  classes: [
    { id: 'k1', name: '2023 级汉语言文学（师范）3 班', n: 48, avg: 74.2, pass: 87.5, top: '素质教育观的基本内涵与实施要求', trend: '+6.2' },
    { id: 'k2', name: '2023 级汉语言文学（师范）4 班', n: 50, avg: 71.8, pass: 82.0, top: '学习动机理论及其激发策略', trend: '+3.4' },
    { id: 'k3', name: '2022 级教育学 1 班', n: 50, avg: 78.6, pass: 92.0, top: '教学过程的基本规律', trend: '+8.1' }
  ],

  dist: [
    { band: '90—100', n: 6 }, { band: '80—89', n: 14 }, { band: '70—79', n: 17 },
    { band: '60—69', n: 8 }, { band: '60 以下', n: 3 }
  ],

  /* 管理端 */
  colleges: [
    { name: '文学院', signup: 386, attended: 371, passed: 291, rate: 78.4, cov: 64, delta: 2.6, majors: [{ name: '汉语言文学（师范）', rate: 79.6, n: 286 }, { name: '汉语国际教育', rate: 76.5, n: 85 }] },
    { name: '教育科学学院', signup: 214, attended: 209, passed: 172, rate: 82.1, cov: 76, delta: 4.1, majors: [{ name: '教育学', rate: 83.4, n: 168 }, { name: '小学教育', rate: 75.6, n: 41 }] },
    { name: '外国语学院', signup: 74, attended: 69, passed: 49, rate: 71.6, cov: 58, delta: -1.2, majors: [{ name: '英语（师范）', rate: 71.6, n: 69 }] },
    { name: '计算机科学技术学院', signup: 0, attended: 0, passed: 0, rate: null, cov: 61, delta: null, majors: [] }
  ],

  trend: [
    { year: '2022', rate: 68.4 }, { year: '2023', rate: 71.2 }, { year: '2024', rate: 74.8 },
    { year: '2025', rate: 76.1 }, { year: '2026', rate: 78.9 }
  ],

  collegeWeak: [
    { point: '学习动机理论及其激发策略', college: '教育科学学院', weakRate: 0.68, courses: '教育心理学', cov: '未覆盖' },
    { point: '教案设计与教学目标撰写', college: '教育科学学院', weakRate: 0.61, courses: '现代教育技术应用', cov: '部分覆盖' },
    { point: '教学原则与常用教学方法', college: '文学院', weakRate: 0.57, courses: '现代教育技术应用', cov: '部分覆盖' },
    { point: '教学过程的基本规律', college: '文学院', weakRate: 0.53, courses: '现代教育技术应用', cov: '已覆盖' },
    { point: '中学生心理健康教育与心理辅导', college: '外国语学院', weakRate: 0.49, courses: '教育心理学', cov: '未覆盖' }
  ],

  /* 资源治理 */
  resources: [
    { name: '现代教育技术应用（智慧课程）', type: '智慧课程', college: '教育学院', owner: '边琦', state: '已上架', update: '2026-11-12' },
    { name: '人工智能与教育（智慧课程）', type: '智慧课程', college: '教育学院', owner: '张宏丽', state: '已上架', update: '2026-11-10' },
    { name: '慧师师范教育大模型', type: '专业垂直模型', college: '教育学院', owner: '边琦', state: '已上架', update: '2026-11-16' },
    { name: '数学与应用数学学科大模型', type: '专业垂直模型', college: '数学科学学院', owner: '吴嘎日迪', state: '已上架', update: '2026-11-16' },
    { name: '中国古代文学（智慧课程）', type: '智慧课程', college: '文学院', owner: '陆有富', state: '已上架', update: '2026-11-08' },
    { name: '教师口语艺术（智慧课程）', type: '智慧课程', college: '文学院', owner: '马晓华', state: '已上架', update: '2026-10-19' },
    { name: '教育心理学（智慧课程）', type: '智慧课程', college: '心理学院', owner: '乌云特娜', state: '已接入', update: '2026-11-02' },
    { name: '心理学导论（数字教材）', type: '数字教材', college: '心理学院', owner: '七十三', state: '已上架', update: '2026-11-06' },
    { name: '中学英语教学设计（智慧课程）', type: '智慧课程', college: '外国语学院', owner: '那日苏', state: '已上架', update: '2026-11-06' },
    { name: '数学分析（数字教材）', type: '数字教材', college: '数学科学学院', owner: '吴嘎日迪', state: '已上架', update: '2026-11-05' },
    { name: '教师资格面试模拟仿真', type: '虚拟仿真', college: '教育学院', owner: '边琦', state: '已上架', update: '2026-11-11' },
    { name: '中华经典诵读资源库', type: '资源包', college: '文学院', owner: '陆有富', state: '待审核', update: '2026-11-14' },
    { name: '师范生教学技能实训视频库', type: '资源包', college: '教育学院', owner: '边琦', state: '接入异常', update: '2026-11-05' }
  ],

  /* 待办 */
  tasks: [
    { id: 't1', title: '完成《教育心理学》学习心理专项练习（26 题）', sub: '系统按薄弱考点生成 · 建议 30 分钟', tag: '考证', tagCls: 'bad', due: '今天 21:00 前', dueCls: 'bad', done: false },
    { id: 't2', title: '全真模考（第四次）· 中学教资综合素质', sub: '150 题 · 限时 120 分钟 · 本周日 09:00 开考', tag: '模考', tagCls: 'warn', due: '11 月 22 日 09:00', dueCls: 'warn', done: false },
    { id: 't3', title: '教师资格考试网上报名', sub: '中小学教师资格考试网 · 需提前准备学历与普通话证书', tag: '节点', tagCls: 'bad', due: '2027 年 1 月开放', dueCls: '', done: false },
    { id: 't4', title: '《现代教育技术应用》第 4 章 教学原则 · 课堂任务', sub: '王雪峰 · 提交教学设计方案', tag: '课程', tagCls: '', due: '11 月 19 日 23:59', dueCls: '', done: false },
    { id: 't5', title: '教资面试 · 结构化问答自测', sub: '教师技能实训中心 · 建议预约 11 月 20 日 14:00', tag: '技能', tagCls: 'ok', due: '11 月 20 日', done: false },
    { id: 't6', title: '阅读《内蒙古地区中小学教师专业发展》综述', sub: '科研导航 · 来自「我的追踪」', tag: '科研', tagCls: '', due: '本周内', done: true }
  ],

  notices: [
    { text: '第四次全真模考将于 11 月 22 日 09:00 开考', tag: '模考', time: '10 分钟前', type: '模考' },
    { text: '《教育心理学》新增 3 个考点练习题（学习动机 / 学习迁移 / 心理辅导）', tag: '课程', time: '2 小时前', type: '课程' },
    { text: '教师资格考试报名预计 1 月开放，请提前准备材料', tag: '节点', time: '昨天', type: '节点' }
  ],

  /* 教学技能 / 面试实训 */
  skills: {
    stations: [
      { id: 's1', name: '第一站 · 结构化问答', desc: '限时回答教育情境类问题，考核教育理念与临场应变', points: ['职业认知与教育理念', '教育情境分析', '语言表达与条理', '时间控制'], ready: 62, total: 4, site: '教师技能实训中心 A 区' },
      { id: 's2', name: '第二站 · 试讲（模拟上课）', desc: '现场抽题，10 分钟无生课堂，考核教学设计实施', points: ['教学目标与重难点', '教学环节完整', '板书与语言', '课堂互动设计'], ready: 48, total: 4, site: '教师技能实训中心 B 区' },
      { id: 's3', name: '第三站 · 答辩', desc: '针对试讲内容回答考官提问，考核反思与理论支撑', points: ['教学反思深度', '教育学心理学术语', '应变与观点表达', '专业素养'], ready: 55, total: 4, site: '教师技能实训中心 C 区' },
      { id: 's4', name: '第四站 · 教学基本功', desc: '三笔字、普通话与课件制作等基本功综合测评', points: ['钢笔字与粉笔字', '普通话朗读与口语', '课件与板书设计', '多媒体技术应用'], ready: 38, total: 4, site: '教师技能实训中心 D 区 · 基本功实训室' }
    ],
    osce: [
      { date: '11 月 20 日', time: '14:00—17:30', site: 'A 区 3 号考场', role: '考生', state: '已预约' },
      { date: '11 月 27 日', time: '09:00—12:00', site: 'C 区 1 号考场', role: '考生', state: '待确认' },
      { date: '12 月 04 日', time: '14:00—17:30', site: 'B 区 2 号考场', role: '模拟考官', state: '可报名' }
    ]
  },

  /* 边疆基础教育与校地服务 */
  gateway: {
    nodes: [
      { place: '呼伦贝尔 · 海拉尔', org: '呼伦贝尔教育实习基地联盟', people: 46, packs: 3 },
      { place: '兴安盟 · 乌兰浩特', org: '兴安盟基础教育实习基地', people: 32, packs: 2 },
      { place: '锡林郭勒 · 锡林浩特', org: '锡林郭勒盟民族教育学校', people: 28, packs: 2 }
    ],
    packs: [
      { name: '国家通用语言文字教学资源包', langs: ['中文'], items: 42, audience: '盟市教学点', state: '已授权', valid: '2027-06-30' },
      { name: '民族地区双语教学能力包', langs: ['中文', '蒙古文'], items: 58, audience: '教学点 · 留学生', state: '已授权', valid: '2027-06-30' },
      { name: '乡村小学全科教学包', langs: ['中文'], items: 31, audience: '旗县教学点', state: '待审核', valid: '—' },
      { name: '教师资格考试冲刺包（中学）', langs: ['中文', 'English'], items: 126, audience: '教学点', state: '已授权', valid: '2027-08-31' },
      { name: '心理健康教育能力包', langs: ['中文'], items: 74, audience: '中小学 · 教学点', state: '待审核', valid: '—' },
      { name: '草原文化与生态文明专题', langs: ['中文', '蒙古文'], items: 19, audience: '校内 · 教学点', state: '已授权', valid: '2027-12-31' }
    ]
  },

  /* 内蒙古区域教育专题：不是新增考试科目，而是把大纲考点放回本地教学情境。 */
  regional: [
    { id: 'r1', name: '牧区小规模学校的复式教学组织', cat: '乡村教育',
      local: '牧区学额少、班额小，复式教学与混龄教学较为普遍', exam: '教育知识与能力 · 教学组织', res: '乡村教育案例库', point: null },
    { id: 'r2', name: '边境旗县留守儿童的学习与心理支持', cat: '学生指导',
      local: '青壮年外出务工较多，留守儿童学业与心理支持需求突出', exam: '教育知识与能力 · 学生指导', res: '心理健康教育专题包', point: null },
    { id: 'r3', name: '国家通用语言文字教学与双语衔接', cat: '民族教育',
      local: '民族地区推进国家通用语言文字教学，兼顾双语教学衔接', exam: '综合素质 · 教育教学实践', res: '双语教学资源包', point: null },
    { id: 'r4', name: '民族团结进步教育的课堂落实', cat: '民族教育',
      local: '铸牢中华民族共同体意识教育贯穿各学段', exam: '综合素质 · 职业理念', res: '民族团结教育专题', point: 'p01' },
    { id: 'r5', name: '草原生态文明与劳动教育融合', cat: '劳动教育',
      local: '依托草原生态资源开展劳动教育与项目化学习', exam: '综合素质 · 文化素养', res: '生态文明教育资源包', point: null },
    { id: 'r6', name: '中学生心理健康筛查与课堂观察', cat: '心理健康',
      local: '立足学生心理普查结果开展个别辅导与班级支持', exam: '教育知识与能力 · 心理辅导', res: '心理健康教育专题包', point: 'p18' },
    { id: 'r7', name: '乡村学校家校沟通与家访策略', cat: '班级管理',
      local: '家长外出务工多，需创新线上家访与协同育人方式', exam: '教育知识与能力 · 班级管理', res: '班主任工作专题', point: null },
    { id: 'r8', name: '民族地区教师专业发展与教研共同体', cat: '教师发展',
      local: '依托校地协同教研提升基层教师教学能力', exam: '综合素质 · 职业理念', res: '教师发展专题包', point: 'p03' },
    { id: 'r9', name: '学习动机不足与课堂参与度提升', cat: '学习心理',
      local: '部分学生对学科学习兴趣不足，课堂参与度偏低', exam: '教育知识与能力 · 学习心理', res: '学习心理案例库', point: 'p14' },
    { id: 'r10', name: '青春期学生的情绪问题与疏导', cat: '发展心理',
      local: '中学生情绪波动较大，需家校协同的关注与疏导', exam: '教育知识与能力 · 发展心理', res: '心理健康教育专题包', point: null },
    { id: 'r11', name: '信息化条件下的教学资源应用', cat: '教育技术',
      local: '农牧区学校借助数字资源弥补师资与资源不足', exam: '教育知识与能力 · 中学教学', res: '数字教学资源包', point: 'p13' }
  ],

  /* 校本与民族文化教育资源 */
  culture: [
    { name: '《蒙古族传统文化概论》校本教材', type: '校本教材', owner: '教育科学学院 · 民族教育教研室',
      state: '在建', note: '按「历史—习俗—教育应用」组织，纳入选修模块' },
    { name: '内蒙古基础教育资源数据库', type: '专题数据库', owner: '图书馆 · 教育学教研室',
      state: '已接入', note: '支持按盟市、学科、教材版本检索，引用保留出处' },
    { name: '乡村教育与复式教学案例库', type: '案例库', owner: '教育科学学院',
      state: '已接入', note: '与教育知识与能力、教学组织考点双向关联' },
    { name: '民族团结进步教育微课', type: '微课', owner: '教育科学学院',
      state: '已接入', note: '对应综合素质「职业理念」与德育相关考点' },
    { name: '蒙古族传统艺术与美育资源', type: '标本资源', owner: '音乐学院 · 民族艺术教研室',
      state: '已接入', note: '马头琴、长调、蒙古族图案等 68 项，含音视频与教学设计' },
    { name: '内蒙古教育史文献目录（1900—2000）', type: '专题目录', owner: '图书馆 · 特藏部',
      state: '在建', note: '已整理 214 条，逐条标注可引用来源' }
  ],

  /* 教学常用语对照（演示用，教学沟通须以规范用语为准） */
  crossLang: [
    { cn: '上课，同学们好', en: 'Class begins. Hello, everyone.', mn: 'Хичээл эхэллээ. Сайн байцгаана уу?' },
    { cn: '请翻到第 12 页', en: 'Please turn to page 12.', mn: '12-р хуудсыг нээгээрэй.' },
    { cn: '这个问题谁来回答', en: 'Who can answer this question?', mn: 'Энэ асуултад хэн хариулах вэ?' },
    { cn: '请同学们分组讨论', en: 'Please discuss in groups.', mn: 'Бүлээрээ хэлэлцээрэй.' },
    { cn: '今天的作业是第 3、5 题', en: 'The homework is questions 3 and 5.', mn: 'Гэрийн даалгавар 3, 5-р бодлого.' },
    { cn: '这节课就上到这里', en: 'That is all for today.', mn: 'Өнөөдрийн хичээл энд хүртэл.' }
  ],

  /* 服务地方：教育实习基地与校地协同（演示数据） */
  service: [
    { label: '教育实习基地', value: '6', unit: '个', foot: '盟市教育实习基地 · 课程与题库共享' },
    { label: '校地协同培训', value: '186', unit: '人次', foot: '呼和浩特 / 包头 / 鄂尔多斯 3 个片区' },
    { label: '乡村教学点覆盖', value: '12', unit: '个旗县', foot: '内蒙古全域 · 74 门资源' },
    { label: '民族教育协作项目', value: '4', unit: '项', foot: '在研 · 民族地区基础教育' }
  ],

  /* 内蒙古 12 个盟市教学点（演示数据） */
  counties: [
    { name: '呼和浩特市', short: '呼和浩特', type: '市', sites: 6, res: 22, focus: '市域教研 · 附属学校' },
    { name: '包头市', short: '包头', type: '市', sites: 3, res: 12, focus: '综合实践 · 教研协作' },
    { name: '鄂尔多斯市', short: '鄂尔多斯', type: '市', sites: 2, res: 9, focus: '民族教育 · 信息化' },
    { name: '乌兰察布市', short: '乌兰察布', type: '市', sites: 2, res: 7, focus: '乡村小规模学校' },
    { name: '锡林郭勒盟', short: '锡林郭勒', type: '盟', sites: 2, res: 6, focus: '牧区复式教学' },
    { name: '赤峰市', short: '赤峰', type: '市', sites: 2, res: 8, focus: '人口大市 · 县域教研' },
    { name: '通辽市', short: '通辽', type: '市', sites: 2, res: 7, focus: '蒙汉双语教学' },
    { name: '兴安盟', short: '兴安盟', type: '盟', sites: 1, res: 5, focus: '边境旗县 · 乡村教育' },
    { name: '呼伦贝尔市', short: '呼伦贝尔', type: '市', sites: 2, res: 6, focus: '林区与牧区教育' },
    { name: '巴彦淖尔市', short: '巴彦淖尔', type: '市', sites: 1, res: 4, focus: '河套农区教育' },
    { name: '乌海市', short: '乌海', type: '市', sites: 1, res: 3, focus: '城市基础教育' },
    { name: '阿拉善盟', short: '阿拉善', type: '盟', sites: 1, res: 3, focus: '地广人稀 · 远程教学' }
  ],

  /* 本地教学案例（演示数据） */
  daliCases: [
    { title: '牧区教学点 2 个年级同班上课，如何组织？', dx: '复式教学组织', county: '锡林郭勒盟', dept: '教学研讨', ref: 'r1', res: '乡村教育案例库' },
    { title: '留守儿童上课注意力涣散、作业完成率低', dx: '留守儿童学习支持', county: '乌兰察布市', dept: '班主任工作', ref: 'r2', res: '心理健康教育专题包' },
    { title: '学生不敢用国家通用语言表达，课堂上沉默', dx: '语言表达与自信', county: '通辽市', dept: '语文教研', ref: 'r3', res: '双语教学资源包' },
    { title: '家长长期在外务工，家校沟通难以推进', dx: '家校沟通', county: '兴安盟', dept: '班主任工作', ref: 'r7', res: '班主任工作专题' },
    { title: '青春期学生情绪波动大，与老师发生对抗', dx: '青春期心理疏导', county: '赤峰市', dept: '心理健康', ref: 'r10', res: '心理健康教育专题包' },
    { title: '课堂纪律松散，偶发事件打断教学', dx: '课堂管理', county: '包头市', dept: '教学研讨', ref: 'p22', res: '班主任工作专题' },
    { title: '学生对学科学习缺乏兴趣，课堂参与度低', dx: '学习动机不足', county: '鄂尔多斯市', dept: '教学研讨', ref: 'p14', res: '学习心理案例库' },
    { title: '民族地区学校如何设计民族团结进步教育活动？', dx: '主题教育活动', county: '呼伦贝尔市', dept: '德育工作', ref: 'r4', res: '民族团结教育专题' }
  ],

  /* 教育实习基地与联盟（演示数据） */
  affiliates: {
    summary: [
      { type: '附属中学', n: 2, foot: '汉语言文学、教育学专业主要实践基地' },
      { type: '附属小学 / 幼儿园', n: 8, foot: '覆盖呼和浩特、包头等地' },
      { type: '教育实习基地学校', n: 12, foot: '呼和浩特市全域 · 各学科教学实践' },
      { type: '盟市教研合作单位', n: 5, foot: '校地协同教研成员单位' },
      { type: '旗县教学点', n: 19, foot: '覆盖内蒙古 12 个盟市' }
    ],
    hospitals: [
      { name: '内蒙古师范大学附属中学', county: '呼和浩特市', type: '附属中学', beds: 60, teachers: 186, interns: 214, focus: '汉语言文学 · 教育学' },
      { name: '内蒙古师范大学附属小学', county: '呼和浩特市', type: '附属小学', beds: 48, teachers: 142, interns: 168, focus: '小学教育 · 数学' },
      { name: '呼和浩特市第二中学', county: '呼和浩特市', type: '教育实习基地', beds: 56, teachers: 76, interns: 62, focus: '语文 · 英语' },
      { name: '包头市第九中学', county: '包头市', type: '教育实习基地', beds: 42, teachers: 58, interns: 48, focus: '数学 · 物理' },
      { name: '乌兰察布市实验小学', county: '乌兰察布市', type: '旗县教学点', beds: 36, teachers: 42, interns: 36, focus: '乡村教育 · 全科' },
      { name: '锡林郭勒盟蒙古族中学', county: '锡林郭勒盟', type: '旗县教学点', beds: 30, teachers: 35, interns: 28, focus: '民族教育 · 双语教学' }
    ]
  },

  /* 校本特色资源包 */
  daliPacks: [
    { name: '乡村教育与复式教学专题', type: '专题包', items: 19, owner: '教育科学学院', href: '#/student/exam' },
    { name: '学习心理案例库', type: '案例库', items: 24, owner: '教育科学学院 · 教育学教研室', href: '#/student/exam' },
    { name: '草原文化与民族教育资源', type: '专题库', items: 68, owner: '文学院 · 民族教育教研室', href: '#/student/knowledge' },
    { name: '乡村学校全科教学能力包', type: '能力包', items: 74, owner: '继续教育学院 · 教师教育', href: '#/gateway' },
    { name: '教学基本功与三笔字技能包', type: '技能包', items: 12, owner: '教师技能实训中心', href: '#/student/skills' }
  ],

  examPass: [
    { name: '初级/高级中学教师资格', signup: 452, attended: 417, passed: 326, rate: 78.2, delta: 2.4 },
    { name: '小学教师资格', signup: 274, attended: 259, passed: 185, rate: 71.4, delta: 1.1 },
    { name: '幼儿园教师资格', signup: 189, attended: 172, passed: 120, rate: 69.8, delta: -0.8 },
    { name: '中等职业学校教师资格', signup: 298, attended: 276, passed: 228, rate: 82.6, delta: 3.2 }
  ],

  research: {
    hot: [
      { title: '民族地区中小学教师专业发展路径的实证研究', src: '教师教育研究 · 2026', rel: '关联考点：教师职业角色的转变与专业发展' },
      { title: '学习动机干预对中学生课堂参与度的影响', src: '心理发展与教育 · 2026', rel: '关联考点：学习动机理论及其激发策略' },
      { title: '牧区小规模学校复式教学的组织策略', src: '课程·教材·教法 · 2025', rel: '关联考点：教学组织形式' },
      { title: '中学生心理健康教育校本课程的实践探索', src: '中国教育学刊 · 2026', rel: '关联考点：中学生心理健康教育与心理辅导' }
    ],
    tracks: ['教师教育', '学习心理', '乡村教育', '民族教育', '班级管理']
  },

  /* 题库（中学教师资格示例） */
  questions: [
    { id: 'q01', point: 'p12', group: '教育知识与能力', module: '教育知识与能力 · 中学教学', type: 'A2', diff: '中', imp: '高',
      stem: '李老师讲新课时，先引导学生回顾已有知识，再借助示例帮助学生理解新概念。这主要遵循的教学规律是',
      opts: ['间接经验与直接经验相统一', '掌握知识与发展能力相统一', '教师主导与学生主体相统一', '传授知识与思想教育相统一'], answer: 1,
      explain: '先回顾再建构、由示例理解概念，体现掌握知识与发展能力相统一的规律。' },
    { id: 'q02', point: 'p19', group: '教育知识与能力', module: '教育知识与能力 · 德育', type: 'A1', diff: '易', imp: '高',
      stem: '从品德形成过程看，衡量学生品德的重要标志是',
      opts: ['道德认识', '道德情感', '道德意志', '道德行为'], answer: 3,
      explain: '道德行为是衡量品德的重要标志，是品德形成的关键。' },
    { id: 'q03', point: 'p18', group: '教育知识与能力', module: '教育知识与能力 · 心理辅导', type: 'A2', diff: '中', imp: '高',
      stem: '某初中生因考试失利情绪低落，班主任通过倾听、共情帮助其调整不合理认知。该教师主要运用的是',
      opts: ['行为矫正法', '认知疗法', '系统脱敏法', '精神分析疗法'], answer: 1,
      explain: '通过倾听、共情与调整不合理信念帮助来访者，属于认知疗法取向的心理辅导。' },
    { id: 'q04', point: 'p14', group: '教育知识与能力', module: '教育知识与能力 · 学习心理', type: 'A2', diff: '中', imp: '高',
      stem: '学生总是把学习失败归因于「自己能力不足」，最容易导致',
      opts: ['更高的学习动机', '习得性无助', '更强的自我效能感', '更积极的成就动机'], answer: 1,
      explain: '把失败归因于稳定的内部因素（能力），易产生习得性无助，降低学习动机。' },
    { id: 'q05', point: 'p11', group: '教育知识与能力', module: '教育知识与能力 · 中学课程', type: 'A1', diff: '中', imp: '中',
      stem: '我国新一轮基础教育课程改革实行三级课程管理，三级是指',
      opts: ['国家、地方、学校', '国家、省、市县', '小学、初中、高中', '必修、选修、活动'], answer: 0,
      explain: '三级课程管理即国家、地方、学校三级。' },
    { id: 'q06', point: 'p10', group: '教育知识与能力', module: '教育知识与能力 · 教育基础', type: 'A2', diff: '难', imp: '高',
      stem: '「蓬生麻中，不扶自直」反映的影响人发展的主要因素是',
      opts: ['遗传', '环境', '教育', '主观能动性'], answer: 1,
      explain: '该句强调环境对人发展的影响。' },
    { id: 'q07', point: 'p22', group: '教育知识与能力', module: '教育知识与能力 · 班级管理', type: 'A2', diff: '中', imp: '高',
      stem: '课堂上两名学生突然争执起来，影响了教学。教师最恰当的处理是',
      opts: ['立即严厉批评双方', '暂停教学组织辩论', '先稳定课堂，课后处理', '当作没发生继续讲课'], answer: 2,
      explain: '偶发事件处理应保证教学秩序，先稳定课堂，课后了解并处理。' },
    { id: 'q08', point: 'p13', group: '教育知识与能力', module: '教育知识与能力 · 中学教学', type: 'A1', diff: '易', imp: '中',
      stem: '「因材施教」所体现的教学原则是',
      opts: ['直观性原则', '启发性原则', '循序渐进原则', '因材施教原则'], answer: 3,
      explain: '因材施教原则要求面向全体又照顾个别差异。' },
    { id: 'q09', point: 'p15', group: '教育知识与能力', module: '教育知识与能力 · 学习心理', type: 'A1', diff: '中', imp: '高',
      stem: '学习迁移中，「举一反三」属于',
      opts: ['正迁移', '负迁移', '纵向迁移', '逆向迁移'], answer: 0,
      explain: '一种学习对另一种学习产生积极影响，属正迁移。' },
    { id: 'q10', point: 'p20', group: '教育知识与能力', module: '教育知识与能力 · 德育', type: 'A2', diff: '难', imp: '高',
      stem: '德育工作中「一把钥匙开一把锁」体现的德育原则是',
      opts: ['导向性原则', '疏导原则', '因材施教原则', '教育影响一致原则'], answer: 2,
      explain: '针对不同学生的特点采取不同方法，体现因材施教原则。' },
    { id: 'q11', point: 'p17', group: '教育知识与能力', module: '教育知识与能力 · 发展心理', type: 'A2', diff: '中', imp: '高',
      stem: '中学生自我意识增强、渴望独立又依赖成人，反映其正处于',
      opts: ['童年期', '青春期', '幼儿期', '成年初期'], answer: 1,
      explain: '青春期身心发展迅速，独立性与依赖性并存。' },
    { id: 'q12', point: 'p21', group: '教育知识与能力', module: '教育知识与能力 · 班级管理', type: 'A1', diff: '易', imp: '中',
      stem: '班主任工作的中心环节是',
      opts: ['了解学生', '组织和培养班集体', '个别教育', '家校联系'], answer: 1,
      explain: '组织和培养班集体是班主任工作的中心环节。' },
    { id: 'q13', point: 'p01', group: '综合素质', module: '综合素质 · 职业理念', type: 'A2', diff: '中', imp: '高',
      stem: '教师引导学生自主探究、鼓励不同解法，主要体现素质教育',
      opts: ['面向全体学生', '促进学生全面发展', '促进学生个性发展', '培养创新精神和实践能力'], answer: 3,
      explain: '鼓励探究与创新，体现素质教育以培养创新精神和实践能力为重点。' },
    { id: 'q14', point: 'p02', group: '综合素质', module: '综合素质 · 职业理念', type: 'A2', diff: '中', imp: '高',
      stem: '教师发现学生回答错误时，先肯定其思考角度再引导订正。这体现的学生观是',
      opts: ['学生是发展的人', '学生是独特的人', '学生是具有独立意义的人', '学生是被动接受者'], answer: 0,
      explain: '用发展的眼光看待学生，允许出错并促进其成长，体现学生是发展的人。' },
    { id: 'q15', point: 'p04', group: '综合素质', module: '综合素质 · 教师职业道德', type: 'A2', diff: '中', imp: '高',
      stem: '教师利用职务之便向学生推销教辅资料，主要违反了',
      opts: ['爱岗敬业', '关爱学生', '为人师表', '终身学习'], answer: 2,
      explain: '廉洁从教、为人师表要求教师不利用职务谋取私利。' },
    { id: 'q16', point: 'p03', group: '综合素质', module: '综合素质 · 职业理念', type: 'A1', diff: '易', imp: '中',
      stem: '新课程改革要求教师从知识的传授者转变为',
      opts: ['学生学习的促进者', '课堂的管理者', '知识的权威', '教材的执行者'], answer: 0,
      explain: '新课程强调教师是学生学习的促进者。' },
    { id: 'q17', point: 'p07', group: '综合素质', module: '综合素质 · 基本能力', type: 'A1', diff: '中', imp: '高',
      stem: '已知「所有 A 都是 B，有些 B 是 C」，可以推出',
      opts: ['有些 A 是 C', '有些 C 是 A', '无法确定 A 与 C 的关系', '所有 A 都是 C'], answer: 2,
      explain: '题干只说明 A 与 B、B 与 C 的部分关系，无法推出 A 与 C 的确定关系。' },
    { id: 'q18', point: 'p09', group: '综合素质', module: '综合素质 · 材料分析', type: 'A2', diff: '难', imp: '高',
      stem: '作答综合素质材料分析题时，首先应当',
      opts: ['背诵理论观点', '审读材料、提取关键信息', '直接写结论', '套用固定模板'], answer: 1,
      explain: '材料分析题应先审读材料、提取关键信息，再联系理论作答。' },
    { id: 'q19', point: 'p06', group: '综合素质', module: '综合素质 · 文化素养', type: 'A1', diff: '易', imp: '中',
      stem: '被誉为「诗圣」的唐代诗人是',
      opts: ['李白', '杜甫', '白居易', '王维'], answer: 1,
      explain: '杜甫被后人尊称为「诗圣」。' },
    { id: 'q20', point: 'p08', group: '综合素质', module: '综合素质 · 基本能力', type: 'A2', diff: '中', imp: '高',
      stem: '教师撰写教学反思时，最有效的做法是',
      opts: ['只记录优点', '结合课堂实际分析问题与改进方向', '照抄他人反思', '只写成绩数据'], answer: 1,
      explain: '教学反思应结合课堂实际，分析问题并提出改进方向。' },
    { id: 'q21', point: 'p27', group: '教育法律法规', module: '教育法律法规 · 教育法', type: 'A1', diff: '易', imp: '中',
      stem: '我国的教育基本法是',
      opts: ['《中华人民共和国教师法》', '《中华人民共和国教育法》', '《中华人民共和国义务教育法》', '《中华人民共和国未成年人保护法》'], answer: 1,
      explain: '《教育法》是我国的教育基本法。' },
    { id: 'q22', point: 'p28', group: '教育法律法规', module: '教育法律法规 · 未成年人保护', type: 'A2', diff: '中', imp: '高',
      stem: '教师发现学生遭受家庭暴力，正确做法是',
      opts: ['属于家事不便干预', '及时向学校和有关部门报告', '告知全体同学', '自行处理不报告'], answer: 1,
      explain: '学校、教师发现未成年人受侵害应及时报告并履行保护义务。' },
    { id: 'q23', point: 'p05', group: '综合素质', module: '综合素质 · 教师职业道德', type: 'A2', diff: '中', imp: '高',
      stem: '学生上课突然提出教师一时难以回答的问题，教师最恰当的处理是',
      opts: ['批评学生捣乱', '回避问题继续上课', '肯定提问并课后共同查证', '随意编造答案'], answer: 2,
      explain: '教育机智要求教师尊重学生、诚实面对并妥善处理。' },
    { id: 'q24', point: 'p12', group: '教育知识与能力', module: '教育知识与能力 · 中学教学', type: 'A4', diff: '难', imp: '高',
      stem: '（共用题干）张老师的课堂先由学生提出问题，再组织小组探究，最后师生共同总结。这一教学过程主要遵循的教学规律是',
      opts: ['间接经验与直接经验相统一', '掌握知识与发展能力相统一', '教师主导与学生主体相统一', '传授知识与思想教育相统一'], answer: 2,
      explain: '学生主动探究、教师引导总结，体现教师主导与学生主体相统一。' },
    { id: 'q25', point: 'p24', group: '学科知识与教学能力', module: '学科知识与教学能力 · 语文', type: 'A2', diff: '中', imp: '高',
      stem: '语文作文讲评课上，教师先让学生互评再集中点评，主要目的是',
      opts: ['节省教师时间', '提高学生的写作反思与评价能力', '减少批改量', '增加课堂趣味'], answer: 1,
      explain: '互评能促进学生反思与评价能力的发展。' },
    { id: 'q26', point: 'p23', group: '学科知识与教学能力', module: '学科知识与教学能力 · 语文', type: 'A1', diff: '易', imp: '中',
      stem: '阅读教学的第一步通常是',
      opts: ['整体感知', '细读品析', '拓展延伸', '布置作业'], answer: 0,
      explain: '阅读教学一般从整体感知入手，再细读品析。' }
  ],

  /* 错题本 */
  wrongbook: [
    { qid: 'q04', point: 'p14', count: 3, last: '2026-11-09', source: '第三次全真模考', status: 'bad' },
    { qid: 'q10', point: 'p20', count: 2, last: '2026-11-09', source: '第三次全真模考', status: 'bad' },
    { qid: 'q03', point: 'p18', count: 2, last: '2026-11-07', source: '专项练习', status: 'bad' },
    { qid: 'q24', point: 'p12', count: 1, last: '2026-11-05', source: '专项练习', status: 'warn' },
    { qid: 'q09', point: 'p15', count: 2, last: '2026-11-02', source: '第二次全真模考', status: 'warn' },
    { qid: 'q18', point: 'p09', count: 1, last: '2026-10-30', source: '专项练习', status: 'warn' },
    { qid: 'q13', point: 'p01', count: 1, last: '2026-10-26', source: '第二次全真模考', status: 'ok' },
    { qid: 'q17', point: 'p07', count: 2, last: '2026-10-26', source: '第二次全真模考', status: 'ok' }
  ],

  reviewPlan: [
    { week: '第 1 周', range: '11-16 — 11-22', focus: '职业理念与综合素质', points: 6, hours: 8, done: 2 },
    { week: '第 2 周', range: '11-23 — 11-29', focus: '学习心理与发展心理', points: 4, hours: 7, done: 0 },
    { week: '第 3 周', range: '11-30 — 12-06', focus: '德育、班级管理与法规', points: 5, hours: 6, done: 0 },
    { week: '第 4 周', range: '12-07 — 12-13', focus: '全真模考与错题重练', points: 0, hours: 9, done: 0 }
  ],

  /* 教师批阅 */
  submissions: [
    { id: 'g1', student: '杨玉梅', cls: '2023 级汉语言文学（师范）3 班', title: '《背影》阅读教学设计', submitted: '11-16 09:12', status: 'pending', answer: '教学目标：1）梳理叙事线索，体会父爱的深沉；2）品味朴实语言中的情感；3）结合自身体验表达感悟。教学环节：导入—整体感知—细读品析—拓展迁移—小结作业。', ref: '目标表述可更具体到可观测的行为动词；建议补充学情分析与重难点依据，板书设计可进一步完善。' },
    { id: 'g2', student: '段晓峰', cls: '2023 级汉语言文学（师范）3 班', title: '《背影》阅读教学设计', submitted: '11-16 08:47', status: 'pending', answer: '让学生读懂文章，感受父爱。', ref: '目标过于笼统，缺乏可操作性；缺少教学环节与重难点分析，评价方式不明确。' },
    { id: 'g3', student: '和顺', cls: '2023 级汉语言文学（师范）4 班', title: '《荷塘月色》阅读教学设计', submitted: '11-15 22:03', status: 'pending', answer: '教学目标：1）品味通感、比喻等修辞；2）体会情景交融的写法；3）感受作者的复杂情感。环节完整，并配有板书设计。', ref: '设计较完整，可补充朗读指导与学生活动的时间分配。' },
    { id: 'g4', student: '赵一鸣', cls: '2023 级汉语言文学（师范）4 班', title: '《荷塘月色》阅读教学设计', submitted: '11-15 20:31', status: 'pending', answer: '教学目标：理解课文内容。', ref: '目标笼统，未体现语文学科核心素养；缺少活动设计，教学评价缺失。' },
    { id: 'g5', student: '施楠', cls: '2023 级汉语言文学（师范）3 班', title: '《祝福》阅读教学设计', submitted: '11-15 18:20', status: 'graded', score: 86, answer: '目标从语言、思维、审美、文化四个维度设计；环节含情境导入、问题探究、人物形象分析、主题研讨与拓展写作。', ref: '核心素养落点清晰，探究问题有梯度；建议补充学情前测。' },
    { id: 'g6', student: '寸雪梅', cls: '2023 级汉语言文学（师范）3 班', title: '《祝福》阅读教学设计', submitted: '11-15 16:05', status: 'graded', score: 78, answer: '重点分析祥林嫂的形象，环节较完整，但目标与活动对应不足。', ref: '目标与教学环节的对应关系需加强；评价方式较单一。' },
    { id: 'g7', student: '字文杰', cls: '2023 级汉语言文学（师范）4 班', title: '《背影》阅读教学设计', submitted: '11-15 10:42', status: 'graded', score: 92, answer: '目标可观测，环节完整，含朗读、品读、仿写三层活动，评价量表清晰。', ref: '目标—活动—评价一致性好，设计规范。' },
    { id: 'g8', student: '苏日娜', cls: '2023 级汉语言文学（师范）3 班', title: '《背影》阅读教学设计', submitted: '11-14 21:16', status: 'graded', score: 68, answer: '目标：读懂文章、体会情感。环节：导入、朗读、讨论、作业。', ref: '目标表述笼统，缺乏可观测行为；活动设计单一，未充分体现学生主体地位。' }
  ],

  /* 管理端教学运行 */
  ops: {
    courses: [
      { id: 'c1', attendance: 92.4, homework: 88.2, active: 76.5, video: 1284, forum: 96 },
      { id: 'c2', attendance: 89.1, homework: 84.6, active: 71.2, video: 1102, forum: 74 },
      { id: 'c3', attendance: 86.7, homework: 79.8, active: 63.4, video: 936, forum: 58 },
      { id: 'c4', attendance: 84.3, homework: 77.1, active: 58.9, video: 642, forum: 41 },
      { id: 'c5', attendance: 88.6, homework: 82.4, active: 66.8, video: 588, forum: 37 },
      { id: 'c6', attendance: 94.2, homework: 90.6, active: 81.3, video: 1466, forum: 112 },
      { id: 'c7', attendance: 81.5, homework: 73.9, active: 54.2, video: 486, forum: 29 },
      { id: 'c8', attendance: 78.9, homework: 69.4, active: 61.7, video: 2130, forum: 143 }
    ],
    mocks: [
      { name: '第一次全真模考', date: '2026-09-28', n: 412, avg: 338, pass: 41.2 },
      { name: '第二次全真模考', date: '2026-10-26', n: 398, avg: 349, pass: 52.8 },
      { name: '第三次全真模考', date: '2026-11-09', n: 406, avg: 356, pass: 61.4 },
      { name: '第四次全真模考', date: '2026-11-22', n: 0, avg: 0, pass: 0, state: '待开考' }
    ],
    weeks: [
      { label: '第 8 周', attendance: 86.2, homework: 78.4, active: 61.5 },
      { label: '第 9 周', attendance: 87.5, homework: 80.1, active: 63.8 },
      { label: '第 10 周', attendance: 88.4, homework: 82.6, active: 66.2 },
      { label: '第 11 周', attendance: 89.1, homework: 84.3, active: 68.7 }
    ]
  },

  /* 专业建设与评估 */
  evaluation: {
    defs: [
      { name: '培养目标达成度', target: '≥ 0.75', min: 0.75, unit: '' },
      { name: '毕业要求达成度', target: '≥ 0.75', min: 0.75, unit: '' },
      { name: '课程体系对考点支撑率', target: '≥ 70%', min: 70, unit: '%' },
      { name: '实践教学学分占比', target: '≥ 30%', min: 30, unit: '%' },
      { name: '质量改进闭环完成率', target: '≥ 90%', min: 90, unit: '%' }
    ],
    majors: [
      { name: '汉语言文学（师范）', college: '文学院', cert: '师范类专业第二级认证', review: '2027 年复审', score: 82, values: [0.81, 0.78, 64, 32.5, 86] },
      { name: '教育学', college: '教育科学学院', cert: '师范类专业第二级认证', review: '2028 年复审', score: 88, values: [0.86, 0.84, 76, 36, 92] },
      { name: '英语（师范）', college: '外国语学院', cert: '师范类专业第二级认证', review: '2029 年初评', score: 71, values: [0.72, 0.70, 58, 31, 74] },
      { name: '小学教育', college: '教育科学学院', cert: '师范类专业第二级认证', review: '2028 年复审', score: 76, values: [0.79, 0.77, 68, 34, 81] }
    ],
    gaps: [
      { item: '课程体系对考点支撑率', major: '英语（师范）', gap: '−12 个百分点', action: '补齐心理辅导 3 个考点映射', owner: '外国语学院', due: '2026-12-31' },
      { item: '质量改进闭环完成率', major: '英语（师范）', gap: '−16 个百分点', action: '建立课程—考点—改进任务闭环台账', owner: '教务处', due: '2027-01-15' },
      { item: '课程体系对考点支撑率', major: '汉语言文学（师范）', gap: '−6 个百分点', action: '补充学习心理 2 个未覆盖考点', owner: '文学院', due: '2026-12-20' },
      { item: '课程体系对考点支撑率', major: '小学教育', gap: '−2 个百分点', action: '教学设计与实施模块考点映射复核', owner: '教育科学学院', due: '2026-12-10' }
    ]
  },

  /* 题库建设：按四类考试统计 */
  banks: [
    { exam: '初级/高级中学教师资格', total: 4820, bound: 4610, added: 862, update: '2026-10', owner: '教育学、心理学等 12 个教研室' },
    { exam: '小学教师资格', total: 2780, bound: 2612, added: 415, update: '2026-09', owner: '小学教育教研室' },
    { exam: '幼儿园教师资格', total: 1960, bound: 1804, added: 268, update: '2026-10', owner: '学前教育学院' },
    { exam: '中等职业学校教师资格', total: 2920, bound: 2790, added: 534, update: '2026-11', owner: '职业技术教育教研室' }
  ],

  /* 题型结构 */
  bankTypes: [
    { type: 'A1 单项选择', n: 3620, need: 3600 },
    { type: 'A2 情境判断', n: 5280, need: 5000 },
    { type: 'A3 材料分析', n: 2410, need: 2600 },
    { type: 'B1 简答辨析', n: 1170, need: 1200 }
  ],

  /* 题库建设任务 */
  bankTasks: [
    { title: '中学教师资格 · 学习心理补题', owner: '教育心理学教研室', due: '2026-12-10', state: '进行中', done: 86, total: 120 },
    { title: '小学教师资格 · 教育教学知识考点绑定', owner: '小学教育教研室', due: '2026-12-05', state: '待开始', done: 0, total: 168 },
    { title: '幼儿园教师资格 · 保教知识新大纲题目导入', owner: '学前教育学院', due: '2026-11-30', state: '待审核', done: 156, total: 156 },
    { title: '中职教师资格 · 专业课知识更新', owner: '职业技术教育教研室', due: '2026-11-25', state: '进行中', done: 42, total: 96 }
  ],

  /* 辅导学生考证进度 */
  mentees: [
    { name: '苏日娜', no: '2023****21', exam: '中学教资', signed: '已报名', score: 361, mastered: 186, weak: 58, last: '今天 08:40', risk: 'ok' },
    { name: '杨皓宇', no: '2023****07', exam: '中学教资', signed: '已报名', score: 342, mastered: 171, weak: 73, last: '今天 09:10', risk: 'warn' },
    { name: '赵清月', no: '2023****33', exam: '中学教资', signed: '未报名', score: 318, mastered: 154, weak: 90, last: '3 天前', risk: 'bad' },
    { name: '段文博', no: '2023****12', exam: '中学教资', signed: '已报名', score: 377, mastered: 194, weak: 46, last: '昨天 21:05', risk: 'ok' },
    { name: '施雨桐', no: '2023****45', exam: '小学教资', signed: '已报名', score: 329, mastered: 162, weak: 82, last: '2 天前', risk: 'bad' },
    { name: '和春林', no: '2023****58', exam: '中学教资', signed: '已报名', score: 355, mastered: 179, weak: 64, last: '今天 07:55', risk: 'warn' }
  ],

  /* 待审批事项 */
  approvals: [
    { id: 'a1', type: '资源上架', title: '英语教育专业垂直模型 上架申请', from: '外国语学院 · 张翼', date: '11-15', due: '11-18', impact: '资源池 · 统一检索' },
    { id: 'a2', type: '对外授权', title: '乡村学校全科教学能力包 对外授权', from: '继续教育学院 · 张翼', date: '11-15', due: '11-20', impact: '盟市教学点 · 校外分发' },
    { id: 'a3', type: '映射变更', title: '现代教育技术应用 5 条考点映射批量变更', from: '教育科学学院 · 王雪峰', date: '11-14', due: '11-19', impact: '考证与课程关联看板' },
    { id: 'a4', type: '题库送审', title: '中学教资 学习心理 86 题送审', from: '教育心理学教研室', date: '11-13', due: '11-17', impact: '题库 · 模考抽题池' }
  ],

  /* 三角色 AI 应用 */
  aiApps: {
    student: [
      { name: 'AI 助教伴学', desc: '按考点答疑，答案标注课程与教材出处' },
      { name: 'AI 教学实训', desc: '情境对话、试讲演练、答辩模拟' },
      { name: '个性化学习路径', desc: '按考点掌握度排出学习顺序' },
      { name: '学情画像', desc: '按作答记录定位薄弱模块' }
    ],
    teacher: [
      { name: 'AI 教案生成', desc: '按章节与学情生成教案草稿' },
      { name: 'AI 课件制作', desc: '由教案生成课件与讲稿' },
      { name: 'AI 出题批阅', desc: '按考点组题、辅助批阅主观题' },
      { name: 'AI 课堂分析', desc: '课堂互动与抬头率分析' },
      { name: '数字人速课', desc: '教师数字人录制微课' }
    ],
    admin: [
      { name: 'AI 教务助手', desc: '排课、调课与教学运行问答' },
      { name: 'AI 就业官', desc: '岗位匹配与就业去向分析' },
      { name: '教学大数据监控中心', desc: '课程、资源、模考实时看板' },
      { name: 'AI 线上督导巡课', desc: '课堂质量自动巡查与预警' },
      { name: '教学质量评价分析', desc: '评教文本归因与改进建议' }
    ]
  },

  /* 能力底座 */
  aiBase: [
    { name: 'EduClaw 超级教育智能体', desc: '统一智能总入口，可调用课程、题库、教务与科研工具完成多步任务' },
    { name: '萤火虫多模态 AI 平台', desc: '文本、图像、语音、视频统一处理，支撑 AI 实训与数字人速课' },
    { name: '智雅资源', desc: '面向教师教育场景的智能资源生成与素材库' },
    { name: '慧师师范教育大模型', desc: '师范教育统一智能底座：师德养成、教学能力训练、教研科研与校地协同', url: 'https://imnusfjy.mh.chaoxing.com' }
  ],

  /* 一流本科课程认定名单（来源：国家及自治区一流本科课程明细表） */
  courseLists: [
    { label: '国家级', short: '国家级', courses: [
      { type: '线上线下混合式课程', name: '大学计算机', leader: '苟燕', college: '计算机科学技术学院', year: '2020' },
      { type: '线上课程', name: '英语语音', leader: '郭玺平', college: '外国语学院', year: '2023' },
      { type: '虚拟仿真实验课程', name: '民族传统营造技艺传承与创新虚拟仿真实验教学', leader: '刘永平', college: '设计学院', year: '2023' },
      { type: '线上线下混合式课程', name: '土地经济学', leader: '张裕凤', college: '地理科学学院', year: '2023' },
      { type: '线上线下混合式课程', name: '现代教育技术应用', leader: '边琦', college: '教育学院', year: '2023' },
      { type: '线上线下混合式课程', name: '土壤地理学', leader: '姜洪涛', college: '地理科学学院', year: '2023' },
      { type: '线上线下混合式课程', name: '程序设计基础', leader: '孟繁军', college: '计算机科学技术学院', year: '2023' },
      { type: '线下课程', name: '心理学导论', leader: '七十三', college: '心理学院', year: '2023' },
      { type: '线下课程', name: '数学分析', leader: '吴嘎日迪', college: '数学科学学院', year: '2023' },
      { type: '社会实践课程', name: '传统壁画绘制及创新应用', leader: '侯也', college: '美术学院', year: '2023' },
      { type: '社会实践课程', name: '在地设计与社会创新', leader: '高颂华', college: '设计学院', year: '2023' },
      { type: '线上课程', name: '教师口语艺术', leader: '马晓华', college: '文学院', year: '2025' },
      { type: '线上课程', name: '钢琴音乐欣赏', leader: '乌黎', college: '音乐学院', year: '2025' },
      { type: '线下课程', name: '常微分方程', leader: '阿拉坦仓', college: '数学科学学院', year: '2025' },
      { type: '线下课程', name: '中国古代文学', leader: '陆有富', college: '文学院', year: '2025' },
      { type: '线下课程', name: '蒙古族现代文学', leader: '满全', college: '蒙古学学院', year: '2025' },
      { type: '线上线下混合式课程', name: '游牧美学', leader: '吉日木图', college: '设计学院', year: '2025' },
      { type: '虚拟仿真实验教学课程', name: '沙林电草一体化生态产业经济仿真实验', leader: '胡伟华', college: '经济管理学院', year: '2025' },
      { type: '社会实践课程', name: '全景新闻报道一沉浸式融合报道实践', leader: '郭喜春', college: '新闻传播学院', year: '2025' },
    ] },
    { label: '自治区首批', short: '区级首批', courses: [
      { type: '线上课程', name: '土地经济学', leader: '张裕凤', college: '地理科学学院', year: '2021' },
      { type: '线上课程', name: '土壤地理学', leader: '姜洪涛', college: '地理科学学院', year: '2021' },
      { type: '线上课程', name: '玩转计算机二级--Office高级修炼', leader: '苟燕', college: '计算机科学技术学院', year: '2021' },
      { type: '线上课程', name: '现代教育技术应用', leader: '边琦', college: '教育学院', year: '2021' },
      { type: '线上课程', name: '英语语音', leader: '郭玺平', college: '外国语学院', year: '2021' },
      { type: '线上课程', name: '古代汉语', leader: '任晓彤', college: '文学院', year: '2021' },
      { type: '线上课程', name: '数学分析1', leader: '吴嘎日迪', college: '数学科学学院', year: '2021' },
      { type: '线上课程', name: '有机化学', leader: '包永胜', college: '化学与环境科学学院', year: '2021' },
      { type: '线上课程', name: '速写', leader: '王桂素', college: '美术学院', year: '2021' },
      { type: '线上课程', name: '体操', leader: '高娃', college: '体育学院', year: '2021' },
      { type: '线上课程', name: '教育心理学', leader: '乌云特娜', college: '心理学院', year: '2021' },
      { type: '线上课程', name: '蒙古族现代文学', leader: '满全', college: '蒙古学学院', year: '2021' },
      { type: '线上课程', name: '马克思主义基本原理', leader: '马利霞', college: '马克思主义学院', year: '2021' },
      { type: '线上线下混合式课程', name: '大学计算机', leader: '苟燕', college: '计算机科学技术学院', year: '2021' },
      { type: '线上线下混合式课程', name: '品牌策划与设计', leader: '张馨友', college: '设计学院', year: '2021' },
      { type: '线上线下混合式课程', name: '英语写作', leader: '赵晓军', college: '外国语学院', year: '2021' },
      { type: '线上线下混合式课程', name: '幼儿园社会教育活动设计', leader: '朱晓红', college: '教育学院', year: '2021' },
      { type: '线上线下混合式课程', name: '中国古代史', leader: '李艳洁', college: '历史文化学院', year: '2021' },
      { type: '线上线下混合式课程', name: '公共管理学', leader: '王永明', college: '政府管理学院', year: '2021' },
      { type: '线上线下混合式课程', name: '土壤地理学', leader: '姜洪涛', college: '地理科学学院', year: '2021' },
      { type: '线上线下混合式课程', name: '大学物理', leader: '孙咏萍', college: '物理与电子信息学院', year: '2021' },
      { type: '社会实践课程', name: '空间设计二（展示设计）', leader: '范蒙', college: '设计学院', year: '2021' },
      { type: '社会实践课程', name: '非物质文化遗产——传统手工艺', leader: '敖其', college: '民族学人类学学院', year: '2021' },
      { type: '虚拟仿真实验教学课程', name: '分子生物学实验', leader: '红雨', college: '生命科学与技术学院', year: '2021' },
      { type: '虚拟仿真实验教学课程', name: '高频电子线路', leader: '杨帆', college: '物理与电子信息学院', year: '2021' },
      { type: '虚拟仿真实验教学课程', name: '沙林电藻一体化生态产业经济', leader: '齐义军', college: '经济管理学院', year: '2021' },
      { type: '虚拟仿真实验教学课程', name: '旅游规划与开发', leader: '长安', college: '旅游学院', year: '2021' },
    ] },
    { label: '自治区第二批', short: '区级第二批', courses: [
      { type: '线下课程', name: '心理学导论', leader: '七十三', college: '心理学院', year: '2021' },
      { type: '线下课程', name: '数学分析', leader: '吴嘎日迪', college: '数学科学学院', year: '2021' },
      { type: '线上线下混合式课程', name: '土地经济学', leader: '张裕凤', college: '地理科学学院', year: '2021' },
      { type: '线上线下混合式课程', name: '现代教育技术应用', leader: '边琦', college: '教育学院', year: '2021' },
      { type: '线上线下混合式课程', name: '程序设计基础', leader: '孟繁军', college: '计算机科学技术学院', year: '2021' },
      { type: '线上线下混合式课程', name: '力学', leader: '曹永军', college: '物理与电子信息学院', year: '2021' },
      { type: '社会实践课程', name: '在地设计与社会创新', leader: '高颂华', college: '设计学院', year: '2021' },
      { type: '社会实践课程', name: '传统壁画绘制及创新应用', leader: '侯也', college: '美术学院', year: '2021' },
      { type: '虚拟仿真实验课程', name: '沙林电草一体化生态产业经济仿真实验', leader: '胡伟华', college: '经济管理学院', year: '2021' },
      { type: '虚拟仿真实验课程', name: '民族传统营造技艺传承与创新虚拟仿真实验教学', leader: '刘永平', college: '设计学院', year: '2021' },
    ] },
    { label: '自治区第三批', short: '区级第三批', courses: [
      { type: '线上课程', name: '人工智能与教育', leader: '张宏丽', college: '教育学院', year: '2025' },
      { type: '线上课程', name: '教师口语艺术', leader: '马晓华', college: '文学院', year: '2025' },
      { type: '线上课程', name: '劳动开创未来', leader: '秦兆祥', college: '教务处', year: '2025' },
      { type: '线上课程', name: '钢琴音乐欣赏', leader: '乌黎', college: '音乐学院', year: '2025' },
      { type: '线下课程', name: '物理化学', leader: '阿古拉', college: '化学与环境科学学院', year: '2025' },
      { type: '线下课程', name: '中学英语教学设计', leader: '那日苏', college: '外国语学院', year: '2025' },
      { type: '线下课程', name: '管理学', leader: '张蕾', college: '经济管理学院', year: '2025' },
      { type: '线下课程', name: '习近平新时代中国特色社会主义思想概论', leader: '齐义军', college: '马克思主义学院', year: '2025' },
      { type: '线下课程', name: '声传真善美人文方圆 歌颂新时代家国情怀——音乐学专业必修课程《声乐》', leader: '侯文杰', college: '音乐学院', year: '2025' },
      { type: '线下课程', name: '常微分方程', leader: '阿拉坦仓', college: '数学科学学院', year: '2025' },
      { type: '线下课程', name: '中国古代文学', leader: '陆有富', college: '文学院', year: '2025' },
      { type: '线上线下混合式课程', name: '内蒙古地理', leader: '长安', college: '地理科学学院', year: '2025' },
      { type: '线上线下混合式课程', name: '理论力学', leader: '那日苏', college: '物理与电子信息学院', year: '2025' },
      { type: '线上线下混合式课程', name: '环境化学', leader: '塔娜', college: '化学与环境科学学院', year: '2025' },
      { type: '线上线下混合式课程', name: '无机化学基础实验', leader: '赵斯琴', college: '化学与环境科学学院', year: '2025' },
      { type: '线上线下混合式课程', name: '数字逻辑', leader: '张鹏举', college: '计算机科学技术学院', year: '2025' },
      { type: '线上线下混合式课程', name: '学前儿童感觉统合教育', leader: '左雪', college: '教育学院', year: '2025' },
      { type: '线上线下混合式课程', name: '媒介素养', leader: '郑珠', college: '教育学院', year: '2025' },
      { type: '线上线下混合式课程', name: '运动规律', leader: '王睿志', college: '设计学院', year: '2025' },
      { type: '线上线下混合式课程', name: '游牧美学', leader: '吉日木图', college: '设计学院', year: '2025' },
      { type: '虚拟仿真实验教学课程', name: '内蒙古风沙地貌自然地理综合实习虚拟仿真实验', leader: '萨楚拉', college: '地理科学学院', year: '2025' },
      { type: '虚拟仿真实验教学课程', name: '《蒙古马精神》虚拟仿真实验课', leader: '钢布和', college: '马克思主义学院', year: '2025' },
      { type: '社会实践课程', name: '美育社会实践', leader: '杨家伟', college: '美术学院', year: '2025' },
      { type: '社会实践课程', name: '全景新闻报道——沉浸式融合报道实践', leader: '郭喜春', college: '新闻传播学院', year: '2025' },
      { type: '社会实践课程', name: '灾害风险科学', leader: '那仁满都拉', college: '地理科学学院', year: '2025' },
      { type: '社会实践课程', name: '创新创业实践', leader: '钱淑芳', college: '设计学院', year: '2025' },
    ] },
  ],

  /* 课程成果广场：学银在线（xueyinonline.com）上内蒙古师范大学的真实开课 */
  realCourses: [
    { id: '265870010', name: '现代教育技术应用', term: '2026 秋季学期', teacher: '边琦 教授', college: '教育学院', level: '国家级混合式一流本科课程', hours: 32, cover: 'assets/covers/265870010.jpg' },
    { id: '266072892', name: '英语语音', term: '第 15 期 · 2026 秋', teacher: '郭玺平 副教授', college: '外国语学院', level: '国家级线上一流本科课程', hours: 32, cover: 'assets/covers/266072892.jpg' },
    { id: '265863820', name: '土地经济学', term: '2026 秋季学期', teacher: '张裕凤', college: '地理科学学院', level: '第二批国家级混合式一流本科课程', hours: 72, cover: 'assets/covers/265863820.jpg' },
    { id: '265947110', name: '钢琴音乐欣赏', term: '2026 秋季学期', teacher: '乌黎', college: '音乐学院', level: '国家一流课程', hours: 38, cover: 'assets/covers/265947110.jpg' },
    { id: '266326028', name: '劳动开创未来', term: '第 13 期 · 2026 秋季', teacher: '秦兆祥', college: '教务处', level: '自治区级一流本科课程', hours: 32, cover: 'assets/covers/266326028.jpg' },
    { id: '265801414', name: '媒介素养', term: '2026 秋季', teacher: '郑珠 副教授', college: '教育学院', level: '自治区级一流本科课程', hours: 32, cover: 'assets/covers/265801414.jpg' },
    { id: '267387971', name: '大学语文', term: '2026 秋', teacher: '石海光 副教授', college: '文学院', level: '', hours: 0, cover: 'assets/covers/267387971.jpg' },
    { id: '262889065', name: '青少年编程技能', term: '第 11 期 · 2026 春', teacher: '王素坤', college: '计算机科学技术学院', level: '', hours: 32, cover: 'assets/covers/262889065.jpg' },
    { id: '266073039', name: '英语四级备考方法与策略', term: '第 9 期 · 2026 秋', teacher: '郭玺平 副教授', college: '外国语学院', level: '', hours: 40, cover: 'assets/covers/266073039.jpg' },
    { id: '266168125', name: '大学生职业生涯规划与就业指导', term: '第 3 期 · 2026 秋', teacher: '边建平', college: '学生工作处', level: '', hours: 0, cover: 'assets/covers/266168125.jpg' }
  ],

  /* 首页：一流本科课程（按名单去重，标注最高认定层级） */
  smartCourses: [
    { name: '大学计算机', type: '线上线下混合式课程', leader: '苟燕', college: '计算机科学技术学院', year: '2020', level: '国家级', batches: '国家级、自治区首批' },
    { name: '英语语音', type: '线上课程', leader: '郭玺平', college: '外国语学院', year: '2023', level: '国家级', batches: '国家级、自治区首批' },
    { name: '民族传统营造技艺传承与创新虚拟仿真实验教学', type: '虚拟仿真实验课程', leader: '刘永平', college: '设计学院', year: '2023', level: '国家级', batches: '国家级、自治区第二批' },
    { name: '土地经济学', type: '线上线下混合式课程', leader: '张裕凤', college: '地理科学学院', year: '2023', level: '国家级', batches: '国家级、自治区首批、自治区第二批' },
    { name: '现代教育技术应用', type: '线上线下混合式课程', leader: '边琦', college: '教育学院', year: '2023', level: '国家级', batches: '国家级、自治区首批、自治区第二批' },
    { name: '土壤地理学', type: '线上线下混合式课程', leader: '姜洪涛', college: '地理科学学院', year: '2023', level: '国家级', batches: '国家级、自治区首批' },
    { name: '程序设计基础', type: '线上线下混合式课程', leader: '孟繁军', college: '计算机科学技术学院', year: '2023', level: '国家级', batches: '国家级、自治区第二批' },
    { name: '心理学导论', type: '线下课程', leader: '七十三', college: '心理学院', year: '2023', level: '国家级', batches: '国家级、自治区第二批' },
    { name: '数学分析', type: '线下课程', leader: '吴嘎日迪', college: '数学科学学院', year: '2023', level: '国家级', batches: '国家级、自治区第二批' },
    { name: '传统壁画绘制及创新应用', type: '社会实践课程', leader: '侯也', college: '美术学院', year: '2023', level: '国家级', batches: '国家级、自治区第二批' },
    { name: '在地设计与社会创新', type: '社会实践课程', leader: '高颂华', college: '设计学院', year: '2023', level: '国家级', batches: '国家级、自治区第二批' },
    { name: '教师口语艺术', type: '线上课程', leader: '马晓华', college: '文学院', year: '2025', level: '国家级', batches: '国家级、自治区第三批' },
    { name: '钢琴音乐欣赏', type: '线上课程', leader: '乌黎', college: '音乐学院', year: '2025', level: '国家级', batches: '国家级、自治区第三批' },
    { name: '常微分方程', type: '线下课程', leader: '阿拉坦仓', college: '数学科学学院', year: '2025', level: '国家级', batches: '国家级、自治区第三批' },
    { name: '中国古代文学', type: '线下课程', leader: '陆有富', college: '文学院', year: '2025', level: '国家级', batches: '国家级、自治区第三批' },
    { name: '蒙古族现代文学', type: '线下课程', leader: '满全', college: '蒙古学学院', year: '2025', level: '国家级', batches: '国家级、自治区首批' },
    { name: '游牧美学', type: '线上线下混合式课程', leader: '吉日木图', college: '设计学院', year: '2025', level: '国家级', batches: '国家级、自治区第三批' },
    { name: '沙林电草一体化生态产业经济仿真实验', type: '虚拟仿真实验教学课程', leader: '胡伟华', college: '经济管理学院', year: '2025', level: '国家级', batches: '国家级、自治区第二批' },
    { name: '全景新闻报道一沉浸式融合报道实践', type: '社会实践课程', leader: '郭喜春', college: '新闻传播学院', year: '2025', level: '国家级', batches: '国家级' },
    { name: '玩转计算机二级--Office高级修炼', type: '线上课程', leader: '苟燕', college: '计算机科学技术学院', year: '2021', level: '自治区级', batches: '自治区首批' },
    { name: '古代汉语', type: '线上课程', leader: '任晓彤', college: '文学院', year: '2021', level: '自治区级', batches: '自治区首批' },
    { name: '数学分析1', type: '线上课程', leader: '吴嘎日迪', college: '数学科学学院', year: '2021', level: '自治区级', batches: '自治区首批' },
    { name: '有机化学', type: '线上课程', leader: '包永胜', college: '化学与环境科学学院', year: '2021', level: '自治区级', batches: '自治区首批' },
    { name: '速写', type: '线上课程', leader: '王桂素', college: '美术学院', year: '2021', level: '自治区级', batches: '自治区首批' },
    { name: '体操', type: '线上课程', leader: '高娃', college: '体育学院', year: '2021', level: '自治区级', batches: '自治区首批' },
    { name: '教育心理学', type: '线上课程', leader: '乌云特娜', college: '心理学院', year: '2021', level: '自治区级', batches: '自治区首批' },
    { name: '马克思主义基本原理', type: '线上课程', leader: '马利霞', college: '马克思主义学院', year: '2021', level: '自治区级', batches: '自治区首批' },
    { name: '品牌策划与设计', type: '线上线下混合式课程', leader: '张馨友', college: '设计学院', year: '2021', level: '自治区级', batches: '自治区首批' },
    { name: '英语写作', type: '线上线下混合式课程', leader: '赵晓军', college: '外国语学院', year: '2021', level: '自治区级', batches: '自治区首批' },
    { name: '幼儿园社会教育活动设计', type: '线上线下混合式课程', leader: '朱晓红', college: '教育学院', year: '2021', level: '自治区级', batches: '自治区首批' },
    { name: '中国古代史', type: '线上线下混合式课程', leader: '李艳洁', college: '历史文化学院', year: '2021', level: '自治区级', batches: '自治区首批' },
    { name: '公共管理学', type: '线上线下混合式课程', leader: '王永明', college: '政府管理学院', year: '2021', level: '自治区级', batches: '自治区首批' },
    { name: '大学物理', type: '线上线下混合式课程', leader: '孙咏萍', college: '物理与电子信息学院', year: '2021', level: '自治区级', batches: '自治区首批' },
    { name: '空间设计二（展示设计）', type: '社会实践课程', leader: '范蒙', college: '设计学院', year: '2021', level: '自治区级', batches: '自治区首批' },
    { name: '非物质文化遗产——传统手工艺', type: '社会实践课程', leader: '敖其', college: '民族学人类学学院', year: '2021', level: '自治区级', batches: '自治区首批' },
    { name: '分子生物学实验', type: '虚拟仿真实验教学课程', leader: '红雨', college: '生命科学与技术学院', year: '2021', level: '自治区级', batches: '自治区首批' },
    { name: '高频电子线路', type: '虚拟仿真实验教学课程', leader: '杨帆', college: '物理与电子信息学院', year: '2021', level: '自治区级', batches: '自治区首批' },
    { name: '沙林电藻一体化生态产业经济', type: '虚拟仿真实验教学课程', leader: '齐义军', college: '经济管理学院', year: '2021', level: '自治区级', batches: '自治区首批' },
    { name: '旅游规划与开发', type: '虚拟仿真实验教学课程', leader: '长安', college: '旅游学院', year: '2021', level: '自治区级', batches: '自治区首批' },
    { name: '力学', type: '线上线下混合式课程', leader: '曹永军', college: '物理与电子信息学院', year: '2021', level: '自治区级', batches: '自治区第二批' },
    { name: '人工智能与教育', type: '线上课程', leader: '张宏丽', college: '教育学院', year: '2025', level: '自治区级', batches: '自治区第三批' },
    { name: '劳动开创未来', type: '线上课程', leader: '秦兆祥', college: '教务处', year: '2025', level: '自治区级', batches: '自治区第三批' },
    { name: '物理化学', type: '线下课程', leader: '阿古拉', college: '化学与环境科学学院', year: '2025', level: '自治区级', batches: '自治区第三批' },
    { name: '中学英语教学设计', type: '线下课程', leader: '那日苏', college: '外国语学院', year: '2025', level: '自治区级', batches: '自治区第三批' },
    { name: '管理学', type: '线下课程', leader: '张蕾', college: '经济管理学院', year: '2025', level: '自治区级', batches: '自治区第三批' },
    { name: '习近平新时代中国特色社会主义思想概论', type: '线下课程', leader: '齐义军', college: '马克思主义学院', year: '2025', level: '自治区级', batches: '自治区第三批' },
    { name: '声传真善美人文方圆 歌颂新时代家国情怀——音乐学专业必修课程《声乐》', type: '线下课程', leader: '侯文杰', college: '音乐学院', year: '2025', level: '自治区级', batches: '自治区第三批' },
    { name: '内蒙古地理', type: '线上线下混合式课程', leader: '长安', college: '地理科学学院', year: '2025', level: '自治区级', batches: '自治区第三批' },
    { name: '理论力学', type: '线上线下混合式课程', leader: '那日苏', college: '物理与电子信息学院', year: '2025', level: '自治区级', batches: '自治区第三批' },
    { name: '环境化学', type: '线上线下混合式课程', leader: '塔娜', college: '化学与环境科学学院', year: '2025', level: '自治区级', batches: '自治区第三批' },
    { name: '无机化学基础实验', type: '线上线下混合式课程', leader: '赵斯琴', college: '化学与环境科学学院', year: '2025', level: '自治区级', batches: '自治区第三批' },
    { name: '数字逻辑', type: '线上线下混合式课程', leader: '张鹏举', college: '计算机科学技术学院', year: '2025', level: '自治区级', batches: '自治区第三批' },
    { name: '学前儿童感觉统合教育', type: '线上线下混合式课程', leader: '左雪', college: '教育学院', year: '2025', level: '自治区级', batches: '自治区第三批' },
    { name: '媒介素养', type: '线上线下混合式课程', leader: '郑珠', college: '教育学院', year: '2025', level: '自治区级', batches: '自治区第三批' },
    { name: '运动规律', type: '线上线下混合式课程', leader: '王睿志', college: '设计学院', year: '2025', level: '自治区级', batches: '自治区第三批' },
    { name: '内蒙古风沙地貌自然地理综合实习虚拟仿真实验', type: '虚拟仿真实验教学课程', leader: '萨楚拉', college: '地理科学学院', year: '2025', level: '自治区级', batches: '自治区第三批' },
    { name: '《蒙古马精神》虚拟仿真实验课', type: '虚拟仿真实验教学课程', leader: '钢布和', college: '马克思主义学院', year: '2025', level: '自治区级', batches: '自治区第三批' },
    { name: '美育社会实践', type: '社会实践课程', leader: '杨家伟', college: '美术学院', year: '2025', level: '自治区级', batches: '自治区第三批' },
    { name: '全景新闻报道——沉浸式融合报道实践', type: '社会实践课程', leader: '郭喜春', college: '新闻传播学院', year: '2025', level: '自治区级', batches: '自治区第三批' },
    { name: '灾害风险科学', type: '社会实践课程', leader: '那仁满都拉', college: '地理科学学院', year: '2025', level: '自治区级', batches: '自治区第三批' },
    { name: '创新创业实践', type: '社会实践课程', leader: '钱淑芳', college: '设计学院', year: '2025', level: '自治区级', batches: '自治区第三批' },
  ],

  /* 首页：AI 矩阵 · 垂域大模型（慧师师范教育大模型） */
  aiModels: [
    {
      id: 'huishi',
      name: '慧师师范教育大模型',
      en: 'HUISHI TEACHER EDUCATION LARGE MODEL',
      tag: '师范教育 · 通用底座',
      desc: '面向师范生培养与教师专业发展，贯通师德养成、教学能力训练、教研科研与校地协同，是学校师范教育的统一智能底座',
      url: 'https://imnusfjy.mh.chaoxing.com',
      cover: 'assets/ai-clinical.jpg',
      pillars: [
        { name: '师德养成', desc: '职业理念、教育法规与教师职业道德的情境化训练' },
        { name: '教学能力', desc: '教学设计、试讲演练、答辩模拟与课堂诊断' },
        { name: '教研科研', desc: '课题选题、文献速读、教研成果转化为教学案例' },
        { name: '校地协同', desc: '服务盟市教研、旗县教学点与教师培训' }
      ]
    }
  ],

  /* 首页：AI 资源中心 · 知识库矩阵 */
  knowledgeBases: [
    {
      id: 'info-computing',
      name: '信息与计算科学专业AI知识库',
      subject: '计算机科学',
      desc: '深度融合人工智能技术，整合数学分析、程序设计与算法语言、数据结构等核心内容的教材、学术文献与研究报告。',
      cover: 'assets/knowledge/info-computing.jpg',
      date: '2026-06-30'
    },
    {
      id: 'statistics',
      name: '统计学专业AI知识库',
      subject: '统计学',
      desc: '系统整合概率论、数理统计、多元分析等核心内容，面向统计研究、数据分析与跨学科应用提供知识支撑。',
      cover: 'assets/knowledge/statistics.jpg',
      date: '2026-06-30'
    },
    {
      id: 'mathematics',
      name: '数学与应用数学专业AI知识库',
      subject: '数学',
      desc: '融合人工智能与专业数学知识，整合分析学、代数学、几何学等核心内容，服务数学研究和跨学科应用。',
      cover: 'assets/knowledge/mathematics.jpg',
      date: '2026-06-30'
    },
    {
      id: 'public-math',
      name: '公共数学AI知识库',
      subject: '数学',
      desc: '系统梳理高等数学、线性代数、概率论等核心内容，为自主探究和循证教学提供精准的知识检索。',
      cover: 'assets/knowledge/public-math.jpg',
      date: '2026-06-30'
    },
    {
      id: 'chemistry',
      name: '化学专业AI知识库',
      subject: '化学',
      desc: '融合化学专业教材图书、学术文献、学科知识、教学方法与最新科研成果，赋能精准教学与探究式学习。',
      cover: 'assets/knowledge/chemistry.jpg',
      date: '2026-01-15'
    },
    {
      id: 'special-education',
      name: '特殊教育专业AI知识库',
      subject: '教育学',
      desc: '融合特殊教育专业教材图书、学术文献、研究报告、应用案例等内容，为特殊教育人才培养提供支持。',
      cover: 'assets/knowledge/special-education.jpg',
      date: '2026-01-15',
      url: 'https://robot.chaoxing.com/prime/web?unitId=333214&robotId=d6a76e8e0df0477fae1b2c3610815128&kid=1613794&type=single'
    },
    {
      id: 'education',
      name: '教育学专业AI知识库',
      subject: '教育学',
      desc: '整合教育学专业教材专著、学术文献、教育理论、研究方法、政策与教育实践、德育思想等资源。',
      cover: 'assets/knowledge/education.jpg',
      date: '2026-01-15',
      url: 'https://robot.chaoxing.com/prime/web?unitId=333214&robotId=d6a76e8e0df0477fae1b2c3610815128&kid=1613788&type=single'
    },
    {
      id: 'primary-education',
      name: '小学教育专业AI知识库',
      subject: '教育学',
      desc: '融合小学教育专业教材图书、学术文献、政策法规、行业标准、教学案例等内容，赋能小学教师教学。',
      cover: 'assets/knowledge/primary-education.jpg',
      date: '2026-01-15',
      url: 'https://robot.chaoxing.com/prime/web?unitId=333214&robotId=d6a76e8e0df0477fae1b2c3610815128&kid=1613789&type=single'
    }
  ],

  /* 服务层：待办场景 */
  todoScenes: [
    { role: '学生', items: ['教资报名截止', '模拟考试开考', '教育实习交接', '科研节点提交'] },
    { role: '教师', items: ['备课任务', '作业批阅', '课题申报', '指导学生'] },
    { role: '管理者', items: ['评估节点', '数据上报截止', '资源与授权审批'] }
  ],

  /* 智能体矩阵：挂在「AI 智能体」区；两个大模型挂在「垂域大模型」区（aiModels） */
  agents: [
    { name: '师小助', tag: '学校 AI 智能体', avatar: 'assets/mascot-shixiaozhu.png', desc: '面向师范生的课程知识问答、教学设计辅助与教研支持，可对接课程与资源库', url: 'https://robot.chaoxing.com/coze?unitId=2062&robotId=c963f20ee6a2433db8ee6c1a2c77c64c', cover: 'assets/agents/agent-1.jpg', tags: ['校级智能体', '学习助手', '师范教育'] },
    { name: '三笔一话', tag: '师范生技能训练智能体', desc: '面向三笔字与普通话考证训练，提供书写诊断、发音测评、训练任务与改进建议', url: '#/student/skills', cover: 'assets/agents/agent-4.jpg', tags: ['三笔字', '普通话', '教学技能'] },
    { name: '班级管理实训助手', tag: '情境实训智能体', desc: '面向班级管理情境实训，提供案例演练、冲突处置、策略生成与复盘反馈', url: 'agents/classroom-management.html', cover: 'assets/agents/agent-2.jpg', tags: ['班级管理', '情境实训', '教育实践'] }
  ],

  /* 个人空间：教师资格证考试大纲（原执医考试大纲位） */
  outline: {
    title: '中小学教师资格考试大纲',
    edition: '2024 年版 · 教育部教育考试院',
    levels: [
      { name: '幼儿园', code: '101 / 102', subjects: '综合素质（幼儿园）、保教知识与能力', note: '面试不分科目' },
      { name: '小学', code: '201 / 202', subjects: '综合素质（小学）、教育教学知识与能力', note: '面试分学科' },
      { name: '中学', code: '301 / 302 / 303', subjects: '综合素质（中学）、教育知识与能力、学科知识与教学能力', note: '初中、高中分学科' },
      { name: '中职', code: '301 / 302 / 专业课', subjects: '综合素质（中学）、教育知识与能力、专业知识与教学能力', note: '专业课按专业报考' }
    ],
    middle: [
      { subject: '综合素质', code: '301', score: 150, minutes: 120, chapters: [
        { name: '职业理念', points: 4, detail: '教育观 · 学生观 · 教师观', state: 'bad', acc: 42 },
        { name: '教育法律法规', points: 5, detail: '教育法 · 教师法 · 未成年人保护法 · 学生伤害事故处理办法', state: 'warn', acc: 64 },
        { name: '教师职业道德', points: 3, detail: '职业道德规范 · 职业行为准则 · 师德修养', state: 'bad', acc: 51 },
        { name: '文化素养', points: 4, detail: '历史常识 · 科学常识 · 文学常识 · 艺术鉴赏', state: 'none', acc: 0 },
        { name: '基本能力', points: 4, detail: '阅读理解 · 逻辑思维 · 信息处理 · 写作', state: 'warn', acc: 62 }
      ]},
      { subject: '教育知识与能力', code: '302', score: 150, minutes: 120, chapters: [
        { name: '教育基础知识和基本原理', points: 6, detail: '教育的产生与发展 · 教育与社会 · 教育与人的发展', state: 'warn', acc: 68 },
        { name: '中学课程', points: 4, detail: '课程类型 · 课程改革 · 课程标准', state: 'bad', acc: 47 },
        { name: '中学教学', points: 6, detail: '教学过程 · 教学原则 · 教学方法 · 教学组织形式', state: 'bad', acc: 41 },
        { name: '中学生学习心理', points: 6, detail: '学习动机 · 学习迁移 · 知识技能形成', state: 'bad', acc: 39 },
        { name: '中学生发展心理', points: 5, detail: '认知发展 · 情绪 · 人格与社会性', state: 'ok', acc: 91 },
        { name: '中学生心理辅导', points: 3, detail: '心理健康标准 · 心理辅导方法', state: 'bad', acc: 55 },
        { name: '中学德育', points: 5, detail: '品德发展 · 德育原则 · 德育方法', state: 'bad', acc: 28 },
        { name: '中学班级管理与教师心理', points: 4, detail: '班集体建设 · 课堂管理 · 教师心理', state: 'ok', acc: 86 }
      ]},
      { subject: '学科知识与教学能力', code: '303', score: 150, minutes: 120, chapters: [
        { name: '学科知识', points: 5, detail: '学科基础 · 课程标准 · 学科思想方法', state: 'warn', acc: 57 },
        { name: '教学设计', points: 4, detail: '教学目标 · 教学重难点 · 教学过程 · 板书设计', state: 'bad', acc: 45 },
        { name: '教学实施', points: 4, detail: '课堂导入 · 教学媒体 · 学习方式指导', state: 'warn', acc: 62 },
        { name: '教学评价', points: 3, detail: '评价理念 · 评价方法 · 教学反思', state: 'ok', acc: 82 }
      ]}
    ]
  }
};

/* 搜索索引 */
FL.data.searchIndex = (function () {
  var out = [];
  FL.data.points.forEach(function (p) {
    out.push({ title: p.name, type: '考点', sub: p.module, href: '#/student/exam' });
  });
  FL.data.courses.forEach(function (c) {
    out.push({ title: c.name, type: '课程', sub: c.college + ' · ' + c.type, href: '#/student/knowledge' });
  });
  FL.data.courseLists.forEach(function (g) {
    g.courses.forEach(function (c) {
      out.push({ title: c.name, type: '一流课程', sub: g.label + ' · ' + c.college + ' · ' + c.leader, href: '#/student/courses' });
    });
  });
  FL.data.aiModels.forEach(function (m) {
    out.push({ title: m.name, type: '大模型', sub: m.tag, href: m.url });
  });
  FL.data.resources.forEach(function (r) {
    out.push({ title: r.name, type: '资源', sub: r.college + ' · ' + r.type, href: '#/admin/resources' });
  });
  FL.data.gateway.packs.forEach(function (g) {
    out.push({ title: g.name, type: '资源包', sub: g.audience + ' · ' + g.langs.join(' / '), href: '#/gateway' });
  });
  FL.data.regional.forEach(function (r) {
    out.push({ title: r.name, type: '区域教育专题', sub: r.cat + ' · ' + r.exam, href: '#/student/knowledge' });
  });
  FL.data.daliCases.forEach(function (c) {
    out.push({ title: c.dx + ' · ' + c.title, type: '本地案例', sub: c.county + ' · ' + c.dept, href: '#/student/knowledge' });
  });
  FL.data.counties.forEach(function (c) {
    out.push({ title: c.name, type: '教学点', sub: c.sites + ' 个站点 · ' + c.res + ' 门资源', href: '#/gateway' });
  });
  FL.data.affiliates.hospitals.forEach(function (h) {
    out.push({ title: h.name, type: '实践基地', sub: h.county + ' · ' + h.type, href: '#/gateway' });
  });
  FL.data.daliPacks.forEach(function (p) {
    out.push({ title: p.name, type: '特色资源包', sub: p.type + ' · ' + p.items + ' 项 · ' + p.owner, href: p.href });
  });
  FL.data.culture.forEach(function (c) {
    out.push({ title: c.name, type: '校本资源', sub: c.owner, href: '#/student/knowledge' });
  });
  FL.data.questions.forEach(function (q) {
    out.push({ title: q.stem.slice(0, 26) + '…', type: '试题', sub: q.module + ' · ' + q.type, href: '#/teacher/paper' });
  });
  FL.data.evaluation.majors.forEach(function (m) {
    out.push({ title: m.name + ' · 专业评估', type: '专业', sub: m.college + ' · ' + m.review, href: '#/admin/evaluation' });
  });
  ['四类教师资格考试', '证书图谱', '题库建设', '模拟考试', '错题本', '复习计划', '通过率分析', '教学技能实训', '校地协同：教育实习双选', '科研导航', '智慧备课', '考证与课程关联', '出题与批阅', '教学班管理', '教学运行数据', '专业建设与评估', '待审批事项', '待办与提醒', '区域教育专题', '民族教育资源'].forEach(function (t) {
    var href = '#/student/exam';
    if (t === '证书图谱') href = '#/student/graph';
    if (t === '模拟考试') href = '#/student/mock';
    if (t === '错题本' || t === '复习计划') href = '#/student/wrong';
    if (t === '出题与批阅' || t === '智慧备课') href = '#/teacher/courses';
    if (t === '题库建设') href = '#/teacher/bank';
    if (t === '考证与课程关联') href = '#/teacher/coverage';
    if (t === '教学班管理') href = '#/teacher/classes';
    if (t === '教学运行数据') href = '#/admin/ops';
    if (t === '专业建设与评估') href = '#/admin/evaluation';
    if (t === '待审批事项') href = '#/admin/approvals';
    if (t === '通过率分析') href = '#/admin/outcome';
    out.push({ title: t, type: '功能', sub: '平台能力', href: href });
  });
  return out;
})();
