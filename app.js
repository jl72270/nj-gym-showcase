import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { LAYER_DETAILS } from './layer_details.js';

// =========================================================================
// 1. 空间视角索引（与 SU 真实相机坐标 + 拍摄朝向 + 360° 全景图 / 4K 效果图一一对应）
//    坐标换算：Three_X = SU_X - 197.5, Three_Y = SU_Z, Three_Z = -(SU_Y - 162.5)
// =========================================================================
const SPACES = [
  {
    id: 'energy_bar',
    code: '01',
    name: '能量吧 & 入口大厅',
    en: 'ENERGY BAR & ENTRY HALL · 360° PANORAMA',
    sub: '★ 360° 沉浸全景 · 能量吧/休息沙发/庭院跑步机',
    desc: '已接入你的 8K Enscape 360° 全景渲染：正前方为红色折线板 ENERGY BAR 发光吧台，左侧为模块沙发休息区，右侧为落地玻璃庭院跑步机区，3D 俯冲落地后以同一视角慢速上色渐入。',
    // 已固化你手工校准保存的精准参数（静态部署与本地预览默认直接生效）
    pos: [-6.719, 1.673, -0.052],
    look: [-6.671, 1.358, -10.047],
    fov: 69.5,
    isPano360: true,
    panoSrc: './training_hall_360_8k.jpg',
    panoInitialYaw: -0.0109,
    render: './energy_bar.jpg',
    variants: [
      { label: '8K 360° 全景漫游', src: './training_hall_360_8k.jpg', is360: true },
      { label: '能量吧正面效果图', src: './energy_bar.jpg', is360: false },
      { label: '入口接待区效果图', src: './reception_bar.jpg', is360: false }
    ]
  },
  {
    id: 'lobby_lounge',
    code: '02',
    name: '主入口休息区',
    en: 'MAIN ENTRY LOUNGE',
    sub: '模块软包沙发 · 暖色金属格栅吊顶',
    desc: '对应入口西向视线（SU 场景 01）：低饱和暖木与模块沙发围合开放式休闲区，通过大面落地玻璃将下沉二进庭院绿意渗透入室。',
    pos: [-3.5, 1.45, 1.1],
    look: [-14.0, 1.6, 1.1],
    fov: 58,
    render: './lobby_lounge.jpg'
  },
  {
    id: 'training_main',
    code: '03',
    name: '综合有氧训练区',
    en: 'CARDIO & FUNCTIONAL TRAINING · 360° PANORAMA',
    sub: '★ 360° 沉浸全景 · 庭院落地窗/有氧跑道/金属网顶',
    desc: '已接入你的第 2 张 8K Enscape 360° 全景渲染：立于有氧跑道中央，正面直望下沉庭院景观绿意与大面落地玻璃，左侧串联休息沙发与能量吧，右侧衔接固定力量与自由力量区。',
    // 已固化你手工校准保存的精准参数（静态部署与本地预览默认直接生效）
    pos: [-7.903, 1.618, 8.791],
    look: [2.092, 1.304, 8.892],
    fov: 77.5,
    isPano360: true,
    panoSrc: './pano_2_360_8k.jpg',
    panoInitialYaw: 0,
    render: './training_main.jpg',
    variants: [
      { label: '8K 360° 全景漫游', src: './pano_2_360_8k.jpg', is360: true },
      { label: '综合训练全景效果图', src: './training_main.jpg', is360: false },
      { label: '固定力量区效果图', src: './training_fixed_strength.jpg', is360: false }
    ]
  },
  {
    id: 'free_weights',
    code: '04',
    name: '自由力量区',
    en: 'FREE WEIGHTS ZONE',
    sub: '深灰缓冲地胶 · 全景景观外窗',
    desc: '对应南侧自由力量东向视角（SU 场景 自由力量区）：沿南侧幕墙自然采光区布置专业缓冲运动地胶及自由力量器械。',
    pos: [-13.8, 1.7, 21.7],
    look: [-2.0, 1.9, 21.7],
    fov: 58,
    render: './free_weights.jpg'
  },
  {
    id: 'corridor',
    code: '05',
    name: '庭院景观走道',
    en: 'COURTYARD CORRIDOR',
    sub: '通透玻璃隔断 · 下沉庭院借景',
    desc: '对应西侧廊道北向视角（SU 场景 走道）：串联儿童体适能、乒乓球室与网球室，双侧通透玻璃隔断与庭院景观形成移步换景的室内外过渡。',
    pos: [-15.4, 1.5, 17.5],
    look: [-15.4, 1.5, 0.5],
    fov: 62,
    render: './corridor.jpg'
  },
  {
    id: 'kids_fitness',
    code: '06',
    name: '儿童体适能',
    en: 'KIDS FITNESS STUDIO',
    sub: '活力橙色地胶 · 阵列表面光源 · 软包墙面',
    desc: '对应西侧儿童区视角（SU 场景 儿童体适能 / 儿童体适能1）：采用温暖活力橙色地胶、几何定制软包与防眩光方格灯膜，通透玻璃门便于家长看护。',
    pos: [-20.5, 1.6, 16.5],
    look: [-20.5, 1.8, 24.5],
    fov: 60,
    render: './kids_fitness.jpg',
    variants: [
      { label: '儿童体适能内景', src: './kids_fitness.jpg' },
      { label: '玻璃门入口透视', src: './kids_fitness_entry.jpg' }
    ]
  },
  {
    id: 'pingpong',
    code: '07',
    name: '室内乒乓球室',
    en: 'TABLE TENNIS ROOM',
    sub: '定制几何软包 · 洞洞板 · 古铜金属框',
    desc: '对应乒乓球室北向视角（SU 场景 乒乓球室）：独立包间结合吸音软包、器材展示洞洞板与均匀柔和的矩阵格栅发光顶。',
    pos: [-20.5, 1.7, 9.0],
    look: [-20.5, 1.9, 1.5],
    fov: 58,
    render: './pingpong_room.jpg'
  },
  {
    id: 'tennis',
    code: '08',
    name: '室内网球室',
    en: 'INDOOR TENNIS STUDIO',
    sub: '红土色运动地胶 · 木格栅吊顶',
    desc: '对应网球室南向视角（SU 场景 网球室）：独立室内网球发球与训练室，红土色防滑面层呼应大面积温润木饰面吸音墙体。',
    pos: [-20.8, 2.0, -3.5],
    look: [-20.8, 2.0, 4.5],
    fov: 58,
    render: './tennis_room.jpg'
  },
  {
    id: 'hall',
    code: '09',
    name: '多功能球馆（羽毛球 / 篮球）',
    en: 'MULTI-PURPOSE SPORTS HALL',
    sub: '9m 挑高 · 蓝色金属网天花 · 220寸 LED 屏',
    desc: '对应东北挑高球馆视角（SU 场景 运动场外视角 / 场景号7）：净高 8.5m–9.0m，蓝色金属网与木制折线板天花搭配防眩光线性灯带，支持羽毛球与篮球模式切换。',
    pos: [10.2, 2.0, -10.5],
    look: [10.2, 3.2, -23.5],
    fov: 58,
    render: './hall_badminton.jpg',
    variants: [
      { label: '羽毛球模式 · 主视角', src: './hall_badminton.jpg' },
      { label: '篮球模式 · 木地板', src: './hall_basketball.jpg' },
      { label: '羽毛球模式 · 侧视角', src: './hall_badminton_2.jpg' },
      { label: '球馆外廊观赛视角', src: './hall_outside_view.jpg' }
    ]
  },
  {
    id: 'locker',
    code: '10',
    name: '更衣室 · 淋浴间 · 卫生间',
    en: 'LOCKER, SHOWER & RESTROOM',
    sub: '浅色木饰面 · 暗藏灯槽 · 干湿分离',
    desc: '对应北侧服务配套区视角（SU 场景 女更衣室 / 男更衣室 / 淋浴间）：酒店级康养更衣与洗浴动线，内嵌线性暖光与温润木饰面营造舒缓体验。',
    pos: [-11.5, 1.5, -10.8],
    look: [-5.5, 1.5, -15.5],
    fov: 68,
    render: './locker_room.jpg',
    variants: [
      { label: '女更衣室', src: './locker_room.jpg', square: true },
      { label: '男更衣室', src: './locker_male.jpg', square: true },
      { label: '淋浴间', src: './shower_room.jpg' },
      { label: '亲子更衣室', src: './family_locker.jpg' },
      { label: '女卫生间', src: './restroom_female.jpg', square: true },
      { label: '男卫生间', src: './restroom_male.jpg', square: true }
    ]
  }
];

// =========================================================================
// 2. 四层爆炸配置（大间距拉伸 + 3D 引导线与文字标注）
// =========================================================================
const EXPLODE_LAYERS = [
  {
    key: 'layer_01_ceiling',
    code: 'LAYER 01',
    title: '天花造型系统',
    elev: '标高 +3.4m ~ +9.0m',
    desc: '暖色/蓝色镂空金属网天花、木质折线吸音板与球馆挑高吊顶',
    color: '#d9c8b4',
    offsetY: 44.0,
    anchorLocal: [25.5, 6.2, -12.0]
  },
  {
    key: 'layer_02_lighting',
    code: 'LAYER 02',
    title: '灯具照明系统',
    elev: '标高 +3.0m ~ +8.3m',
    desc: '球馆防眩光线性灯带、阵列表面发光灯膜、暗藏洗墙灯槽与射灯',
    color: '#ffcf70',
    offsetY: 29.0,
    anchorLocal: [25.5, 4.6, -6.0]
  },
  {
    key: 'layer_03_walls_fixed',
    code: 'LAYER 03',
    title: '墙体 & 固定家具',
    elev: '标高 ±0.0m ~ +4.0m',
    desc: '全通透外立面玻璃幕墙、室内玻璃隔断、木饰面墙板与能量吧台',
    color: '#7fb8d8',
    offsetY: 14.5,
    anchorLocal: [25.5, 2.2, 4.0]
  },
  {
    key: 'layer_04_floor_furniture',
    code: 'LAYER 04',
    title: '地面材质 & 活动家具',
    elev: '标高 -0.6m ~ +1.8m',
    desc: '水磨石嵌白石材/专业运动地胶/篮球木地板分区，及健身器械与沙发',
    color: '#d96b43',
    offsetY: 0.0,
    anchorLocal: [22.0, -0.2, -10.0]
  }
];

// =========================================================================
// 3. 程序化生成真实“镂空金属网”透明贴图
// =========================================================================
function createMetalMeshAlphaTexture() {
  const size = 128;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, size, size);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 5;
  const step = 16;
  for (let i = -size; i <= size * 2; i += step) {
    ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i + size, size); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i - size, size); ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.anisotropy = 4;
  return tex;
}
const metalMeshAlphaMap = createMetalMeshAlphaTexture();

// =========================================================================
// 4. Three.js 主场景初始化（开启 logarithmicDepthBuffer 根治重合面闪动）
// =========================================================================
const canvas = document.getElementById('webgl-canvas');
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  logarithmicDepthBuffer: true, // 对建筑大场景 & 近距室内漫游极大提升深度精度，彻底消除 Z-fighting 闪动
  powerPreference: 'high-performance'
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
scene.background = new THREE.Color('#0a0f18');
scene.fog = new THREE.FogExp2('#0a0f18', 0.0014);

const DEFAULT_FOV = 40;
// 远景总览使用 near=0.6 极大提升深度缓冲精度、消除待机旋转闪动；进入室内近景时自动收窄为 0.12
const camera = new THREE.PerspectiveCamera(DEFAULT_FOV, window.innerWidth / window.innerHeight, 0.6, 1600);
camera.position.set(112, 68, 120);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.065;
controls.maxPolarAngle = Math.PI * 0.49;
controls.minDistance = 4;
controls.maxDistance = 480;
// 总览模式下，无操作时围绕设计范围中心缓慢自动旋转
controls.autoRotate = true;
controls.autoRotateSpeed = 0.55;

// 用户手动操作时暂停自动旋转，松手无操作 4.5 秒后平滑恢复
let autoOrbitEnabled = true;
let userInteracting = false;
let idleResumeTimer = null;
controls.addEventListener('start', () => {
  userInteracting = true;
  controls.autoRotate = false;
  if (idleResumeTimer) clearTimeout(idleResumeTimer);
});
controls.addEventListener('end', () => {
  userInteracting = false;
  if (currentMode === 'site' && autoOrbitEnabled) {
    if (idleResumeTimer) clearTimeout(idleResumeTimer);
    idleResumeTimer = setTimeout(() => {
      if (currentMode === 'site' && autoOrbitEnabled && !userInteracting) {
        controls.autoRotate = true;
      }
    }, 4500);
  }
});

// 增强室内真实感的多向暖白布光系统（还原 Enscape 柔和全局光影氛围）
const hemiLight = new THREE.HemisphereLight('#fff8ee', '#4a4642', 1.55);
scene.add(hemiLight);

const dirLight = new THREE.DirectionalLight('#fff2de', 1.45);
dirLight.position.set(80, 140, 68);
scene.add(dirLight);

const fillLight = new THREE.DirectionalLight('#c4d8f5', 0.72);
fillLight.position.set(-85, 65, -70);
scene.add(fillLight);

// 建筑场地基准网格
const grid = new THREE.GridHelper(420, 84, 0x26344d, 0x141d2c);
grid.position.y = -4.6;
scene.add(grid);

const siteGroup = new THREE.Group();
const gymGroup = new THREE.Group();
scene.add(siteGroup);
scene.add(gymGroup);

// 能量吧与大厅室内暖光补光点，让俯冲进室内时墙面木饰面与吧台更具真实明暗层次
const indoorWarm1 = new THREE.PointLight('#ffd7a8', 18, 28, 1.5);
indoorWarm1.position.set(-7.5, 3.0, -3.5);
gymGroup.add(indoorWarm1);
const indoorWarm2 = new THREE.PointLight('#ffe4c4', 16, 30, 1.5);
indoorWarm2.position.set(-7.5, 3.2, 10.0);
gymGroup.add(indoorWarm2);
const indoorHallLight = new THREE.PointLight('#e8f2ff', 28, 45, 1.4);
indoorHallLight.position.set(10.0, 7.5, -16.0);
gymGroup.add(indoorHallLight);

// 建筑红线高亮体块（紧贴 LV B1 室内设计范围，成为总览视觉焦点）
const scopeGroup = new THREE.Group();
siteGroup.add(scopeGroup);

function buildScopeHighlighter() {
  const matFill = new THREE.MeshBasicMaterial({
    color: 0xe36b3c,
    transparent: true,
    opacity: 0.20,
    depthWrite: false
  });
  const matEdge = new THREE.LineBasicMaterial({
    color: 0xff9461,
    transparent: true,
    opacity: 0.98
  });

  // L 型设计红线体块（微外扩 0.18m 防止与墙面共面闪动）
  const blocks = [
    { w: 23.9, h: 6.0, d: 50.4, x: -12.5, y: 2.35, z: 1.5 },
    { w: 28.9, h: 10.4, d: 21.9, x: 12.2, y: 4.55, z: -16.0 }
  ];

  blocks.forEach((b) => {
    const geo = new THREE.BoxGeometry(b.w, b.h, b.d);
    const mesh = new THREE.Mesh(geo, matFill);
    mesh.position.set(b.x, b.y, b.z);
    mesh.userData.isScopeTrigger = true;
    mesh.renderOrder = 4;
    scopeGroup.add(mesh);

    const edges = new THREE.EdgesGeometry(geo);
    const line = new THREE.LineSegments(edges, matEdge);
    line.position.copy(mesh.position);
    line.renderOrder = 5;
    scopeGroup.add(line);
  });

  // 竖直引出立杆
  const pts = [new THREE.Vector3(0, 10.6, -6), new THREE.Vector3(0, 26.5, -6)];
  const stem = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(pts),
    new THREE.LineBasicMaterial({ color: 0xffb38a })
  );
  scopeGroup.add(stem);
}
buildScopeHighlighter();

// 爆炸分析垂直虚线对齐轴
const explodeGuideGroup = new THREE.Group();
explodeGuideGroup.visible = false;
gymGroup.add(explodeGuideGroup);
function buildExplodeCornerAxes() {
  const corners = [[-24.2, -26.0], [26.2, -26.0], [26.2, 26.0], [-24.2, 26.0]];
  const mat = new THREE.LineDashedMaterial({
    color: 0x627799,
    dashSize: 1.2,
    gapSize: 0.9,
    transparent: true,
    opacity: 0.52
  });
  corners.forEach(([x, z]) => {
    const geo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(x, -0.8, z),
      new THREE.Vector3(x, 54, z)
    ]);
    const line = new THREE.Line(geo, mat);
    line.computeLineDistances();
    explodeGuideGroup.add(line);
  });
}
buildExplodeCornerAxes();

// =========================================================================
// 5. 载入两份 GLB 模型（完整简化建筑外壳 + 去重合面透明分层室内模型）
// =========================================================================
const loader = new GLTFLoader();
const loaderBar = document.getElementById('loader-bar');
const loaderText = document.getElementById('loader-text');
const loadingScreen = document.getElementById('loading-screen');

const layerGroups = {};
EXPLODE_LAYERS.forEach((L) => {
  const g = new THREE.Group();
  g.name = L.key;
  gymGroup.add(g);
  layerGroups[L.key] = g;
});

const layerState = {
  layer_01_ceiling: { visible: true },
  layer_02_lighting: { visible: true },
  layer_03_walls_fixed: { visible: true },
  layer_04_floor_furniture: { visible: true }
};

let archRoot = null;
let archPodiumMeshes = [];
let archTowerMeshes = [];
let towersVisible = true;
let lightGhostMode = true; // 默认非设计范围更加通透，强突出核心设计红线
let savedCalibration = { arch: { x: 9.2, y: -2.1, z: 4.4, rotDeg: 0, scale: 1 }, spaces: {} };

let explodeProgress = 0;
let explodeTarget = 0;
let soloLayer = null;
let currentMode = 'site';
let activeSpaceIndex = 0;
let hoveredSpaceIndex = -1;

// 相机飞行补间（同时支持位置、目标点与 FOV 渐变，确保 3D 落点与 360° 全景完全同一视角！）
let camAnim = null;
function animateCameraTo(toPos, toTarget, duration = 1150, onComplete = null, toFov = DEFAULT_FOV) {
  camAnim = {
    startTime: performance.now(),
    duration,
    fromPos: camera.position.clone(),
    toPos: new THREE.Vector3(...toPos),
    fromTarget: controls.target.clone(),
    toTarget: new THREE.Vector3(...toTarget),
    fromFov: camera.fov,
    toFov,
    onComplete
  };
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function loadModels() {
  loaderText.textContent = '正在载入完整简化建筑形态模型（门廊 · 二进院 · 塔楼）…';
  loaderBar.style.width = '20%';

  loader.load(
    './arch_context.glb',
    (gltf) => {
      const arch = gltf.scene;
      const meshList = [];
      arch.traverse((obj) => { if (obj.isMesh) meshList.push(obj); });

      meshList.forEach((obj) => {
        const nm = obj.parent?.name || obj.name;
        if (nm === 'arch_towers') {
          obj.material = new THREE.MeshStandardMaterial({
            color: new THREE.Color('#9cb4d6'),
            roughness: 0.88,
            metalness: 0.04,
            transparent: true,
            opacity: 0.15,
            depthWrite: false,
            polygonOffset: true,
            polygonOffsetFactor: 3,
            polygonOffsetUnits: 3,
            side: THREE.FrontSide
          });
          const edges = new THREE.EdgesGeometry(obj.geometry, 32);
          const line = new THREE.LineSegments(
            edges,
            new THREE.LineBasicMaterial({ color: 0x89a6ce, transparent: true, opacity: 0.24 })
          );
          obj.add(line);
          archTowerMeshes.push(obj);
        } else if (nm === 'arch_podium_glass') {
          obj.material = new THREE.MeshPhysicalMaterial({
            color: new THREE.Color('#8ec8f6'),
            roughness: 0.12,
            metalness: 0.1,
            transparent: true,
            opacity: 0.18,
            depthWrite: false,
            polygonOffset: true,
            polygonOffsetFactor: 2,
            polygonOffsetUnits: 2,
            side: THREE.DoubleSide
          });
          archPodiumMeshes.push(obj);
        } else {
          // 完整恢复的展示区门廊 + 二进院会所裙房（关闭半透时切为纯不透明实体 + 背面剔除与深度偏置，彻底杜绝闪动）
          obj.material = new THREE.MeshStandardMaterial({
            color: new THREE.Color('#b8c8df'),
            roughness: 0.85,
            metalness: 0.04,
            transparent: true,
            opacity: 0.24,
            depthWrite: false,
            polygonOffset: true,
            polygonOffsetFactor: 3,
            polygonOffsetUnits: 3,
            side: THREE.DoubleSide
          });
          const edges = new THREE.EdgesGeometry(obj.geometry, 28);
          const line = new THREE.LineSegments(
            edges,
            new THREE.LineBasicMaterial({ color: 0x9ab5da, transparent: true, opacity: 0.30 })
          );
          obj.add(line);
          archPodiumMeshes.push(obj);
        }
      });

      archRoot = arch;
      // 应用已保存的建筑对齐坐标（含 X/Y/Z 偏移、旋转角度与缩放比例）
      const ac = savedCalibration.arch || { x: 9.2, y: -2.1, z: 4.4, rotDeg: 0, scale: 1 };
      archRoot.position.set(ac.x || 0, ac.y || 0, ac.z || 0);
      archRoot.rotation.y = ((ac.rotDeg || 0) * Math.PI) / 180;
      archRoot.scale.setScalar(ac.scale || 1);
      siteGroup.add(archRoot);

      loaderBar.style.width = '50%';
      loaderText.textContent = '正在载入室内四层分层模型（去重面防闪动 + 玻璃/金属网材质）…';
      loadGymModel();
    },
    undefined,
    (err) => {
      console.warn('Arch load error:', err);
      loadGymModel();
    }
  );
}

function loadGymModel() {
  const layerFiles = [
    './gym_layer_01_ceiling.glb',
    './gym_layer_02_lighting.glb',
    './gym_layer_03_walls_fixed.glb',
    './gym_layer_04_floor_furniture.glb'
  ];
  let loadedCount = 0;
  Promise.all(layerFiles.map((url) => new Promise((resolve, reject) => {
    loader.load(url, (g) => {
      loadedCount++;
      loaderBar.style.width = `${50 + Math.round((loadedCount / layerFiles.length) * 48)}%`;
      resolve(g);
    }, undefined, reject);
  }))).then((gltfs) => {
    const children = gltfs.flatMap((g) => [...g.scene.children]);
      children.forEach((node) => {
        // 新版带真实贴图 GLB 的顶级节点名直接为 layer_01_ceiling / layer_02_lighting / layer_03_walls_fixed / layer_04_floor_furniture
        const layerKey = node.name.split('__')[0];
        const targetGroup = layerGroups[layerKey];
        if (!targetGroup) return;

        node.traverse((obj) => {
          if (!obj.isMesh || !obj.material) return;
          const mat = obj.material;
          const mname = (mat.name || '').toLowerCase();
          const isGlass = mname.includes('glass');
          const hasTex = Boolean(mat.map);
          const isAlphaMask = mat.alphaTest > 0 || mat.transparent;
          const isLight = layerKey === 'layer_02_lighting' && !hasTex && !isGlass;

          if (isGlass) {
            obj.material = new THREE.MeshPhysicalMaterial({
              color: new THREE.Color('#a8d8f8'),
              roughness: 0.08,
              metalness: 0.12,
              transparent: true,
              opacity: 0.25,
              depthWrite: false,
              polygonOffset: true,
              polygonOffsetFactor: -1,
              polygonOffsetUnits: -1,
              side: THREE.DoubleSide
            });
            obj.frustumCulled = false;
            obj.userData.baseOpacity = 0.25;
            obj.userData.isTransparentType = true;
            obj.renderOrder = 3;
          } else {
            // 关键修复：GLB 多个层级共用同一份材质实例，必须 clone() 独立材质！
            // 否则在爆炸分析点“独显”时，改变非独显层透明度会把独显层的共用材质也一并变透明！
            const clonedMat = mat.clone();
            obj.material = clonedMat;

            if (hasTex && clonedMat.map) {
              clonedMat.map.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
              clonedMat.map.colorSpace = THREE.SRGBColorSpace;
              clonedMat.map.needsUpdate = true;
            }
            clonedMat.side = THREE.DoubleSide;
            // 按层级错开微小的 polygonOffset，彻底根治总览缓慢旋转时室内模型各层间/构件间的闪动（Z-fighting）
            const layerBias = {
              layer_01_ceiling: -1.5,
              layer_02_lighting: -0.5,
              layer_03_walls_fixed: 0.5,
              layer_04_floor_furniture: 2.0
            }[layerKey] ?? 0;
            clonedMat.polygonOffset = true;
            clonedMat.polygonOffsetFactor = layerBias;
            clonedMat.polygonOffsetUnits = layerBias * 2;
            if (isLight) {
              clonedMat.emissive = new THREE.Color('#ffcf87');
              clonedMat.emissiveIntensity = 0.38;
            }
            const isBlendTransparent = isAlphaMask && !clonedMat.alphaTest;
            const baseOp = isBlendTransparent ? (clonedMat.opacity ?? 0.9) : 1.0;
            clonedMat.transparent = isBlendTransparent;
            clonedMat.opacity = baseOp;
            clonedMat.depthWrite = !isBlendTransparent;
            clonedMat.depthTest = true;
            clonedMat.needsUpdate = true;
            obj.frustumCulled = false;
            obj.userData.baseOpacity = baseOp;
            obj.userData.isTransparentType = isBlendTransparent;
            if (clonedMat.alphaTest > 0) {
              obj.renderOrder = 2;
            }
          }
        });

        targetGroup.add(node);
      });

      // 补全西北角更衣室、卫生间、淋浴间与亲子更衣室按室内墙体轮廓铺设的完整连续地面（对照 B1.3 地面铺装图深灰防滑石材/防水区域）
      addMissingWetAreaFloors();

      loaderBar.style.width = '100%';
      loaderText.textContent = '模型与 360° 全景就绪，进入交互舞台';
      setTimeout(() => {
        loadingScreen.classList.add('done');
        const qs = new URLSearchParams(window.location.search);
        const urlMode = qs.get('mode');
        if (urlMode === 'match3d') {
          // 仅用于内部视角校准：支持 ?mode=match3d&idx=0 或 idx=2
          const idx = Math.max(0, Math.min(SPACES.length - 1, Number(qs.get('idx') || 0)));
          currentMode = 'interior';
          controls.autoRotate = false;
          siteGroup.visible = false;
          Object.values(panels).forEach((el) => el.classList.add('hidden'));
          setAllLayersVisible();
          const sp = SPACES[idx];
          camera.position.set(...sp.pos);
          camera.fov = sp.fov || 64;
          camera.updateProjectionMatrix();
          controls.target.set(...sp.look);
          controls.update();
          return;
        }
        if (qs.get('idx') !== null) {
          activeSpaceIndex = Math.max(0, Math.min(SPACES.length - 1, Number(qs.get('idx'))));
        }
        setMode(['site', 'explode', 'plan', 'interior'].includes(urlMode) ? urlMode : 'site', true);
        if (qs.get('solo')) {
          focusExplodeLayer(qs.get('solo'));
        }
      }, 300);
    },
  }).catch((err) => {
    console.error('Gym GLB error:', err);
    loaderText.textContent = '模型加载失败，请刷新重试';
  });
}

// 按西北角更衣室、男女卫生间、淋浴间、亲子更衣室及西侧球室走廊的精确室内墙体轮廓补全连续防滑石材地面（挂载到第 4 层同步参与爆炸）
function addMissingWetAreaFloors() {
  const grp = layerGroups.layer_04_floor_furniture;
  if (!grp) return;

  // 构造深灰防水水磨石/石材程序化贴图，与现有 B1.3 地面质感自然融为一体
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#5f646b';
  ctx.fillRect(0, 0, 256, 256);
  // 细微石材颗粒与 600×600 防滑地砖分缝
  for (let i = 0; i < 480; i++) {
    const x = (i * 73) % 256;
    const y = (i * 137) % 256;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(215,220,226,0.16)' : 'rgba(42,46,52,0.18)';
    ctx.fillRect(x, y, 2, 2);
  }
  ctx.strokeStyle = 'rgba(35,38,44,0.32)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(0.75, 0.75, 126.5, 126.5);
  ctx.strokeRect(128.75, 0.75, 126.5, 126.5);
  ctx.strokeRect(0.75, 128.75, 126.5, 126.5);
  ctx.strokeRect(128.75, 128.75, 126.5, 126.5);

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.repeat.set(16, 16);

  const baseMat = new THREE.MeshStandardMaterial({
    map: tex,
    color: new THREE.Color('#cfd3d8'),
    roughness: 0.76,
    metalness: 0.04,
    polygonOffset: true,
    polygonOffsetFactor: 3.5,
    polygonOffsetUnits: 6.0,
    side: THREE.DoubleSide
  });

  // 严格按西北角墙体轮廓提取的 4 块连续封底多边形（位于 y = -0.025m，紧贴原地面之下，完美补齐所有空洞且绝不遮挡原地面贴图）
  const patches = [
    // 1. 女更衣室 + 亲子更衣室 + 中心走道（X: -14.1 .. -7.4, Z: -15.6 .. -5.2，补齐中下部小方形缺口）
    { x0: -14.1, x1: -7.4, z0: -15.6, z1: -5.2 },
    // 2. 男更衣室 + 淋浴间 + 男卫生间（X: -7.6 .. -2.9, Z: -20.1 .. -7.2）
    { x0: -7.6, x1: -2.9, z0: -20.1, z1: -7.2 },
    // 3. 北侧男更衣室凸角（X: -8.3 .. -3.1, Z: -20.1 .. -15.4）
    { x0: -8.3, x1: -3.1, z0: -20.1, z1: -15.4 },
    // 4. 西北侧女卫生间 + 淋浴区（X: -24.0 .. -16.8, Z: -15.6 .. -7.0）
    { x0: -24.0, x1: -16.8, z0: -15.6, z1: -7.0 },
    // 5. 西北走廊与连接处（X: -17.0 .. -13.8, Z: -13.9 .. -6.4）
    { x0: -17.0, x1: -13.8, z0: -13.9, z1: -6.4 }
  ];

  patches.forEach((p, idx) => {
    const w = p.x1 - p.x0;
    const d = p.z1 - p.z0;
    const geo = new THREE.PlaneGeometry(w, d);
    geo.rotateX(-Math.PI / 2);
    const mat = baseMat.clone();
    mat.map = tex.clone();
    mat.map.repeat.set(Math.max(2, w / 1.2), Math.max(2, d / 1.2));
    mat.map.needsUpdate = true;
    const mesh = new THREE.Mesh(geo, mat);
    mesh.name = `wet_floor_patch_${idx}`;
    mesh.position.set((p.x0 + p.x1) / 2, -0.025, (p.z0 + p.z1) / 2);
    mesh.frustumCulled = false;
    mesh.userData.baseOpacity = 1.0;
    mesh.userData.isTransparentType = false;
    grp.add(mesh);
  });
}

// =========================================================================
// 6. 平面热点 + 爆炸指引线与标注 + 360 徽章
// =========================================================================
const overlaySvg = document.getElementById('overlay-svg');
const hotspotLayer = document.getElementById('hotspot-layer');
const explodeCalloutLayer = document.getElementById('explode-callout-layer');
const spaceListEl = document.getElementById('space-list');

const siteBadge = document.createElement('div');
siteBadge.className = 'hotspot';
siteBadge.innerHTML = `<div class="hotspot-dot"></div><div class="hotspot-label">LV B1 室内设计红线范围 · 点击进入四层爆炸分析</div>`;
siteBadge.addEventListener('click', () => setMode('explode'));
hotspotLayer.appendChild(siteBadge);

const calloutDomMap = [];
EXPLODE_LAYERS.forEach((L) => {
  const card = document.createElement('div');
  card.className = 'explode-callout';
  card.style.borderLeftColor = L.color;
  card.innerHTML = `
    <div class="ec-head">
      <span class="ec-code" style="color:${L.color}">${L.code}</span>
      <span class="ec-elev">${L.elev}</span>
    </div>
    <div class="ec-title">${L.title}</div>
    <div class="ec-desc">${L.desc}</div>
  `;
  card.addEventListener('click', () => {
    focusExplodeLayer(soloLayer === L.key ? null : L.key);
  });
  explodeCalloutLayer.appendChild(card);
  calloutDomMap.push({ layer: L, el: card });
});

const hotspotDomMap = [];
const spaceListDomMap = [];

SPACES.forEach((sp, idx) => {
  const badgeHtml = sp.isPano360 ? `<span class="space-badge-360">360°</span>` : '';
  const item = document.createElement('div');
  item.className = 'space-item';
  item.innerHTML = `
    <img class="space-thumb" src="${sp.render}" alt="${sp.name}" loading="lazy" />
    <div class="space-item-meta">
      <div class="space-item-name">${sp.code} ${sp.name}${badgeHtml}</div>
      <div class="space-item-sub">${sp.sub}</div>
    </div>
  `;
  item.addEventListener('mouseenter', () => setHoveredSpace(idx));
  item.addEventListener('mouseleave', () => setHoveredSpace(-1));
  item.addEventListener('click', () => diveIntoSpace(idx));
  spaceListEl.appendChild(item);
  spaceListDomMap.push(item);

  const hs = document.createElement('div');
  hs.className = 'hotspot';
  hs.innerHTML = `
    <div class="hotspot-dot"></div>
    <div class="hotspot-label">${sp.code} ${sp.name}${badgeHtml}</div>
  `;
  hs.addEventListener('mouseenter', () => setHoveredSpace(idx));
  hs.addEventListener('mouseleave', () => setHoveredSpace(-1));
  hs.addEventListener('click', () => diveIntoSpace(idx));
  hotspotLayer.appendChild(hs);
  hotspotDomMap.push({
    el: hs,
    posVec: new THREE.Vector3(sp.pos[0], 2.2, sp.pos[2]),
    lookVec: new THREE.Vector3(sp.look[0], 2.2, sp.look[2])
  });
});

function setHoveredSpace(idx) {
  hoveredSpaceIndex = idx;
  spaceListDomMap.forEach((el, i) => el.classList.toggle('hovered', i === idx));
  hotspotDomMap.forEach((h, i) => h.el.classList.toggle('hovered', i === idx));
}

function projectToScreen(vec3) {
  const p = vec3.clone().project(camera);
  return {
    x: (p.x * 0.5 + 0.5) * window.innerWidth,
    y: (-p.y * 0.5 + 0.5) * window.innerHeight,
    visible: p.z < 1
  };
}

function updateOverlays() {
  const svgParts = [];

  if (currentMode === 'site') {
    const p = projectToScreen(new THREE.Vector3(0, 26.5, -6));
    siteBadge.style.display = p.visible ? 'flex' : 'none';
    if (p.visible) {
      siteBadge.style.left = `${p.x}px`;
      siteBadge.style.top = `${p.y}px`;
    }
  } else {
    siteBadge.style.display = 'none';
  }

  // 当处于“四层总览”时显示右侧 4 张总览引导卡；当点击了某一层展开深度子内容抽屉时，隐藏总览卡并在 3D 模型上直接投射该层的细分材质/灯具/器械标签！
  const showCallouts = (currentMode === 'explode' && explodeProgress > 0.12 && !soloLayer);
  if (showCallouts) {
    const cardRightX = window.innerWidth - 278;
    const topStart = 128;
    const totalH = Math.max(380, window.innerHeight - 230);
    const stepY = totalH / (EXPLODE_LAYERS.length - 1);

    calloutDomMap.forEach(({ layer, el }, i) => {
      const st = layerState[layer.key];
      const isSolo = soloLayer === layer.key;
      const isMuted = !st.visible || (soloLayer && !isSolo);
      el.style.display = 'block';
      el.classList.toggle('soloed', isSolo);
      el.classList.toggle('muted', isMuted);

      const cardY = topStart + i * stepY;
      el.style.left = `${cardRightX}px`;
      el.style.top = `${cardY}px`;

      const anchorWorld = new THREE.Vector3(
        layer.anchorLocal[0],
        layer.anchorLocal[1] + layer.offsetY * explodeProgress,
        layer.anchorLocal[2]
      );
      const sp = projectToScreen(anchorWorld);
      if (sp.visible) {
        const elbowX = Math.min(cardRightX - 28, Math.max(sp.x + 28, cardRightX - 95));
        const op = isMuted ? 0.18 : 0.9;
        svgParts.push(
          `<circle cx="${sp.x.toFixed(1)}" cy="${sp.y.toFixed(1)}" r="4.5" fill="${layer.color}" fill-opacity="${op}" stroke="#ffffff" stroke-width="1.5" stroke-opacity="${op}" />`,
          `<circle cx="${sp.x.toFixed(1)}" cy="${sp.y.toFixed(1)}" r="9" fill="none" stroke="${layer.color}" stroke-width="1" stroke-opacity="${(op * 0.5).toFixed(2)}" />`,
          `<polyline points="${sp.x.toFixed(1)},${sp.y.toFixed(1)} ${elbowX.toFixed(1)},${cardY.toFixed(1)} ${cardRightX.toFixed(1)},${cardY.toFixed(1)}" fill="none" stroke="${layer.color}" stroke-width="1.6" stroke-opacity="${op}" stroke-dasharray="${isMuted ? '4 4' : 'none'}" />`
        );
      }
    });
  } else {
    calloutDomMap.forEach(({ el }) => { el.style.display = 'none'; });
  }

  const showPlanPins = (currentMode === 'plan');
  hotspotDomMap.forEach(({ el, posVec, lookVec }, idx) => {
    if (!showPlanPins) {
      el.style.display = 'none';
      return;
    }
    const p1 = projectToScreen(posVec);
    const p2 = projectToScreen(lookVec);
    if (p1.visible) {
      el.style.display = 'flex';
      el.style.left = `${p1.x}px`;
      el.style.top = `${p1.y}px`;

      const dx = p2.x - p1.x;
      const dy = p2.y - p1.y;
      const len = Math.hypot(dx, dy);
      if (len > 2) {
        const angle = Math.atan2(dy, dx);
        const coneLen = hoveredSpaceIndex === idx ? 58 : 34;
        const spread = 0.42;
        const ax = p1.x + Math.cos(angle - spread) * coneLen;
        const ay = p1.y + Math.sin(angle - spread) * coneLen;
        const bx = p1.x + Math.cos(angle + spread) * coneLen;
        const by = p1.y + Math.sin(angle + spread) * coneLen;
        const tx = p1.x + Math.cos(angle) * (coneLen * 0.92);
        const ty = p1.y + Math.sin(angle) * (coneLen * 0.92);
        const fillOp = hoveredSpaceIndex === idx ? 0.36 : 0.16;
        const strokeOp = hoveredSpaceIndex === idx ? 0.95 : 0.55;
        svgParts.push(
          `<path d="M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} L ${ax.toFixed(1)} ${ay.toFixed(1)} A ${coneLen} ${coneLen} 0 0 1 ${bx.toFixed(1)} ${by.toFixed(1)} Z" fill="#ff8d5c" fill-opacity="${fillOp}" stroke="#ff8d5c" stroke-width="1" stroke-opacity="${strokeOp}" />`,
          `<line x1="${p1.x.toFixed(1)}" y1="${p1.y.toFixed(1)}" x2="${tx.toFixed(1)}" y2="${ty.toFixed(1)}" stroke="#ffd0b5" stroke-width="1.6" stroke-opacity="${strokeOp}" />`
        );
      }
    } else {
      el.style.display = 'none';
    }
  });

  // 同步刷新独显模式下的 3D 细分材质 / 灯具 / 器械分组标签
  updateEquipPins3D(svgParts);

  overlaySvg.innerHTML = svgParts.join('');
}

// =========================================================================
// 7. 独立 360° 全景球渲染引擎（叠加在主 3D 舞台之上，实现慢速“给模型上色”渐变进入）
// =========================================================================
const pano360Wrap = document.getElementById('pano-360-wrap');
const renderFrameWrap = document.getElementById('render-frame-wrap');
const ivImage = document.getElementById('iv-image');

const panoRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
panoRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
panoRenderer.setSize(window.innerWidth, window.innerHeight);
panoRenderer.outputColorSpace = THREE.SRGBColorSpace;
pano360Wrap.appendChild(panoRenderer.domElement);

const panoScene = new THREE.Scene();
const panoCamera = new THREE.PerspectiveCamera(64, window.innerWidth / window.innerHeight, 0.1, 100);
panoCamera.position.set(0, 0, 0.01);

let panoSphereMesh = null;
const texLoader = new THREE.TextureLoader();
const panoTexCache = {};

// 预加载 8K 满分辨率 360 全景图（保留原生 8192×4096 细节并开启各向异性锐化过滤）
const maxPanoAniso = Math.min(16, panoRenderer.capabilities.getMaxAnisotropy());
['./training_hall_360_8k.jpg', './pano_2_360_8k.jpg'].forEach((src) => {
  texLoader.load(src, (tex) => {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.anisotropy = maxPanoAniso;
    tex.generateMipmaps = true;
    tex.needsUpdate = true;
    panoTexCache[src] = tex;
  });
});

let viewingIs360 = false;
let panoYaw = 0;
let panoPitch = 0;
let targetYaw = 0;
let targetPitch = 0;
let panoFov = 64;
let targetFov = 64;

// 普通高清效果图缩放与拖拽参数
let ivScale = 1.0;
let ivTargetScale = 1.0;
let ivPanX = 0;
let ivPanY = 0;
let ivTargetPanX = 0;
let ivTargetPanY = 0;

let isDraggingStage = false;
let dragPrev = { x: 0, y: 0 };

function mountPano360(src, initYaw = 0, initFov = 64) {
  viewingIs360 = true;
  pano360Wrap.classList.remove('hidden');
  renderFrameWrap.classList.add('hidden');
  document.getElementById('iv-mode-badge').textContent = '360° 全景沉浸模式 · 按住任意方向拖拽环视 · 滚轮缩放焦距';

  const applyTex = (tex) => {
    if (panoSphereMesh) {
      panoScene.remove(panoSphereMesh);
      panoSphereMesh.geometry.dispose();
      panoSphereMesh.material.dispose();
    }
    const geo = new THREE.SphereGeometry(20, 72, 48);
    geo.scale(-1, 1, 1);
    const mat = new THREE.MeshBasicMaterial({ map: tex });
    panoSphereMesh = new THREE.Mesh(geo, mat);
    // geo.scale(-1, 1, 1) 后 u=0.5 在 +X，旋转 -PI/2（经像素校验）使全景图正中心 ENERGY BAR 精准对准相机 -Z 方向！
    panoSphereMesh.rotation.y = -Math.PI / 2;
    panoScene.add(panoSphereMesh);

    panoYaw = initYaw;
    targetYaw = initYaw;
    panoPitch = 0;
    targetPitch = 0;
    panoFov = initFov;
    targetFov = initFov;
    // 立刻渲染第一帧，确保渐变开始瞬间就是精准对齐的画面
    panoCamera.fov = panoFov;
    panoCamera.updateProjectionMatrix();
    panoCamera.lookAt(Math.sin(panoYaw), 0, -Math.cos(panoYaw));
    panoRenderer.render(panoScene, panoCamera);
  };

  if (panoTexCache[src]) {
    applyTex(panoTexCache[src]);
  } else {
    texLoader.load(src, (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.anisotropy = maxPanoAniso;
      tex.generateMipmaps = true;
      tex.needsUpdate = true;
      panoTexCache[src] = tex;
      applyTex(tex);
    });
  }
}

function mountRenderImage(src, isSquare = false) {
  viewingIs360 = false;
  pano360Wrap.classList.add('hidden');
  renderFrameWrap.classList.remove('hidden');
  document.getElementById('iv-mode-badge').textContent = '4K 高清效果图沉浸预览 · 滚轮放大看细节 · 按住拖拽平移';

  ivImage.classList.toggle('square-fit', Boolean(isSquare));
  ivImage.src = src;
  // 保持 1.0 稳定比例与 3D 落点对齐，不跳变
  ivScale = 1.0;
  ivTargetScale = 1.0;
  ivPanX = 0; ivPanY = 0;
  ivTargetPanX = 0; ivTargetPanY = 0;
}

// =========================================================================
// 8. 四阶段模式状态机 + 顶视俯冲“慢速给模型上色”渐变切换
// =========================================================================
const panels = {
  site: document.getElementById('panel-site'),
  explode: document.getElementById('panel-explode'),
  plan: document.getElementById('panel-plan')
};
const interiorViewer = document.getElementById('interior-viewer');
const bottomHint = document.getElementById('bottom-hint');
const modeButtons = document.querySelectorAll('.mode-btn');

function updateLayerVisuals() {
  EXPLODE_LAYERS.forEach((L) => {
    const grp = layerGroups[L.key];
    if (!grp) return;
    const st = layerState[L.key];
    const isMuted = Boolean(soloLayer && soloLayer !== L.key);
    grp.visible = st.visible;

    grp.traverse((obj) => {
      if (!obj.isMesh || !obj.material) return;
      const baseOp = obj.userData.baseOpacity ?? 1.0;
      const targetOp = isMuted ? baseOp * 0.1 : baseOp;
      const needBlend = obj.userData.isTransparentType || isMuted;
      if (obj.material.transparent !== needBlend) {
        obj.material.transparent = needBlend;
        obj.material.needsUpdate = true;
      }
      obj.material.opacity = targetOp;
      obj.material.depthWrite = !needBlend;
    });
  });

  document.querySelectorAll('.layer-card').forEach((card) => {
    const key = card.dataset.layer;
    const st = layerState[key];
    const isSolo = soloLayer === key;
    card.classList.toggle('soloed', isSolo);
    card.classList.toggle('muted', !st.visible || (soloLayer && !isSolo));
    card.querySelector('.solo-btn').classList.toggle('active', isSolo);
    const eyeBtn = card.querySelector('.eye-btn');
    eyeBtn.classList.toggle('on', st.visible);
    eyeBtn.textContent = st.visible ? '显' : '隐';
  });
}

function setAllLayersVisible(visMap) {
  soloLayer = null;
  Object.keys(layerState).forEach((k) => {
    layerState[k].visible = visMap ? Boolean(visMap[k]) : true;
  });
  updateLayerVisuals();
}

let diveTimers = [];
function clearDiveTimers() {
  diveTimers.forEach((id) => clearTimeout(id));
  diveTimers = [];
}

function setMode(mode, instant = false) {
  clearDiveTimers();
  if (typeof calibActive !== 'undefined' && calibActive) exitCalibrationMode();
  currentMode = mode;
  modeButtons.forEach((b) => b.classList.toggle('active', b.dataset.mode === mode));
  Object.entries(panels).forEach(([k, el]) => el.classList.toggle('hidden', k !== mode));

  if (mode !== 'interior') {
    interiorViewer.classList.add('hidden');
    bottomHint.classList.remove('hidden');
  }
  if (mode !== 'explode' && typeof closeLayerDetailDrawer === 'function') {
    closeLayerDetailDrawer();
  }
  // 任何非爆炸模式切换，立即取消飞行前的残留层高偏移，确保墙体与地面严密归位
  if (mode !== 'explode') {
    explodeTarget = 0;
    explodeProgress = 0;
    EXPLODE_LAYERS.forEach((L) => {
      const g = layerGroups[L.key];
      if (g) g.position.y = 0;
    });
  }

  // 仅在“总览区位”模式开启无操作自动缓慢环绕
  controls.autoRotate = (mode === 'site' && autoOrbitEnabled && !userInteracting);

  const dur = instant ? 0 : 1200;

  if (mode === 'site') {
    siteGroup.visible = true;
    explodeGuideGroup.visible = false;
    explodeTarget = 0;
    syncSliderUI(0);
    setAllLayersVisible();
    // 远景总览增大 near=1.2 提升深度精度，彻底消除建筑与室内模型缓慢旋转时的闪烁
    camera.near = 1.2;
    camera.updateProjectionMatrix();
    if (instant) {
      camAnim = null;
      camera.position.set(112, 66, 118);
      camera.fov = DEFAULT_FOV;
      camera.updateProjectionMatrix();
      controls.target.set(-2, 4, -4);
      controls.update();
    } else {
      animateCameraTo([112, 66, 118], [-2, 4, -4], dur, null, DEFAULT_FOV);
    }
    bottomHint.textContent = '无操作时围绕设计范围缓慢环绕 · 拖拽可自由查看建筑形式 · 点击橙红设计范围进入分析';
  } else if (mode === 'explode') {
    siteGroup.visible = false;
    explodeGuideGroup.visible = true;
    camera.near = 0.6;
    camera.updateProjectionMatrix();
    explodeTarget = 1;
    if (instant) {
      camAnim = null;
      explodeProgress = 1;
      EXPLODE_LAYERS.forEach((L) => {
        const g = layerGroups[L.key];
        if (g) g.position.y = L.offsetY;
      });
      camera.position.set(82, 56, 102);
      camera.fov = DEFAULT_FOV;
      camera.updateProjectionMatrix();
      controls.target.set(6, 23, -2);
      controls.update();
    } else {
      animateCameraTo([82, 56, 102], [6, 23, -2], dur, null, DEFAULT_FOV);
    }
    syncSliderUI(100);
    setAllLayersVisible();
    bottomHint.textContent = '拖动滑块调节拉伸间距 · 点击右侧标注卡或左侧“独显”单独查看金属网天花/灯具/玻璃隔断';
  } else if (mode === 'plan') {
    siteGroup.visible = false;
    explodeGuideGroup.visible = false;
    camera.near = 0.6;
    camera.updateProjectionMatrix();
    explodeTarget = 0;
    syncSliderUI(0);
    setAllLayersVisible({
      layer_01_ceiling: false,
      layer_02_lighting: false,
      layer_03_walls_fixed: true,
      layer_04_floor_furniture: true
    });
    if (instant) {
      camAnim = null;
      camera.position.set(-11, 86, 4.2);
      camera.fov = DEFAULT_FOV;
      camera.updateProjectionMatrix();
      controls.target.set(-11, 0, 0);
      controls.update();
    } else {
      animateCameraTo([-11, 86, 4.2], [-11, 0, 0], dur, null, DEFAULT_FOV);
    }
    bottomHint.textContent = '点位 01 & 03 已接入 360° 全景 · 点击任意视角点位体验“俯冲落位 → 同视角慢速上色渐入”';
  } else if (mode === 'interior') {
    if (instant) {
      const sp = SPACES[activeSpaceIndex];
      camera.position.set(...sp.pos);
      camera.fov = sp.fov || 62;
      camera.updateProjectionMatrix();
      controls.target.set(...sp.look);
      openInteriorViewer(sp);
    } else {
      diveIntoSpace(activeSpaceIndex);
    }
  }
}

// 顶视点击 → 先平滑俯冲并严格对齐该视角的相机坐标/朝向/FOV → 落稳后再以 1.75s 慢速透明叠化“给模型上色”
function diveIntoSpace(index) {
  clearDiveTimers();
  activeSpaceIndex = index;
  const sp = SPACES[index];
  currentMode = 'interior';
  controls.autoRotate = false;
  modeButtons.forEach((b) => b.classList.toggle('active', b.dataset.mode === 'interior'));
  Object.values(panels).forEach((el) => el.classList.add('hidden'));
  bottomHint.classList.add('hidden');
  siteGroup.visible = false;
  explodeGuideGroup.visible = false;
  explodeTarget = 0;

  // 先确保旧覆盖层隐藏，让用户完整看到 3D 镜头下潜进室内
  interiorViewer.classList.add('hidden');
  camera.near = 0.12;
  camera.updateProjectionMatrix();
  // 立即将所有四层复位到高度 y=0 并完全显示实体墙体，避免从爆炸/顶视切入室内时墙体尚未落位或缺失
  explodeProgress = 0;
  EXPLODE_LAYERS.forEach((L) => {
    const g = layerGroups[L.key];
    if (g) g.position.y = 0;
  });
  setAllLayersVisible();

  const targetFovVal = sp.fov || 62;
  // 第 1 步（0 ~ 1350ms）：3D 相机沿平滑弧线从顶视俯冲至与渲染图/360完全一致的眼高点位、视线朝向和广角 FOV
  animateCameraTo(sp.pos, sp.look, 1350, () => {
    if (currentMode !== 'interior') return;
    // 第 2 步（1350ms 落稳后）：模型画面已静止在完全相同的视角，此时再启动 1.75 秒慢速透明渐变叠化，宛如给 3D 白模缓缓上色渲染！
    const tId = setTimeout(() => {
      if (currentMode === 'interior') openInteriorViewer(sp);
    }, 120);
    diveTimers.push(tId);
  }, targetFovVal);
}

function openInteriorViewer(sp) {
  document.getElementById('iv-tag').textContent = `LV B1 · ${sp.code} · ${sp.en}`;
  document.getElementById('iv-title').textContent = sp.name;
  document.getElementById('iv-desc').textContent = sp.desc;

  const subSwitch = document.getElementById('iv-sub-switch');
  subSwitch.innerHTML = '';
  if (sp.variants && sp.variants.length > 1) {
    subSwitch.classList.remove('hidden');
    sp.variants.forEach((v, i) => {
      const btn = document.createElement('button');
      btn.textContent = v.label;
      if (i === 0) btn.classList.add('active');
      btn.addEventListener('click', () => {
        subSwitch.querySelectorAll('button').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        if (v.is360) {
          mountPano360(v.src, sp.panoInitialYaw || 0, sp.fov || 64);
        } else {
          mountRenderImage(v.src, v.square);
        }
      });
      subSwitch.appendChild(btn);
    });
    const first = sp.variants[0];
    if (first.is360) {
      mountPano360(first.src, sp.panoInitialYaw || 0, sp.fov || 64);
    } else {
      mountRenderImage(first.src, first.square);
    }
  } else if (sp.isPano360 && sp.panoSrc) {
    subSwitch.classList.add('hidden');
    mountPano360(sp.panoSrc, sp.panoInitialYaw || 0, sp.fov || 64);
  } else {
    subSwitch.classList.add('hidden');
    mountRenderImage(sp.render, false);
  }

  // 通过移除 hidden 触发 CSS 1.75s 慢速透明淡入（透明底叠加在静止的同视角 3D 舞台上 = “给模型上色”）
  requestAnimationFrame(() => {
    interiorViewer.classList.remove('hidden');
  });
}

// =========================================================================
// 9. 360° 全景环视 & 效果图拖拽缩放交互
// =========================================================================
const panoStage = document.getElementById('pano-stage');
panoStage.addEventListener('pointerdown', (e) => {
  isDraggingStage = true;
  dragPrev = { x: e.clientX, y: e.clientY };
});
window.addEventListener('pointermove', (e) => {
  if (!isDraggingStage || currentMode !== 'interior') return;
  const dx = e.clientX - dragPrev.x;
  const dy = e.clientY - dragPrev.y;
  dragPrev = { x: e.clientX, y: e.clientY };
  if (viewingIs360) {
    // 360° 无限制水平环视 + 俯仰限制
    targetYaw -= dx * 0.0034;
    targetPitch = Math.max(-1.15, Math.min(1.15, targetPitch + dy * 0.0028));
  } else {
    const maxPan = (ivTargetScale - 1.0) * 420 + 60;
    ivTargetPanX = Math.max(-maxPan, Math.min(maxPan, ivTargetPanX + dx));
    ivTargetPanY = Math.max(-maxPan * 0.6, Math.min(maxPan * 0.6, ivTargetPanY + dy));
  }
});
window.addEventListener('pointerup', () => { isDraggingStage = false; });
panoStage.addEventListener('wheel', (e) => {
  if (currentMode !== 'interior') return;
  if (viewingIs360) {
    targetFov = Math.max(36, Math.min(92, targetFov + e.deltaY * 0.035));
  } else {
    ivTargetScale = Math.max(1.0, Math.min(2.4, ivTargetScale - e.deltaY * 0.0012));
    if (ivTargetScale <= 1.02) { ivTargetPanX = 0; ivTargetPanY = 0; }
  }
}, { passive: true });

// =========================================================================
// 10. UI 事件绑定
// =========================================================================
modeButtons.forEach((btn) => btn.addEventListener('click', () => setMode(btn.dataset.mode)));
document.getElementById('cta-enter-gym').addEventListener('click', () => setMode('explode'));
document.getElementById('btn-site-calib-shortcut').addEventListener('click', () => {
  if (currentMode !== 'site') setMode('site', true);
  enterCalibrationMode();
});
document.getElementById('cta-to-plan').addEventListener('click', () => setMode('plan'));
document.getElementById('btn-reset-cam').addEventListener('click', () => setMode(currentMode));

// 建筑展示开关：塔楼显隐 / 非设计区透明度 / 自动环绕开关
document.getElementById('btn-toggle-towers').addEventListener('click', (e) => {
  towersVisible = !towersVisible;
  archTowerMeshes.forEach((m) => { m.visible = towersVisible; });
  e.target.classList.toggle('active', towersVisible);
  e.target.textContent = towersVisible ? '塔楼体块：显' : '塔楼体块：隐';
});

document.getElementById('btn-toggle-xray').addEventListener('click', (e) => {
  lightGhostMode = !lightGhostMode;
  archPodiumMeshes.forEach((m) => {
    const isGlass = m.name === 'arch_podium_glass' || m.parent?.name === 'arch_podium_glass';
    if (isGlass) {
      m.material.transparent = true;
      m.material.opacity = lightGhostMode ? 0.18 : 0.36;
      m.material.depthWrite = false;
    } else if (lightGhostMode) {
      m.material.transparent = true;
      m.material.opacity = 0.24;
      m.material.depthWrite = false;
      m.material.side = THREE.DoubleSide;
    } else {
      // 关闭半透模式时严格切为不透明实体（transparent=false, opacity=1.0, FrontSide + polygonOffset）杜绝闪动！
      m.material.transparent = false;
      m.material.opacity = 1.0;
      m.material.depthWrite = true;
      m.material.side = THREE.DoubleSide;
    }
    m.material.needsUpdate = true;
  });
  archTowerMeshes.forEach((m) => {
    if (lightGhostMode) {
      m.material.transparent = true;
      m.material.opacity = 0.15;
      m.material.depthWrite = false;
    } else {
      m.material.transparent = false;
      m.material.opacity = 1.0;
      m.material.depthWrite = true;
    }
    m.material.needsUpdate = true;
  });
  e.target.classList.toggle('active', lightGhostMode);
  e.target.textContent = lightGhostMode ? '非设计区：轻透' : '非设计区：实体';
});

document.getElementById('btn-toggle-orbit').addEventListener('click', (e) => {
  autoOrbitEnabled = !autoOrbitEnabled;
  controls.autoRotate = (currentMode === 'site' && autoOrbitEnabled);
  e.target.classList.toggle('active', autoOrbitEnabled);
  e.target.textContent = autoOrbitEnabled ? '自动环绕：开' : '自动环绕：关';
});

document.getElementById('btn-back-plan').addEventListener('click', () => {
  interiorViewer.classList.add('hidden');
  setMode('plan');
});

document.getElementById('btn-prev-space').addEventListener('click', () => {
  activeSpaceIndex = (activeSpaceIndex - 1 + SPACES.length) % SPACES.length;
  // 切换相邻空间时同步更新背景 3D 机位与 FOV，若校准面板开着则同步刷新滑块
  const sp = SPACES[activeSpaceIndex];
  camera.position.set(...sp.pos);
  camera.fov = sp.fov || 64;
  camera.updateProjectionMatrix();
  controls.target.set(...sp.look);
  controls.update();
  openInteriorViewer(sp);
  if (calibActive) syncCalibSlidersFromScene();
});

document.getElementById('btn-next-space').addEventListener('click', () => {
  activeSpaceIndex = (activeSpaceIndex + 1) % SPACES.length;
  const sp = SPACES[activeSpaceIndex];
  camera.position.set(...sp.pos);
  camera.fov = sp.fov || 64;
  camera.updateProjectionMatrix();
  controls.target.set(...sp.look);
  controls.update();
  openInteriorViewer(sp);
  if (calibActive) syncCalibSlidersFromScene();
});

// 爆炸滑块与快捷按钮
const explodeSlider = document.getElementById('explode-slider');
const explodeValEl = document.getElementById('explode-val');

function syncSliderUI(pct) {
  explodeSlider.value = pct;
  explodeValEl.textContent = `${pct}%`;
  document.getElementById('btn-collapse').classList.toggle('active', pct === 0);
  document.getElementById('btn-explode-full').classList.toggle('active', pct === 100);
}

explodeSlider.addEventListener('input', (e) => {
  const pct = Number(e.target.value);
  explodeTarget = pct / 100;
  syncSliderUI(pct);
});

document.getElementById('btn-collapse').addEventListener('click', () => { explodeTarget = 0; syncSliderUI(0); });
document.getElementById('btn-explode-full').addEventListener('click', () => { explodeTarget = 1; syncSliderUI(100); });
document.getElementById('btn-solo-clear').addEventListener('click', () => {
  focusExplodeLayer(null);
  setAllLayersVisible();
});

document.querySelectorAll('.layer-card').forEach((card) => {
  const key = card.dataset.layer;
  // 点击整张层级卡片或“独显”按钮均可展开该层的详细施工图子内容 + 3D 空间细分标签
  card.addEventListener('click', (e) => {
    if (e.target.closest('.eye-btn')) return;
    focusExplodeLayer(soloLayer === key ? null : key);
  });
  card.querySelector('.eye-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    layerState[key].visible = !layerState[key].visible;
    if (soloLayer === key && !layerState[key].visible) focusExplodeLayer(null);
    else updateLayerVisuals();
  });
});

// 点击建筑红线体块进入空间分析
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let downPos = { x: 0, y: 0 };
canvas.addEventListener('pointerdown', (e) => { downPos = { x: e.clientX, y: e.clientY }; });
canvas.addEventListener('pointerup', (e) => {
  if (currentMode !== 'site') return;
  if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 5) return;
  pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(scopeGroup.children, false);
  if (hits.some((h) => h.object.userData.isScopeTrigger)) setMode('explode');
});

window.addEventListener('resize', () => {
  const w = window.innerWidth;
  const h = window.innerHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
  panoCamera.aspect = w / h;
  panoCamera.updateProjectionMatrix();
  panoRenderer.setSize(w, h);
});

// =========================================================================
// 11. 主循环
// =========================================================================
function animate(now) {
  requestAnimationFrame(animate);

  if (camAnim) {
    const t = Math.min(1, (now - camAnim.startTime) / camAnim.duration);
    const k = easeInOutCubic(t);
    camera.position.lerpVectors(camAnim.fromPos, camAnim.toPos, k);
    controls.target.lerpVectors(camAnim.fromTarget, camAnim.toTarget, k);
    if (Math.abs(camAnim.toFov - camAnim.fromFov) > 0.05) {
      camera.fov = camAnim.fromFov + (camAnim.toFov - camAnim.fromFov) * k;
      camera.updateProjectionMatrix();
    }
    if (t >= 1) {
      const cb = camAnim.onComplete;
      camAnim = null;
      if (cb) cb();
    }
  }

  explodeProgress += (explodeTarget - explodeProgress) * 0.095;
  EXPLODE_LAYERS.forEach((L) => {
    const g = layerGroups[L.key];
    if (g) g.position.y = L.offsetY * explodeProgress;
  });

  if (currentMode === 'site') {
    const pulse = 0.14 + 0.10 * Math.sin(now * 0.0028);
    scopeGroup.children.forEach((c) => {
      if (c.isMesh && c.material) c.material.opacity = pulse;
    });
  }

  controls.update();
  renderer.render(scene, camera);
  updateOverlays();

  // 室内 360° 全景球 / 效果图同步渲染
  if (!interiorViewer.classList.contains('hidden')) {
    if (viewingIs360) {
      panoYaw += (targetYaw - panoYaw) * 0.09;
      panoPitch += (targetPitch - panoPitch) * 0.09;
      panoFov += (targetFov - panoFov) * 0.08;
      panoCamera.fov = panoFov;
      panoCamera.updateProjectionMatrix();
      const lx = Math.sin(panoYaw) * Math.cos(panoPitch);
      const ly = Math.sin(panoPitch);
      const lz = -Math.cos(panoYaw) * Math.cos(panoPitch);
      panoCamera.lookAt(lx, ly, lz);
      panoRenderer.render(panoScene, panoCamera);
    } else {
      ivScale += (ivTargetScale - ivScale) * 0.1;
      ivPanX += (ivTargetPanX - ivPanX) * 0.12;
      ivPanY += (ivTargetPanY - ivPanY) * 0.12;
      renderFrameWrap.style.transform = `translate3d(${ivPanX.toFixed(1)}px, ${ivPanY.toFixed(1)}px, 0) scale(${ivScale.toFixed(4)})`;
    }
  }
}

// =========================================================================
// 12. 手工对齐校准模块（支持 3D 与 360°/效果图半透叠图手工校准 + 建筑定位校准，并直连本地端口保存）
// =========================================================================
const calibPanel = document.getElementById('calib-panel');
const calibBtnToggle = document.getElementById('btn-calib-toggle');
const calibInteriorBody = document.getElementById('calib-interior-body');
const calibSiteBody = document.getElementById('calib-site-body');
const calibStatus = document.getElementById('calib-status');

const calBlend = document.getElementById('cal-blend');
const calSpaceSelect = document.getElementById('cal-space-select');
SPACES.forEach((sp, idx) => {
  const opt = document.createElement('option');
  opt.value = String(idx);
  opt.textContent = `${sp.code} ${sp.name}${sp.isPano360 ? ' [360°]' : ''}`;
  calSpaceSelect.appendChild(opt);
});
calSpaceSelect.addEventListener('change', (e) => {
  const idx = Number(e.target.value);
  activeSpaceIndex = idx;
  const sp = SPACES[idx];
  camera.position.set(...sp.pos);
  camera.fov = sp.fov || 64;
  camera.updateProjectionMatrix();
  const fwd = new THREE.Vector3(...sp.look).sub(camera.position).normalize();
  controls.minDistance = 0.05;
  controls.target.copy(camera.position).addScaledVector(fwd, 3.0);
  controls.update();
  openInteriorViewer(sp);
  interiorViewer.classList.add('calibrating');
  interiorViewer.style.opacity = String(Number(calBlend.value) / 100);
  syncCalibSlidersFromScene();
});
const calPx = document.getElementById('cal-px');
const calPy = document.getElementById('cal-py');
const calPz = document.getElementById('cal-pz');
const calFov = document.getElementById('cal-fov');
const calYaw = document.getElementById('cal-yaw');
const calAx = document.getElementById('cal-ax');
const calAy = document.getElementById('cal-ay');
const calAz = document.getElementById('cal-az');
const calArot = document.getElementById('cal-arot');
const calAscale = document.getElementById('cal-ascale');
const numAx = document.getElementById('num-ax');
const numAy = document.getElementById('num-ay');
const numAz = document.getElementById('num-az');
const numArot = document.getElementById('num-arot');
const numAscale = document.getElementById('num-ascale');

let calibActive = false;

function syncCalibSlidersFromScene() {
  if (!calibActive) return;
  if (currentMode === 'site') {
    document.getElementById('calib-title').textContent = '建筑与室内相对位置校准';
    calibInteriorBody.classList.add('hidden');
    calibSiteBody.classList.remove('hidden');
    const ax = archRoot ? archRoot.position.x : 0;
    const ay = archRoot ? archRoot.position.y : 0;
    const az = archRoot ? archRoot.position.z : 0;
    const rot = archRoot ? (archRoot.rotation.y * 180) / Math.PI : 0;
    const sc = archRoot ? archRoot.scale.x : 1;
    calAx.value = ax.toFixed(1); numAx.value = ax.toFixed(1);
    calAy.value = ay.toFixed(1); numAy.value = ay.toFixed(1);
    calAz.value = az.toFixed(1); numAz.value = az.toFixed(1);
    calArot.value = rot.toFixed(1); numArot.value = rot.toFixed(1);
    calAscale.value = sc.toFixed(2); numAscale.value = sc.toFixed(2);
  } else {
    const sp = SPACES[activeSpaceIndex];
    calSpaceSelect.value = String(activeSpaceIndex);
    document.getElementById('calib-title').textContent = `视角叠图校准 · ${sp.code} ${sp.name}`;
    calibInteriorBody.classList.remove('hidden');
    calibSiteBody.classList.add('hidden');
    calPx.value = camera.position.x.toFixed(2); document.getElementById('val-px').textContent = camera.position.x.toFixed(2);
    calPy.value = camera.position.y.toFixed(2); document.getElementById('val-py').textContent = camera.position.y.toFixed(2);
    calPz.value = camera.position.z.toFixed(2); document.getElementById('val-pz').textContent = camera.position.z.toFixed(2);
    calFov.value = camera.fov.toFixed(1); document.getElementById('val-fov').textContent = `${camera.fov.toFixed(1)}°`;
    const yawDeg = (targetYaw * 180) / Math.PI;
    calYaw.value = yawDeg.toFixed(1); document.getElementById('val-yaw').textContent = `${yawDeg.toFixed(1)}°`;
    document.getElementById('cal-yaw-row').style.display = viewingIs360 ? 'flex' : 'none';
  }
}

function enterCalibrationMode() {
  calibActive = true;
  calibPanel.classList.remove('hidden');
  calibBtnToggle.classList.add('active');
  calibStatus.className = 'calib-status';
  calibStatus.textContent = '拖动滑块或直接用鼠标/WASD微调，对齐后点下方保存';

  if (currentMode === 'site') {
    controls.autoRotate = false;
  } else {
    // 若当前在爆炸或顶视，自动切到当前空间室内叠图状态方便对齐
    if (currentMode !== 'interior') {
      const sp = SPACES[activeSpaceIndex];
      currentMode = 'interior';
      modeButtons.forEach((b) => b.classList.toggle('active', b.dataset.mode === 'interior'));
      Object.values(panels).forEach((el) => el.classList.add('hidden'));
      siteGroup.visible = false;
      explodeGuideGroup.visible = false;
      explodeTarget = 0;
      setAllLayersVisible();
      camera.position.set(...sp.pos);
      camera.fov = sp.fov || 64;
      camera.updateProjectionMatrix();
      controls.target.set(...sp.look);
      controls.update();
      openInteriorViewer(sp);
    }
    interiorViewer.classList.remove('hidden');
    interiorViewer.classList.add('calibrating');
    interiorViewer.style.opacity = String(Number(calBlend.value) / 100);
    // 让 3D 相机可以像第一人称一样极近距离原地微转视角（把 OrbitControls target 拉到相机正前方 3m）
    const fwd = new THREE.Vector3();
    camera.getWorldDirection(fwd);
    controls.minDistance = 0.05;
    controls.target.copy(camera.position).addScaledVector(fwd, 3.0);
    controls.update();
  }
  syncCalibSlidersFromScene();
}

function exitCalibrationMode() {
  calibActive = false;
  calibPanel.classList.add('hidden');
  calibBtnToggle.classList.remove('active');
  interiorViewer.classList.remove('calibrating');
  interiorViewer.style.opacity = '';
  controls.minDistance = 4;
}

calibBtnToggle.addEventListener('click', () => {
  if (calibActive) exitCalibrationMode();
  else enterCalibrationMode();
});
document.getElementById('btn-calib-close').addEventListener('click', exitCalibrationMode);

// 叠图透明度滑块
calBlend.addEventListener('input', (e) => {
  const v = Number(e.target.value);
  document.getElementById('val-blend').textContent = `${v}%`;
  if (calibActive && currentMode === 'interior') {
    interiorViewer.style.opacity = String(v / 100);
  }
});

// 相机位置滑块（保持视线朝向不变平移相机）
function moveCamToAxis(nx, ny, nz) {
  const dx = nx - camera.position.x;
  const dy = ny - camera.position.y;
  const dz = nz - camera.position.z;
  camera.position.set(nx, ny, nz);
  controls.target.x += dx;
  controls.target.y += dy;
  controls.target.z += dz;
  controls.update();
}
calPx.addEventListener('input', (e) => {
  const v = Number(e.target.value);
  document.getElementById('val-px').textContent = v.toFixed(2);
  moveCamToAxis(v, camera.position.y, camera.position.z);
});
calPy.addEventListener('input', (e) => {
  const v = Number(e.target.value);
  document.getElementById('val-py').textContent = v.toFixed(2);
  moveCamToAxis(camera.position.x, v, camera.position.z);
});
calPz.addEventListener('input', (e) => {
  const v = Number(e.target.value);
  document.getElementById('val-pz').textContent = v.toFixed(2);
  moveCamToAxis(camera.position.x, camera.position.y, v);
});

// FOV 滑块（3D 相机与 360 全景球实时同步）
calFov.addEventListener('input', (e) => {
  const v = Number(e.target.value);
  document.getElementById('val-fov').textContent = `${v.toFixed(1)}°`;
  camera.fov = v;
  camera.updateProjectionMatrix();
  panoFov = v;
  targetFov = v;
});

// 360 全景朝向滑块
calYaw.addEventListener('input', (e) => {
  const deg = Number(e.target.value);
  document.getElementById('val-yaw').textContent = `${deg.toFixed(1)}°`;
  const rad = (deg * Math.PI) / 180;
  panoYaw = rad;
  targetYaw = rad;
});

// 建筑外壳位置滑块 + 数字输入框双向实时联动
function applyArchValues(x, y, z, r, s) {
  if (!archRoot) return;
  archRoot.position.set(x, y, z);
  archRoot.rotation.y = (r * Math.PI) / 180;
  archRoot.scale.setScalar(s);
  calAx.value = x; numAx.value = Number(x).toFixed(1);
  calAy.value = y; numAy.value = Number(y).toFixed(1);
  calAz.value = z; numAz.value = Number(z).toFixed(1);
  calArot.value = r; numArot.value = Number(r).toFixed(1);
  calAscale.value = s; numAscale.value = Number(s).toFixed(2);
}
[calAx, calAy, calAz, calArot, calAscale].forEach((el) => {
  el.addEventListener('input', () => applyArchValues(Number(calAx.value), Number(calAy.value), Number(calAz.value), Number(calArot.value), Number(calAscale.value)));
});
[numAx, numAy, numAz, numArot, numAscale].forEach((el) => {
  el.addEventListener('input', () => applyArchValues(Number(numAx.value)||0, Number(numAy.value)||0, Number(numAz.value)||0, Number(numArot.value)||0, Math.max(0.2, Number(numAscale.value)||1)));
});
document.getElementById('btn-arch-rot90').addEventListener('click', () => {
  let r = (Number(numArot.value) || 0) + 90;
  if (r > 180) r -= 360;
  applyArchValues(Number(numAx.value)||0, Number(numAy.value)||0, Number(numAz.value)||0, r, Number(numAscale.value)||1);
});
document.getElementById('btn-arch-reset').addEventListener('click', () => {
  applyArchValues(0, 0, 0, 0, 1);
});

// WASD / QE 键盘精细移动相机（仅在校准面板打开且处于室内视图时生效）
window.addEventListener('keydown', (e) => {
  if (!calibActive || currentMode !== 'interior') return;
  const key = e.key.toLowerCase();
  if (!['w', 'a', 's', 'd', 'q', 'e'].includes(key)) return;
  const step = e.shiftKey ? 0.04 : 0.18;
  const fwd = new THREE.Vector3();
  camera.getWorldDirection(fwd);
  fwd.y = 0; fwd.normalize();
  const right = new THREE.Vector3().crossVectors(fwd, new THREE.Vector3(0, 1, 0)).normalize();
  const delta = new THREE.Vector3();
  if (key === 'w') delta.addScaledVector(fwd, step);
  if (key === 's') delta.addScaledVector(fwd, -step);
  if (key === 'd') delta.addScaledVector(right, step);
  if (key === 'a') delta.addScaledVector(right, -step);
  if (key === 'e') delta.y += step;
  if (key === 'q') delta.y -= step;
  camera.position.add(delta);
  controls.target.add(delta);
  controls.update();
  syncCalibSlidersFromScene();
});

// 测试 2.2 秒“上色渐变”动画预览
document.getElementById('btn-calib-test').addEventListener('click', () => {
  if (currentMode !== 'interior') return;
  interiorViewer.classList.remove('calibrating');
  interiorViewer.style.opacity = '0';
  setTimeout(() => {
    interiorViewer.style.transition = 'opacity 2.2s cubic-bezier(0.22, 1, 0.36, 1)';
    interiorViewer.style.opacity = '1';
  }, 60);
  setTimeout(() => {
    if (calibActive) {
      interiorViewer.style.transition = '';
      interiorViewer.classList.add('calibrating');
      interiorViewer.style.opacity = String(Number(calBlend.value) / 100);
    }
  }, 2800);
});

// 复制当前校准 JSON 到剪贴板
function buildCurrentPayload() {
  if (currentMode === 'site') {
    savedCalibration.arch = {
      x: Number((archRoot ? archRoot.position.x : 0).toFixed(2)),
      y: Number((archRoot ? archRoot.position.y : 0).toFixed(2)),
      z: Number((archRoot ? archRoot.position.z : 0).toFixed(2)),
      rotDeg: Number((archRoot ? (archRoot.rotation.y * 180) / Math.PI : 0).toFixed(2)),
      scale: Number((archRoot ? archRoot.scale.x : 1).toFixed(3))
    };
  } else {
    const sp = SPACES[activeSpaceIndex];
    const fwd = new THREE.Vector3();
    camera.getWorldDirection(fwd);
    const tgt = camera.position.clone().addScaledVector(fwd, 10.0);
    sp.pos = [Number(camera.position.x.toFixed(3)), Number(camera.position.y.toFixed(3)), Number(camera.position.z.toFixed(3))];
    sp.look = [Number(tgt.x.toFixed(3)), Number(tgt.y.toFixed(3)), Number(tgt.z.toFixed(3))];
    sp.fov = Number(camera.fov.toFixed(1));
    if (viewingIs360) sp.panoInitialYaw = Number(targetYaw.toFixed(4));
    // 同步更新顶视图热点坐标与视线锥
    const hm = hotspotDomMap[activeSpaceIndex];
    if (hm) {
      hm.posVec.set(sp.pos[0], 2.2, sp.pos[2]);
      hm.lookVec.set(sp.look[0], 2.2, sp.look[2]);
    }
    savedCalibration.spaces[sp.id] = {
      pos: sp.pos,
      look: sp.look,
      fov: sp.fov,
      panoInitialYaw: sp.panoInitialYaw || 0
    };
  }
  return savedCalibration;
}

document.getElementById('btn-calib-copy').addEventListener('click', async () => {
  const txt = JSON.stringify(buildCurrentPayload(), null, 2);
  try {
    await navigator.clipboard.writeText(txt);
    calibStatus.className = 'calib-status ok';
    calibStatus.textContent = '已复制校准 JSON 到剪贴板';
  } catch {
    calibStatus.textContent = '请直接点“保存对齐结果”写入本地文件';
  }
});

// 直连本地 serve.py 端口保存 calibration.json
document.getElementById('btn-calib-save').addEventListener('click', async () => {
  const payload = buildCurrentPayload();
  try {
    const res = await fetch('/api/save_calibration', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const j = await res.json();
    if (j.ok) {
      calibStatus.className = 'calib-status ok';
      calibStatus.textContent = '已保存至 demo_web/calibration.json（刷新持久生效）';
    } else {
      throw new Error(j.error || 'save failed');
    }
  } catch (err) {
    calibStatus.className = 'calib-status';
    calibStatus.textContent = '保存失败，请确认是通过 start_demo.bat 启动';
  }
});

// =========================================================================
// 13. 爆炸分析层级深度详情抽屉 + 3D 空间细分材质/灯具/器械标签
// =========================================================================
const layerDetailDrawer = document.getElementById('layer-detail-drawer');
const ldEyebrow = document.getElementById('ld-eyebrow');
const ldTitle = document.getElementById('ld-title');
const ldSummary = document.getElementById('ld-summary');
const ldTabs = document.getElementById('ld-tabs');
const ldContent = document.getElementById('ld-content');
document.getElementById('btn-ld-close').addEventListener('click', () => focusExplodeLayer(null));

let activeEquipPins = [];
function clearEquipPins() {
  activeEquipPins.forEach((p) => p.el.remove());
  activeEquipPins = [];
}

function renderLayerTabContent(tab) {
  ldContent.innerHTML = '';
  const buildCard = (it) => {
    const div = document.createElement('div');
    div.className = 'ld-item';
    const leftHtml = it.code
      ? `<div class="ld-code-pill">${it.code}</div>`
      : `<div class="ld-swatch" style="background:${it.swatch || '#99a8bd'};"></div>`;
    div.innerHTML = `
      ${leftHtml}
      <div class="ld-item-body">
        <div class="ld-item-name">${it.name}</div>
        ${it.en ? `<div class="ld-item-en">${it.en}</div>` : ''}
        <div class="ld-item-spec">${it.spec}</div>
      </div>
    `;
    return div;
  };

  if (tab.groups) {
    tab.groups.forEach((g) => {
      const gh = document.createElement('div');
      gh.className = 'ld-group-title';
      gh.innerHTML = `<span>${g.title}</span><span>${g.count || ''}</span>`;
      ldContent.appendChild(gh);
      g.items.forEach((it) => ldContent.appendChild(buildCard(it)));
    });
  } else if (tab.items) {
    tab.items.forEach((it) => ldContent.appendChild(buildCard(it)));
  }
}

function closeLayerDetailDrawer() {
  layerDetailDrawer.classList.add('hidden');
  clearEquipPins();
}

function focusExplodeLayer(layerKey) {
  soloLayer = layerKey;
  if (!layerKey) {
    closeLayerDetailDrawer();
    updateLayerVisuals();
    return;
  }
  layerState[layerKey].visible = true;
  updateLayerVisuals();

  const detail = LAYER_DETAILS[layerKey];
  if (!detail) return;
  ldEyebrow.textContent = detail.eyebrow;
  ldTitle.textContent = detail.title;
  ldSummary.textContent = detail.summary;

  ldTabs.innerHTML = '';
  detail.tabs.forEach((t, i) => {
    const btn = document.createElement('button');
    btn.className = `ld-tab-btn${i === 0 ? ' active' : ''}`;
    btn.textContent = t.label;
    btn.addEventListener('click', () => {
      ldTabs.querySelectorAll('button').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderLayerTabContent(t);
    });
    ldTabs.appendChild(btn);
  });
  if (detail.tabs.length > 0) renderLayerTabContent(detail.tabs[0]);
  layerDetailDrawer.classList.remove('hidden');

  // 创建挂载在当前层真实 3D 高度上的细分标注气泡（材质/灯具型号/器械功能分组）
  clearEquipPins();
  const layerMeta = EXPLODE_LAYERS.find((L) => L.key === layerKey);
  const offsetY = layerMeta ? layerMeta.offsetY : 0;
  (detail.pins3D || []).forEach((pin) => {
    const el = document.createElement('div');
    el.className = 'equip-pin';
    el.innerHTML = `<span>${pin.tag}</span>${pin.label}`;
    explodeCalloutLayer.appendChild(el);
    activeEquipPins.push({
      el,
      basePos: new THREE.Vector3(...pin.pos),
      offsetY
    });
  });

  // 平滑将相机对焦到所选爆炸层的垂直高度，看得更清
  if (currentMode === 'explode') {
    const focusY = offsetY * explodeTarget + 2.5;
    animateCameraTo([54, focusY + 24, 68], [-4, focusY, -2], 950, null, DEFAULT_FOV);
  }
}

function updateEquipPins3D(svgParts) {
  if (currentMode !== 'explode' || !soloLayer || activeEquipPins.length === 0) {
    activeEquipPins.forEach((p) => { p.el.style.display = 'none'; });
    return;
  }
  activeEquipPins.forEach((p) => {
    const worldPt = new THREE.Vector3(
      p.basePos.x,
      p.basePos.y + p.offsetY * explodeProgress,
      p.basePos.z
    );
    const sp = projectToScreen(worldPt);
    // 避开左右侧面板区域
    if (sp.visible && sp.x > 340 && sp.x < window.innerWidth - 410 && sp.y > 90 && sp.y < window.innerHeight - 60) {
      p.el.style.display = 'block';
      p.el.style.left = `${sp.x.toFixed(1)}px`;
      p.el.style.top = `${(sp.y - 16).toFixed(1)}px`;
      svgParts.push(
        `<circle cx="${sp.x.toFixed(1)}" cy="${sp.y.toFixed(1)}" r="3.5" fill="#ffcf70" stroke="#ffffff" stroke-width="1.2" />`,
        `<line x1="${sp.x.toFixed(1)}" y1="${sp.y.toFixed(1)}" x2="${sp.x.toFixed(1)}" y2="${(sp.y - 16).toFixed(1)}" stroke="#ffcf70" stroke-width="1.2" stroke-opacity="0.85" />`
      );
    } else {
      p.el.style.display = 'none';
    }
  });
}

// 仅在本机预览（localhost/127.0.0.1）或显式带 ?calib=1 参数时显示“手工对齐校准”按钮；对外分享的公网链接自动隐藏，呈现纯净汇报界面
const isLocalPreview = ['localhost', '127.0.0.1', ''].includes(window.location.hostname) || new URLSearchParams(window.location.search).get('calib') === '1';
if (!isLocalPreview) {
  const btnCal = document.getElementById('btn-calib-toggle');
  const btnSiteCal = document.getElementById('btn-site-calib-shortcut');
  if (btnCal) btnCal.style.display = 'none';
  if (btnSiteCal) btnSiteCal.style.display = 'none';
}

// 启动时自动读取已保存的 calibration.json（本机读 API 端口，公网托管直接读 ./calibration.json）
async function bootApp() {
  try {
    let r = isLocalPreview ? await fetch('/api/calibration') : await fetch('./calibration.json');
    if (!r.ok) r = await fetch('./calibration.json');
    if (r.ok) {
      const data = await r.json();
      if (data && typeof data === 'object') {
        if (data.arch) savedCalibration.arch = data.arch;
        if (data.spaces) {
          savedCalibration.spaces = data.spaces;
          SPACES.forEach((sp, idx) => {
            const c = data.spaces[sp.id];
            if (!c) return;
            if (Array.isArray(c.pos)) sp.pos = c.pos;
            if (Array.isArray(c.look)) sp.look = c.look;
            if (typeof c.fov === 'number') sp.fov = c.fov;
            if (typeof c.panoInitialYaw === 'number') sp.panoInitialYaw = c.panoInitialYaw;
            const hm = hotspotDomMap[idx];
            if (hm) {
              hm.posVec.set(sp.pos[0], 2.2, sp.pos[2]);
              hm.lookVec.set(sp.look[0], 2.2, sp.look[2]);
            }
          });
        }
      }
    }
  } catch { /* ignore if first run */ }
  loadModels();
  requestAnimationFrame(animate);
}

bootApp();
