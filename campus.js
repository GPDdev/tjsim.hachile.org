export const terms = [
  '大一上', '大一下', '大二上', '大二下', '大三上', '大三下', '大四上', '大四下'
];

export const majors = [
  { name: '土木工程', bonus: { practice: 10, research: 5 }, course: '桥梁工程', project: '一座能称重的纸桥' },
  { name: '计算机科学', bonus: { research: 15 }, course: '算法设计', project: '一套校园寻路程序' },
  { name: '车辆工程', bonus: { practice: 15 }, course: '车辆动力学', project: '一台能绕桩的模型车' },
  { name: '设计创意', bonus: { social: 10, practice: 5 }, course: '产品设计', project: '一套可拼装的宿舍家具' },
  { name: '经济管理', bonus: { social: 15 }, course: '管理学', project: '一份校门口小店的经营调查' },
  { name: '人文社科', bonus: { research: 8, social: 7 }, course: '社会调查', project: '一本四平路口述史' }
];

export const stats = {
  study: '学业', research: '科研', practice: '实践', social: '人缘', stress: '压力'
};

export const friends = [
  {
    name: '陆远', hobby: '车队的摄影担当', avatar: 2,
    meet: '赛车场边，陆远把相机递给你，指着取景框里的一道光说：“按快门，就现在！”',
    closer: '去嘉定的校车上，陆远给你留了靠窗的位置。一路上，你们分着一副耳机听歌。',
    ask: '他说下次想把相机架在三脚架上。“这次，照片里得有我们两个。”',
    yes: '十秒倒计时结束时，陆远刚好牵住了你的手。',
    together: ['车队试跑结束，你们在看台上拆开两盒已经凉了的炒饭。', '陆远冲洗了一卷胶片。整整三十六张，全是你没看镜头时的样子。'],
    farewell: '陆远翻出初见那天的照片。下一张合影，你们约在下一座城市。'
  },
  {
    name: '林夏', hobby: '校报的小记者', avatar: 3,
    meet: '林夏在三好坞做街采。“如果要给四年后的自己留一句话，你会说什么？”',
    closer: '你们从赤峰路走到大学路，聊了一路。录音笔早就没电了，谁也没有提醒谁。',
    ask: '新一期校报送到了。你翻开折角那一页，林夏在页边给你手写了三行小诗。',
    yes: '你在诗的末尾补上一句喜欢。林夏认真地给这句话画了颗红心。',
    together: ['校报截稿前一晚，你陪林夏校对到最后一个标点。', '你们把两张电影票夹进校报合订本，商量毕业后再来找。'],
    farewell: '林夏把那段断断续续的采访刻成了光盘，封面写着《我们，第一卷》。'
  },
  {
    name: '程一帆', hobby: '爱观星的理工生', avatar: 4,
    meet: '图书馆闭馆前，程一帆小声问你：“今晚的月亮特别亮，要不要去看一眼？”',
    closer: '你们在操场上找了半小时北斗七星，最后认出了一架每晚八点飞过的飞机。',
    ask: '手机亮起，程一帆发来一张星图。两颗星之间的虚线被他画成了小小的心形。',
    yes: '听见那句喜欢，他推了三次眼镜才答道：“我也是，从那天看月亮开始。”',
    together: ['天文社借出了望远镜。你们轮流看月面上的环形山。', '他用废纸板搭了一座小天文馆，打开台灯，星光就落在了你手上。'],
    farewell: '你和一帆在操场看完最后一次日落，约好每个月一起看一次满月。'
  },
  {
    name: '沈知雨', hobby: '总带着速写本', avatar: 5,
    meet: '樱花大道旁，沈知雨正画一只睡着的猫。她往边上挪了挪，给你腾出半张长椅。',
    closer: '你给她的速写本起名叫《同济猫谱》。翻到最后一页，里面多了一幅你的侧脸。',
    ask: '知雨递给你一张手绘明信片，画上是两个人共撑一把伞。背面空着，等你落笔。',
    yes: '你在背面写了自己的心意。知雨笑起来，把伞往你这边靠了靠。',
    together: ['你们走到苏州河边写生，一只海鸥抢走了半个面包。', '下雨了。你们在同一把伞下，慢慢走完了本来只需要五分钟的路。'],
    farewell: '知雨在毕业合照的背面画了一扇窗，窗外是你们商量过很多次的未来。'
  }
];

// Three ordinary and two popular electives rotate each semester.
export const courses = [
  { name: '数学思维', credits: 2, effect: { study: 16, stress: 4 } },
  { name: '城市漫步', credits: 2, effect: { social: 8, stress: -6 } },
  { name: '创客工坊', credits: 3, effect: { practice: 10, stress: 10 } },
  { name: '经典电影赏析', credits: 2, effect: { social: 5, stress: -10 } },
  { name: '数据分析入门', credits: 3, effect: { research: 9, stress: 10 } },
  { name: '学术英语', credits: 2, effect: { study: 13, research: 3 } },
  { name: '社会田野调查', credits: 3, effect: { practice: 8, social: 6, stress: 8 } },
  { name: '建筑与音乐', credits: 2, effect: { study: 10, stress: -4 } },
  { name: '科技论文写作', credits: 3, effect: { study: 9, research: 6, stress: 9 } },
  { name: '咖啡与生活', credits: 3, hot: true, effect: { social: 12, stress: -12 } },
  { name: '人工智能前沿', credits: 3, hot: true, effect: { research: 15, study: 8 } },
  { name: '龙舟竞渡', credits: 3, hot: true, effect: { practice: 14, social: 8 } },
  { name: '星空观测', credits: 3, hot: true, effect: { research: 12, stress: -9 } },
  { name: '上海话入门', credits: 3, hot: true, effect: { social: 16, study: 6 } },
  { name: '赛车设计实践', credits: 3, hot: true, effect: { practice: 16, research: 6 } },
  { name: '胶片摄影', credits: 3, hot: true, effect: { practice: 10, stress: -10 } },
  { name: '科幻与哲学', credits: 3, hot: true, effect: { study: 19, stress: -6 } },
  { name: '校园文化导览', credits: 2, effect: { social: 4 } },
  { name: '文献检索', credits: 2, effect: { study: 5 } }
];

export const contests = [
  { name: '结构设计竞赛', skills: ['practice', 'study'], story: '最后一块砝码落下，模型桥轻轻颤了一下。' },
  { name: '数学建模竞赛', skills: ['study', 'research'], story: '你们在截止前九分钟上传了论文，终于敢合上电脑。' },
  { name: '创新创业大赛', skills: ['social', 'practice'], story: '最后一页亮起，全队站在台上，等着评委提问。' },
  { name: '智能车竞赛', skills: ['practice', 'research'], story: '小车冲进最后一个弯道，队友们都屏住了呼吸。' },
  { name: '校园辩论赛', skills: ['social', 'study'], story: '计时器归零，你刚好说完结辩的最后一个字。' },
  { name: '挑战杯', skills: ['research', 'social'], story: '几个月的调研被你们装订成了一本沉甸甸的报告。' }
];

export const activities = {
  study: {
    name: '图书馆自习', icon: 'book', effect: { study: 25, stress: 9 },
    stories: ['在图书馆抢到靠窗的座位，终于把上周的错题都做对了。', '嘉定图书馆的灯一盏盏亮起，你合上写满公式的笔记本。', '你把最难的一章讲给室友听，讲着讲着，自己也想明白了。']
  },
  research: {
    name: '进实验室', icon: 'flask', effect: { research: 15, study: 5, stress: 12 },
    stories: ['组会散场后，你留下来，第一次独立复现了论文里的图。', '调了三遍参数，屏幕上终于出现了预想中的曲线。', '导师在你的实验记录上圈出一处意外结果：“这里值得再看看。”']
  },
  practice: {
    name: '项目实践', icon: 'case', effect: { practice: 16, stress: 8 },
    stories: ['你和队友做出了第一版原型。', '你们带着原型跑了一圈校园，收回了满满一页修改意见。', '实习带教老师第一次把完整的小项目交给了你。']
  },
  social: {
    name: '社团活动', icon: 'people', effect: { social: 16, stress: -9 },
    stories: ['在百团大战的摊位后忙了一下午，回宿舍时多了好几个饭搭子。', '草坪音乐会临时缺人，你上台敲了两首歌的沙锤。', '社团策划的夜骑顺利收队，大家在赤峰路吃了顿热乎的夜宵。']
  },
  rest: {
    name: '放松一下', icon: 'tea', effect: { stress: -36, study: 6 },
    stories: ['关掉闹钟睡到自然醒。下午醒来，困扰你两天的题忽然有了解法。', '在三好坞坐了很久，什么也没做。临走时，湖边的小猫伸了个懒腰。', '沿着校园散步，绕远路买了两块刚出炉的小蛋糕。']
  },
  retake: {
    name: '补修课程', icon: 'pen', effect: { study: 8, stress: 10 },
    stories: ['你把那本卷了边的教材又读了一遍，补考通过，拿回了 4 学分。']
  },
  prep: {
    name: '考研复习', icon: 'pen', effect: { study: 17, stress: 10 },
    stories: ['天还没亮，自习室里已经有人了。你掐着表做完一套真题。']
  }
};

export const events = [
  {
    title: '校车只剩一个座位', text: '去嘉定的校车就要发车了，后面一位赶去答辩的同学正在翻找校园卡。',
    choices: [['把座位留给同学', { social: 12, stress: 6 }], ['上车预习今天的讲义', { study: 10 }]]
  },
  {
    title: '三好坞的橘猫', text: '脚边传来一声很轻的叫唤。你一低头，发现这只橘猫已经霸占了你的书包。',
    choices: [['陪它晒会儿太阳', { stress: -18 }], ['给校园猫社拍张定妆照', { social: 10, practice: 4 }]]
  },
  {
    title: '西南楼的深夜讨论', text: '室友突然坐起来问：“我们能不能把宿舍做成数字孪生？”距离熄灯只剩十分钟。',
    choices: [['画一张系统草图', { research: 9, practice: 5, stress: 8 }], ['约好明天再聊', { stress: -12, social: 4 }]]
  },
  {
    title: '食堂的最后一块大排', text: '午高峰，两条队伍同时排到窗口。你和隔壁班同学的目光落在了同一块大排上。',
    choices: [['一起拼桌，分着吃', { social: 10, stress: -6 }], ['买碗面，赶去占座', { study: 10 }]]
  },
  {
    title: '图书馆的神秘纸条', text: '一本旧教材里夹着往届学长画的思维导图，背面写着“下一位同学请继续补充”。',
    choices: [['把缺掉的两章补上', { study: 16, stress: 5 }], ['拍下思路，分享给学习小组', { study: 6, social: 8 }]]
  },
  {
    title: '突然下起了大雨', text: '刚走出教学南楼，一场暴雨把大家困在门廊下。离社团排练还剩五分钟。',
    choices: [['和同学拼一把伞', { social: 10 }], ['趁雨大回教室做题', { study: 12, stress: 4 }]]
  },
  {
    title: '工作室的钥匙', text: '学长把工作室的钥匙递给你。今晚可以试用一台刚到的新设备，但明天有早八。',
    choices: [['留下来跑实验', { research: 14, stress: 12 }], ['请他发份手册，先读原理', { study: 9, research: 3 }]]
  },
  {
    title: '赤峰路的旧书摊', text: '摊主准备收摊，允许你从最后一箱书里免费挑一本带走。',
    choices: [['一本写满批注的习题册', { study: 12 }], ['一本老上海街区图册', { practice: 8, stress: -6 }]]
  },
  {
    title: '选修课临时点名', text: '老师抽到了你的学号，邀请你聊聊上周的阅读材料。这题你还真想过。',
    choices: [['上台做即兴分享', { social: 8, study: 6, stress: 3 }], ['课后把想法写成短文', { research: 9, study: 4 }]]
  },
  {
    title: '凌晨两点的邮件', text: '合作者发现数据里有一列标错了单位。明天就是展示日，所有图都要重画。',
    choices: [['写脚本批量重算', { practice: 12, research: 6, stress: 12 }], ['喊醒队友一起分工', { social: 9, practice: 5, stress: 3 }]]
  },
  {
    title: '校园开放日', text: '来访的高中生围着你，问同济最值得去的地方。你愿意带他们走一趟吗？',
    choices: [['带队逛校园', { social: 14, stress: 3 }], ['去展厅演示作品', { practice: 9, research: 4 }]]
  },
  {
    title: '一张多出来的演出票', text: '朋友临时有事，把礼堂第一排的票塞到你手里。今晚的学习计划还没开始。',
    choices: [['去听一场音乐会', { stress: -22 }], ['送给室友，自己去自习', { study: 9, social: 4 }]]
  },
  {
    title: '梧桐叶标本', season: 0, text: '四平路的梧桐叶铺了一地。校园文创社正在收集这一季的颜色。',
    choices: [['和设计组一起做书签', { practice: 8, social: 6 }], ['夹进书里，慢慢走回去', { stress: -15 }]]
  },
  {
    title: '樱花大道的相机', season: 1, text: '花开得正好，有位校友想按二十年前的角度再拍一张照片。',
    choices: [['帮忙找回当年的机位', { social: 9, practice: 6 }], ['坐在树下整理笔记', { study: 10, stress: -5 }]]
  },
  {
    title: '迎新晚会救场', first: 0, last: 1, text: '有个节目临时上不了台。主持人举着话筒问台下，谁愿意唱首歌？',
    choices: [['拉上室友合唱', { social: 15, stress: 4 }], ['去后台帮忙切换投影', { practice: 10 }]]
  },
  {
    title: '第一份实习的面试', first: 2, text: '面试官合上简历：“如果现在给你一个星期，你最想做什么？”',
    choices: [['现场展示自己的小项目', { practice: 15, stress: 6 }], ['讲讲一直没解决的研究问题', { research: 11, social: 3 }]]
  },
  {
    title: '学术海报倒计时', first: 3, text: '研讨会突然空出一块展板。你手里正好有一份没整理完的实验数据。',
    choices: [['连夜赶出海报', { research: 16, stress: 14 }], ['去听报告，记下提问', { study: 9, research: 5 }]]
  },
  {
    title: '匿名的课程反馈', first: 1, text: '老师想知道课程里最难的部分。你翻着笔记，发现半本都打了问号。',
    choices: [['整理一份勘误清单', { study: 15, stress: 4 }], ['组织一次同伴答疑', { social: 10, study: 5 }]]
  },
  {
    title: '队友的复盘邀请', won: true, text: '奖状寄到了，队友想把那段反复失败的过程讲给下一届听。',
    choices: [['一起做场分享会', { social: 14, practice: 4 }], ['把实验过程整理成文', { research: 12, study: 4 }]]
  },
  {
    title: '写给未来的明信片', first: 5, text: '毕业季的摊位上，摆着一只写有“寄给五年后的我”的蓝色邮筒。',
    choices: [['写下想去研究的问题', { research: 9, study: 6 }], ['约老朋友五年后重聚', { social: 9, stress: -12 }]]
  },
  {
    title: '面包店前的偶遇', dating: true, text: '你们在校门口的面包店碰了个正着。两个人都买了对方最喜欢的那一款。',
    choices: [['一起去湖边走一圈', { stress: -20, social: 3 }], ['打包带去图书馆', { study: 13, stress: -4 }]]
  }
];

export const endings = [
  { id: 'stay', title: '再见，四平路 1239 号', hint: '取得推免资格，选择留校', story: '毕业典礼刚结束，你又刷开了实验室的门。门后有一张新贴的姓名牌，还有一个没解完的问题。下一学年，还是同济见。' },
  { id: 'away', title: '下一站，远方', hint: '满足外校夏令营条件并接受推免', story: '去新学校的车票夹在录取通知书里。你把行李寄走，最后沿着熟悉的林荫道走了一遍。这一次，走向校门外。' },
  { id: 'exam', title: '春天的来信', hint: '选择考研，备考 3 次且绩点达到 3.00', story: '复试名单刷新了好多回，你终于在录取结果里读到自己的名字。那本翻掉封皮的单词书，可以退休了。' },
  { id: 'job', title: '工牌和校园卡', hint: '选择求职，实践达到 60', story: '第一天报到，刷门禁时你下意识掏出了校园卡。新同事笑了笑，替你推开门。你也有了自己的工位。' },
  { id: 'venture', title: '从宿舍到工作室', hint: '选择创业，实践、人缘均达到 50', story: '毕业前的小项目有了第一个付费用户。你们在五角场租下小小的工作室，白板上又写满了大家的点子。' },
  { id: 'service', title: '去山那边', hint: '选择志愿服务，人缘达到 60', story: '告别上海，列车穿过平原和群山。你拎着一箱图书走进小小的教室，在黑板上写下自己的名字。' },
  { id: 'love', title: '两个人的车票', hint: '选择自由探索，和恋人相伴毕业', story: '离校那天，你们一人拎着一只行李箱。两个曾经陌生的人，如今在同一张地图上标记着未来。' },
  { id: 'champion', title: '领奖台的常客', hint: '自由探索，单身并获得至少 4 次竞赛奖', story: '你把奖杯分给队友，自己留下了一块磨得发亮的鼠标垫。上面还有第一场比赛时，全队歪歪扭扭的签名。' },
  { id: 'lab', title: '我的第一篇论文', hint: '自由探索，科研达到 72', story: '毕业合影时，手机里弹出论文接收邮件。快门按下的那一刻，你笑得比谁都开心。' },
  { id: 'friends', title: '走到哪都有朋友', hint: '自由探索，人缘达到 75', story: '你拍了十几张不同的毕业合照，从车队拍到剧社，从教室拍到草坪。相册放不下了，群聊还在响。' },
  { id: 'summer', title: '平凡而闪亮的夏天', hint: '修满学分，按自己的节奏毕业', story: '毕业袋里放着一叠车票、手写便签和一张有些褪色的校园卡。你想了想，这四年，过得挺好。' },
  { id: 'extra', title: '多留一季', hint: '大四结束时学分不足，或仍有待补修课程', story: '你没能和室友同一天离校。花又开了一回，熟悉的老师在教室门口招手。晚一点也没关系，下一段路还在。' }
];
