// =========================================================================
// 爆炸分析四层深度详情数据库（直接提取自室内施工图 B1.3/B1.4/B1.5/B2 布局图例与汇报 PDF）
// =========================================================================
export const LAYER_DETAILS = {
  layer_01_ceiling: {
    eyebrow: 'B1.5 MATERIAL CEILING · 天花材质与标高系统',
    title: '01 天花造型与材质体系',
    summary: '依据室内施工图《B1.5 天花材质图》及《B2.2 综合天花图》梳理：以 75% 通透率金属网天花与木饰面折线顶构成核心视觉层次，兼顾机电检修与吸音需求。',
    tabs: [
      {
        id: 'mesh_wood',
        label: '主材体系（金属网/木饰面）',
        items: [
          { swatch: '#d6bfa1', name: '金属网 - 香槟色（通透率 75%）', en: 'Metal Mesh - Champagne', spec: '主入口、能量吧、综合训练厅与休息区主体吊顶，上部喷涂深灰无机漆隐藏风管。' },
          { swatch: '#6d8299', name: '金属网 - 蓝灰色（通透率 75%）', en: 'Metal Mesh - Blue Grey', spec: '多功能球馆 +8.800m / +9.000m 挑高顶面，兼顾排烟与视觉通透感。' },
          { swatch: '#b9936c', name: '木饰面天花 / 木质折线板', en: 'Wood Ceiling / Folded Wood', spec: '球馆看台区及包间过渡段（标高 +3.600m），呼应室内墙面木饰面语言。' },
          { swatch: '#5f748d', name: '金属板 - 蓝灰色', en: 'Metal Panel - Blue Grey', spec: '多功能球馆周边结构收口及设备暗藏边界。' },
          { swatch: '#eceef2', name: '编织网 - 白色', en: 'Woven Mesh - White', spec: '特定功能区通透吊顶与装饰造型收口。' }
        ]
      },
      {
        id: 'plaster_open',
        label: '涂漆与张拉膜天花',
        items: [
          { swatch: '#f6f3ee', name: '张拉膜天花（发光软膜）', en: 'Barrisol Ceiling', spec: '儿童体适能、乒乓球室等需大面积均质无眩光照明的区域。' },
          { swatch: '#eaeaea', name: '石膏板天花 - 白色无机涂漆', en: 'Plaster Board Ceiling - White', spec: '标准过道、办公及服务区域平顶（含窗帘盒与暗藏灯槽构造）。' },
          { swatch: '#dbe4ea', name: '防水石膏板 - 白色无机涂漆', en: 'Waterproof Plaster Board - White', spec: '男女更衣室、淋浴间、卫生间及亲子更衣室潮湿区域专用。' },
          { swatch: '#a84232', name: '石膏板天花 - 红色无机涂料', en: 'Plaster Board Ceiling - Red', spec: '能量吧重点功能区顶面跳色，强化空间记忆点。' },
          { swatch: '#6a6f78', name: '裸顶 - 灰色 / 蓝灰色无机漆', en: 'Open Ceiling - Grey / Blue Grey', spec: '结构楼板、梁及综合机电管道统一喷涂灰色或蓝灰色无机漆（金属网上部背景）。' }
        ]
      }
    ],
    pins3D: [
      { tag: 'CL-01', label: '蓝灰色金属网天花 +9.0m', pos: [10.0, 8.6, -16.5] },
      { tag: 'CL-02', label: '香槟色金属网（通透率75%）', pos: [-8.0, 4.1, 8.0] },
      { tag: 'CL-03', label: '红色无机涂漆天花 · 能量吧', pos: [-7.5, 3.8, -4.5] },
      { tag: 'CL-04', label: '张拉膜发光顶 · 球室/体适能', pos: [-20.5, 3.9, 10.0] },
      { tag: 'CL-05', label: '防水石膏板顶 · 更衣淋浴区', pos: [-11.5, 3.5, -13.0] }
    ]
  },

  layer_02_lighting: {
    eyebrow: 'B2 CEILING LIGHTING PLAN · 施工图灯具表',
    title: '02 灯具形式与照明选型表',
    summary: '严格对照施工图《B2 天花灯具图》及《B2.1 灯具尺寸图》中的完整灯具编码表：覆盖基础照明、定制金属网装饰吊灯、球馆专业照明及柜体/防水暗藏灯带。',
    tabs: [
      {
        id: 'ceiling_lights',
        label: '天花主灯（C Li / D Li）',
        items: [
          { code: 'C Li 01', name: '嵌入式 LED 筒灯', en: 'Recessed Light · 3500K IP20 白色', spec: '走道、更衣室、接待及辅助空间基础点光源照明。' },
          { code: 'C Li 02 / 02a', name: '条形吊灯', en: 'Strip Suspended Light · 3500K IP20 白色', spec: '训练厅与公共区线性主光，配合金属网模数成阵列排布。' },
          { code: 'C Li 03', name: 'LED 透镜灯带', en: 'LED Strip · 3500K 白色', spec: '嵌入张拉膜软膜天花与光槽内部，提供均质柔和漫反射光。' },
          { code: 'C Li 04', name: '条形吸顶灯', en: 'Linear Ceiling Luminaire · 4000K 白光', spec: '高显色中性偏白光，用于多功能球馆与高强度运动场地防眩光照明。' },
          { code: 'C Li 05', name: '吸顶灯', en: 'Ceiling Light · 4000K 白色', spec: '设备间、后勤及辅助空间功能型吸顶照明。' },
          { code: 'C Li 06', name: '嵌入式筒灯', en: 'Recessed Downlight · 3500K IP20 白色', spec: '重点洗墙与局部区域重点照明。' },
          { code: 'D Li 01', name: '定制金属网外罩条形吊灯', en: 'Custom Linear Pendant With Metal Mesh · 16~20W 中性白光', spec: '能量吧台正上方三联定制主灯，与整体香槟色金属网材质形成呼应。' }
        ]
      },
      {
        id: 'hidden_wall',
        label: '暗藏灯带与壁灯（H Li / W Li）',
        items: [
          { code: 'H Li 01', name: 'LED 型材灯条（主槽）', en: 'Hidden Light · 10W/M 3500K 白色', spec: '天花反灯槽、墙面折线木饰面洗墙暗藏线性氛围光。' },
          { code: 'H Li 01a', name: 'LED 型材灯条（细部）', en: 'Hidden Light · 5W/M 3500K 白色', spec: '更衣柜柜内层板、镜子上下及台盆下方柔和轮廓光（L2/L2-D）。' },
          { code: 'H Li 02', name: '防水暗藏灯带', en: 'Waterproof Hidden Light · 3500K 白色', spec: '淋浴间、卫生间壁龛与潮湿区域专用防水等级暗藏灯槽。' },
          { code: 'W Li 01', name: '壁灯', en: 'Wall Light', spec: '重点墙面与休息区立面点缀氛围照明。' }
        ]
      }
    ],
    pins3D: [
      { tag: 'D Li 01', label: '定制金属网三联条形吊灯', pos: [-7.5, 3.1, -4.6] },
      { tag: 'C Li 04', label: '球馆 4000K 防眩光条形吸顶灯', pos: [10.0, 8.0, -16.5] },
      { tag: 'C Li 02', label: '3500K 条形吊灯阵列', pos: [-7.8, 3.6, 9.5] },
      { tag: 'C Li 03', label: 'LED 透镜软膜发光顶', pos: [-20.5, 3.5, 16.0] },
      { tag: 'H Li 02', label: '淋浴/更衣防水暗藏灯带', pos: [-8.5, 3.1, -13.5] }
    ]
  },

  layer_03_walls_fixed: {
    eyebrow: 'B1.4 MATERIAL WALL & PDF P11 · 墙体固定家具与健身器械分组',
    title: '03 墙体固定家具 & 健身器械功能清单',
    summary: '整合施工图《B1.4 墙面材质图》与概念汇报《P11 器械布局》：展示各墙面装饰构造、定制固定家具功能，并将全部健身器械按训练部位（有氧 / 胸肩背上肢 / 腿部下肢 / 综合自由力量）分组标注。',
    tabs: [
      {
        id: 'equip_groups',
        label: '健身器械功能分组（15类）',
        groups: [
          {
            title: '一、有氧心肺训练组（Cardio）',
            count: '3 类',
            items: [
              { code: '有氧', name: '跑步机（Treadmill）', en: '220V/16A 独立回路 · 3000W', spec: '面向下沉庭院大面落地玻璃布置，跑步同时欣赏绿植庭院景观。' },
              { code: '有氧', name: '椭圆机（Elliptical）', en: '低冲击全身有氧 · 1000W', spec: '与跑步机并排设置于临窗景观带，保护膝关节。' },
              { code: '有氧', name: '楼梯机（Stair Climber）', en: '高效燃脂爬楼有氧', spec: '紧邻椭圆机与玻璃幕墙，强化心肺与下肢耐力训练。' }
            ]
          },
          {
            title: '二、练胸 / 练肩 / 练背上肢组（Upper Body）',
            count: '5 类',
            items: [
              { code: '练胸/背', name: '蝴蝶式胸肌及背肌训练器', en: 'Pec Deck / Rear Delt Fly', spec: '双向调节，兼顾胸大肌夹胸与三角肌后束/上背训练。' },
              { code: '练胸/肩', name: '多角度推举训练器', en: 'Multi-Angle Chest/Shoulder Press', spec: '支持平推、上斜推举多角度切换，覆盖胸肌与肩前束。' },
              { code: '练肩', name: '坐式肩膊推举训练器', en: 'Seated Shoulder Press', spec: '固定轨迹强化三角肌力量与肩部稳定。' },
              { code: '练背', name: '坐式划艇拉力及高拉力背肌训练器', en: 'Seated Row & Lat Pulldown', spec: '复合式背部训练机，兼顾背阔肌下拉与中背部水平划船。' },
              { code: '练背/核心', name: '背部伸展练习器', en: 'Back Extension Bench', spec: '强化竖脊肌与下背核心力量，预防运动劳损。' }
            ]
          },
          {
            title: '三、练腿下肢力量组（Lower Body）',
            count: '2 类',
            items: [
              { code: '练腿', name: '腿部伸展 / 弯曲训练器', en: 'Leg Extension & Leg Curl', spec: '双功能腿部孤立训练机，分别锻炼股四头肌与腘绳肌。' },
              { code: '练腿', name: '内 / 外侧大腿肌训练器', en: 'Hip Adductor / Abductor', spec: '针对大腿内收肌群与臀中肌外展的塑形强化。' }
            ]
          },
          {
            title: '四、综合自由力量与核心组（Free Weights）',
            count: '5 类',
            items: [
              { code: '综合', name: '大飞鸟训练器（Cable Crossover）', en: '全身多平面龙门架拉力器', spec: '胸、背、手臂及核心功能性训练核心设备。' },
              { code: '综合', name: '史密斯推举架（Smith Machine）', en: '导轨安全深蹲/卧推架', spec: '适合自由力量区安全完成大重量深蹲、卧推与划船。' },
              { code: '自由力量', name: '双层哑铃架（Double-Tier Dumbbell Rack）', en: '全重量段哑铃配套镜面墙', spec: '靠墙镜面布置，配合自由训练凳进行上肢/全身塑形。' },
              { code: '自由力量', name: '多重可调节训练椅 & 可调节下斜练习椅', en: 'Multi-Adjustable & Decline Bench', spec: '配合哑铃、史密斯架与核心腹肌训练使用。' }
            ]
          }
        ]
      },
      {
        id: 'fixed_joinery',
        label: '固定家具与墙面材质（B1.4）',
        items: [
          { swatch: '#a94132', name: '能量吧台 · 红色折线防火板 + 渐变长虹玻璃背发光', en: 'Energy Bar Built-in Counter', spec: '集接待、饮品补给与自动售货机嵌入于一体的核心固定家具。' },
          { swatch: '#c5a47e', name: '木纹木饰面 / 木色折线板 / 洞洞板展示墙', en: 'Wood Veneer / Folded & Perforated Panel', spec: '涵盖全屋主墙面、乒乓球室器材洞洞板墙及男女更衣室定制木纹衣柜。' },
          { swatch: '#9ec8e2', name: '超白透明钢化玻璃（高 3m/4m）& 淋浴长虹玻璃', en: 'Super White Tempered & Fluted Glass', spec: '球室、走道与庭院间保持视觉通透，淋浴间以长虹玻璃兼顾隐私与透光。' },
          { swatch: '#4a6b8a', name: '蓝色木丝吸音板（+4.35m ~ +8.25m）', en: 'Wood Wool Acoustic Board - Blue', spec: '多功能球馆高墙吸音面层，有效控制室内球馆混响时间。' },
          { swatch: '#9e9c98', name: '浅灰色水磨石 / 拉槽水磨石 / 抗倍特板', en: 'Terrazzo & Compact Laminate', spec: '入口接待背墙、更衣洗漱区及卫生间抗倍特隔断。' },
          { swatch: '#8b8f96', name: '定制图案吸音软包 & 镜面墙', en: 'Acoustic Fabric Print & Gym Mirror', spec: '乒乓球室/儿童区防撞吸音软包，自由力量区整面落地健身镜。' }
        ]
      }
    ],
    pins3D: [
      { tag: '有氧组', label: '跑步机 / 椭圆机 / 楼梯机', pos: [-4.5, 2.2, 8.5] },
      { tag: '胸肩背组', label: '蝴蝶机 / 多角度推举 / 划艇高拉', pos: [-9.2, 2.2, 11.5] },
      { tag: '练腿组', label: '腿部伸展弯曲 / 内外侧大腿肌', pos: [-9.5, 2.2, 16.5] },
      { tag: '自由力量', label: '大飞鸟 / 史密斯架 / 双层哑铃架', pos: [-6.5, 2.2, 21.8] },
      { tag: '固定家具', label: '能量吧发光台 & 100寸电视墙', pos: [-7.5, 2.4, -4.5] },
      { tag: '固定家具', label: '男女更衣柜 / 淋浴长虹玻璃', pos: [-11.5, 2.2, -13.0] },
      { tag: '吸音墙面', label: '球馆蓝色木丝板 + 220寸LED屏', pos: [10.0, 4.8, -24.5] }
    ]
  },

  layer_04_floor_furniture: {
    eyebrow: 'B1.3 MATERIAL FLOOR · 地面铺装材质表',
    title: '04 地面材质划分 & 活动家具',
    summary: '严格对照施工图《B1.3 地面铺装图》材质表：按动线与运动强度细分水磨石石材、多色运动 PVC 地胶、重训专业缓冲地胶、防水湿区地砖与球馆专业运动木地板。',
    tabs: [
      {
        id: 'floor_schedule',
        label: '施工图地面材质表（B1.3）',
        items: [
          { swatch: '#92969c', name: '水磨石 - 灰色（嵌白色石材点阵）', en: 'Terrazzo - Grey & Stone - White', spec: '主入口大堂、能量吧、休息区及交通主走道，耐磨易洁且呈现精致肌理。' },
          { swatch: '#585c63', name: '石材 - 深灰色（防水区域）', en: 'Stone - Dark Grey · Waterproof Area', spec: '男女更衣室、亲子更衣室、淋浴间与卫生间防滑石材/湿区地砖（已补全连续地面轮廓）。' },
          { swatch: '#4a4e54', name: '运动地胶 - 深灰色（专业缓冲）', en: 'Sports PVC Flooring - Dark Grey', spec: '自由力量区、重训器械区与综合训练核心区，高弹减震保护地面与关节。' },
          { swatch: '#7e838a', name: '灰色地胶（PVC）', en: 'PVC Flooring - Grey', spec: '有氧器械区与固定力量区铺装，与水磨石通过金属收边条精致衔接。' },
          { swatch: '#587da3', name: '蓝色地胶 / 羽毛球专用地胶（可移动）', en: 'PVC Flooring - Blue & Portable Badminton PVC', spec: '开放训练区 / HYROX 区域（含白色聚氨酯划线）及球馆羽毛球模式专用可移动地胶。' },
          { swatch: '#c99c6e', name: '运动木地板（多功能球馆）', en: 'Sports Wood Flooring', spec: '多功能球馆篮球模式基层运动木地板，满足专业回弹与减震标准。' },
          { swatch: '#d98a6c', name: '运动地胶 - 粉色 / 橙色 / 绿色 / 黄色地胶', en: 'Sports PVC - Pink / Green / Yellow', spec: '室内网球室（红土/粉色）、儿童体适能（活力橙/黄）及乒乓球室色彩分区地胶。' },
          { swatch: '#b9a68a', name: '金属收边条', en: 'Metal Edging Strip', spec: '不同地面材质交接处平齐收口，控制铺装方向两边与墙对齐。' }
        ]
      },
      {
        id: 'loose_furniture',
        label: '活动家具与软装（B1 家具图）',
        items: [
          { swatch: '#d5c7b6', name: '主入口模块组合沙发与茶几', en: 'Loose Furniture · Lounge Sofa', spec: '低饱和布艺模块沙发，服务于训练前后社交休憩。' },
          { swatch: '#c8704a', name: '更衣室换鞋长凳 & 球馆观赛长凳', en: 'Custom-made Bench', spec: '定制圆角木作/软包长凳，方便换装与场边休息。' },
          { swatch: '#4f7a58', name: '室内庭院景观绿植池', en: 'Interior Planters', spec: '沿玻璃幕墙窗边布置，呼应下沉二进院实现自然渗透。' }
        ]
      }
    ],
    pins3D: [
      { tag: 'FL-01', label: '灰色水磨石嵌白石材 · 入口/吧台', pos: [-7.5, 0.3, -1.5] },
      { tag: 'FL-02', label: '深灰石材防水区 · 更衣/卫生间', pos: [-11.0, 0.3, -12.5] },
      { tag: 'FL-03', label: '专业缓冲地胶 · 自由力量区', pos: [-7.5, 0.3, 21.0] },
      { tag: 'FL-04', label: '灰色/蓝色 PVC 地胶 · 训练区', pos: [-8.0, 0.3, 11.0] },
      { tag: 'FL-05', label: '运动木地板 / 羽毛球地胶 · 球馆', pos: [10.0, 0.1, -16.5] },
      { tag: 'FL-06', label: '彩色运动地胶 · 网球/乒乓/儿童区', pos: [-20.5, 0.3, 8.0] }
    ]
  }
};
