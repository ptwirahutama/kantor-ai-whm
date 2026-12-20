import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

/**
 * 7 Specialized WHM B2B Virtual Employees:
 * 3 Women (Siti, Dina, Maya) & 4 Men (Budi, Andi, Rian, Fajar).
 * Each has a unique outfit, hairstyle, desk props, corridor lane, tempo, and visitor slots.
 */
const AGENT_CONFIG = {
  siti: {
    gender: 'female',
    hairStyle: 'hijab',
    home: new THREE.Vector3(-4.7, 0, -2.9),
    chairOffset: new THREE.Vector3(-0.78, 0, 0),
    deskRotation: Math.PI / 2,
    visitorSlots: [
      new THREE.Vector3(1.18, 0, -0.52),
      new THREE.Vector3(1.18, 0, 0.52),
      new THREE.Vector3(0.45, 0, 1.22),
      new THREE.Vector3(0.45, 0, -1.22)
    ],
    corridorZ: -1.35,
    seed: 1.7,
    tempo: 0.86,
    rugColor: '#9ec5b0',
    shirtColor: '#2a8c7e',
    blouseColor: '#fff9f2',
    skirtColor: '#234e52',
    hijabColor: '#f3dec7',
    shoeColor: '#5c3a28',
    hairColor: '#2c221e',
    skinColor: '#f4c7a5',
    hasGlasses: false,
    hasLanyard: false,
    isExecutive: false
  },
  dina: {
    gender: 'female',
    hairStyle: 'long_ponytail',
    home: new THREE.Vector3(-4.7, 0, 0.05),
    chairOffset: new THREE.Vector3(-0.78, 0, 0),
    deskRotation: Math.PI / 2,
    visitorSlots: [
      new THREE.Vector3(1.18, 0, -0.52),
      new THREE.Vector3(1.18, 0, 0.52),
      new THREE.Vector3(0.48, 0, 1.22),
      new THREE.Vector3(0.48, 0, -1.22)
    ],
    corridorZ: -0.35,
    seed: 4.3,
    tempo: 1.14,
    rugColor: '#e8b49a',
    shirtColor: '#d96073',
    blouseColor: '#fff7f8',
    skirtColor: '#2d3a54',
    shoeColor: '#7c2d3e',
    hairColor: '#362118',
    skinColor: '#f6ccb0',
    hasGlasses: false,
    hasLanyard: false,
    isExecutive: false
  },
  maya: {
    gender: 'female',
    hairStyle: 'bob',
    home: new THREE.Vector3(-4.7, 0, 3.0),
    chairOffset: new THREE.Vector3(-0.78, 0, 0),
    deskRotation: Math.PI / 2,
    visitorSlots: [
      new THREE.Vector3(1.18, 0, -0.52),
      new THREE.Vector3(1.18, 0, 0.52),
      new THREE.Vector3(0.48, 0, -1.22),
      new THREE.Vector3(0.48, 0, 1.22)
    ],
    corridorZ: 1.65,
    seed: 7.9,
    tempo: 0.95,
    rugColor: '#cbb6dc',
    shirtColor: '#7c3f7c',
    blouseColor: '#fdf8ff',
    pantsColor: '#28334a',
    shoeColor: '#4a2545',
    hairColor: '#1f1b20',
    skinColor: '#f3c5a2',
    hasGlasses: true,
    hasLanyard: false,
    isExecutive: false
  },
  budi: {
    gender: 'male',
    hairStyle: 'side_part',
    home: new THREE.Vector3(0, 0, -4.1),
    chairOffset: new THREE.Vector3(0, 0, -0.82),
    deskRotation: 0,
    visitorSlots: [
      new THREE.Vector3(-1.12, 0, 1.32),
      new THREE.Vector3(-0.38, 0, 1.44),
      new THREE.Vector3(0.42, 0, 1.44),
      new THREE.Vector3(1.15, 0, 1.32)
    ],
    corridorZ: -1.85,
    seed: 11.2,
    tempo: 0.91,
    rugColor: '#b3c4dc',
    shirtColor: '#1b365d',
    pantsColor: '#1e293b',
    shoeColor: '#1f1a17',
    hairColor: '#22252a',
    skinColor: '#e8b68e',
    hasGlasses: true,
    hasLanyard: false,
    isExecutive: true
  },
  andi: {
    gender: 'male',
    hairStyle: 'short_crop',
    home: new THREE.Vector3(4.7, 0, -2.9),
    chairOffset: new THREE.Vector3(0.78, 0, 0),
    deskRotation: -Math.PI / 2,
    visitorSlots: [
      new THREE.Vector3(-1.18, 0, -0.52),
      new THREE.Vector3(-1.18, 0, 0.52),
      new THREE.Vector3(-0.48, 0, 1.22),
      new THREE.Vector3(-0.48, 0, -1.22)
    ],
    corridorZ: -0.85,
    seed: 14.6,
    tempo: 1.06,
    rugColor: '#9dc4de',
    shirtColor: '#1c57a5',
    pantsColor: '#2b394d',
    shoeColor: '#2c2520',
    hairColor: '#1c1d22',
    skinColor: '#eab992',
    hasGlasses: true,
    hasLanyard: false,
    isExecutive: false
  },
  rian: {
    gender: 'male',
    hairStyle: 'quiff',
    home: new THREE.Vector3(4.7, 0, 0.05),
    chairOffset: new THREE.Vector3(0.78, 0, 0),
    deskRotation: -Math.PI / 2,
    visitorSlots: [
      new THREE.Vector3(-1.18, 0, -0.52),
      new THREE.Vector3(-1.18, 0, 0.52),
      new THREE.Vector3(-0.48, 0, 1.22),
      new THREE.Vector3(-0.48, 0, -1.22)
    ],
    corridorZ: 0.45,
    seed: 18.1,
    tempo: 1.21,
    rugColor: '#ebd08e',
    shirtColor: '#d9822b',
    pantsColor: '#2f3640',
    shoeColor: '#3b281e',
    hairColor: '#2d221b',
    skinColor: '#f0c098',
    hasGlasses: false,
    hasLanyard: false,
    isExecutive: false
  },
  fajar: {
    gender: 'male',
    hairStyle: 'parted_wave',
    home: new THREE.Vector3(4.7, 0, 3.0),
    chairOffset: new THREE.Vector3(0.78, 0, 0),
    deskRotation: -Math.PI / 2,
    visitorSlots: [
      new THREE.Vector3(-1.18, 0, -0.52),
      new THREE.Vector3(-1.18, 0, 0.52),
      new THREE.Vector3(-0.48, 0, -1.22),
      new THREE.Vector3(-0.48, 0, 1.22)
    ],
    corridorZ: 2.05,
    seed: 21.8,
    tempo: 0.82,
    rugColor: '#b5d6b2',
    shirtColor: '#35684b',
    pantsColor: '#263238',
    shoeColor: '#2a211b',
    hairColor: '#241c18',
    skinColor: '#e9b78f',
    hasGlasses: false,
    hasLanyard: true,
    isExecutive: false
  }
};

// Shared Office Activity Spots for autonomous micro-strolls (idle/done agents)
const AMBIENT_ZONES = [
  {
    id: 'whiteboard',
    lookAt: new THREE.Vector3(-3.3, 1.5, -6.2),
    pose: 'point_board',
    slots: [new THREE.Vector3(-3.75, 0, -5.1), new THREE.Vector3(-2.75, 0, -5.1)]
  },
  {
    id: 'pantry',
    lookAt: new THREE.Vector3(3.5, 1.1, -6.1),
    pose: 'drink_break',
    slots: [new THREE.Vector3(3.0, 0, -5.05), new THREE.Vector3(3.95, 0, -5.05)]
  },
  {
    id: 'lab_rack',
    lookAt: new THREE.Vector3(0, 1.0, 5.25),
    pose: 'inspect_lab',
    slots: [new THREE.Vector3(-0.68, 0, 4.15), new THREE.Vector3(0.68, 0, 4.15)]
  }
];

const MICRO_ACTIONS = [
  'typing_focus',
  'sip_coffee',
  'phone_call',
  'read_clipboard',
  'think_chin',
  'stretch_arms',
  'inspect_desk'
];

const DEFAULT_CAM_POS = new THREE.Vector3(17.2, 15.6, 17.8);
const DEFAULT_TARGET = new THREE.Vector3(0, 0.55, 0.1);

function createWoodFloorTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#d7b285';
  ctx.fillRect(0, 0, 512, 512);

  const plankH = 64;
  const tones = ['#d9b486', '#cfa676', '#dfbe94', '#d3ac7d', '#c99f6e'];
  for (let row = 0; row < 8; row++) {
    const y = row * plankH;
    const offset = (row % 2) * 128;
    for (let col = -1; col < 3; col++) {
      const x = col * 256 + offset;
      ctx.fillStyle = tones[(row * 3 + col + 5) % tones.length];
      ctx.fillRect(x, y, 254, plankH - 2);
      ctx.strokeStyle = 'rgba(120, 78, 38, 0.09)';
      ctx.lineWidth = 1;
      for (let g = 0; g < 5; g++) {
        ctx.beginPath();
        ctx.moveTo(x, y + 8 + g * 11);
        ctx.lineTo(x + 254, y + 10 + g * 11);
        ctx.stroke();
      }
    }
    ctx.fillStyle = 'rgba(92, 60, 30, 0.16)';
    ctx.fillRect(0, y + plankH - 2, 512, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3.5, 3.5);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Renders the 3D wall signboard using the classic official WHM logo (/logo-whm.png).
 */
function createWallSignTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 340;
  const ctx = canvas.getContext('2d');
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;

  const drawPlaque = (logoImg = null) => {
    const grad = ctx.createLinearGradient(0, 0, 1024, 340);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(1, '#f7f3ea');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 340);

    // Outer navy & inner gold accent border
    ctx.strokeStyle = '#1c57a5';
    ctx.lineWidth = 14;
    ctx.strokeRect(10, 10, 1004, 320);

    ctx.strokeStyle = '#d9a441';
    ctx.lineWidth = 4;
    ctx.strokeRect(24, 24, 976, 292);

    if (logoImg) {
      // Fit classic WHM horizontal lockup (▼W + PT. WIRA HUTAMA MULTINDO — General Trading) within plaque bounds
      const maxW = 900;
      const maxH = 200;
      const scale = Math.min(maxW / logoImg.width, maxH / logoImg.height);
      const targetW = logoImg.width * scale;
      const targetH = logoImg.height * scale;
      ctx.drawImage(logoImg, (1024 - targetW) / 2, (316 - targetH) / 2, targetW, targetH);

      // Official WHM letterhead double blue accent line below lockup
      ctx.fillStyle = '#1c57a5';
      ctx.fillRect(88, 256, 848, 5);
      ctx.fillRect(88, 266, 848, 2);
    } else {
      ctx.fillStyle = '#1c57a5';
      ctx.font = '800 54px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('PT. WIRA HUTAMA MULTINDO', 512, 145);
      ctx.fillStyle = '#334155';
      ctx.font = '700 30px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText('General Trading', 512, 215);
    }

    tex.needsUpdate = true;
  };

  drawPlaque(null);

  const img = new Image();
  img.onload = () => drawPlaque(img);
  img.src = '/logo-whm.png';

  return tex;
}

/**
 * Center lounge rug featuring the classic official WHM geometric ▼W mark (/logo-whm-mark.png).
 */
function createCenterRugTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;

  const drawRug = (markImg = null) => {
    ctx.fillStyle = '#e4d9c5';
    ctx.fillRect(0, 0, 512, 512);

    ctx.strokeStyle = '#1c57a5';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.arc(256, 256, 232, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#d9a441';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(256, 256, 214, 0, Math.PI * 2);
    ctx.stroke();

    if (markImg) {
      ctx.save();
      ctx.globalAlpha = 0.9;
      const w = 276;
      const h = (markImg.height / markImg.width) * w;
      ctx.drawImage(markImg, (512 - w) / 2, (512 - h) / 2, w, h);
      ctx.restore();
    }
    tex.needsUpdate = true;
  };

  drawRug(null);
  const img = new Image();
  img.onload = () => drawRug(img);
  img.src = '/logo-whm-mark.png';
  return tex;
}

function createWhiteboardTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, 512, 320);

  ctx.fillStyle = '#1b365d';
  ctx.font = '800 24px sans-serif';
  ctx.fillText('PIPELINE B2B WHM • 425+ ALAT LAB', 24, 42);

  // Funnel columns
  const cols = [
    ['RISET', '#fde68a', 76],
    ['SPEK & RAB', '#bae6fd', 190],
    ['OUTBOUND', '#fed7aa', 304],
    ['CLOSING PO', '#bbf7d0', 410]
  ];
  for (const [title, color, x] of cols) {
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(x - 10, 64, 92, 224);
    ctx.fillStyle = '#334155';
    ctx.font = '700 13px sans-serif';
    ctx.fillText(title, x - 4, 84);
    for (let s = 0; s < 3; s++) {
      ctx.fillStyle = color;
      ctx.fillRect(x - 2, 98 + s * 56, 74, 42);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createScreenTexture(accent = '#38bdf8') {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, 256, 160);

  ctx.fillStyle = accent;
  ctx.fillRect(16, 18, 86, 12);
  ctx.fillStyle = 'rgba(255,255,255,0.25)';
  ctx.fillRect(16, 42, 150, 8);
  ctx.fillRect(16, 58, 120, 8);
  ctx.fillRect(16, 74, 175, 8);

  const bars = [34, 52, 42, 64, 58];
  bars.forEach((h, idx) => {
    ctx.fillStyle = idx === 3 ? '#4ade80' : accent;
    ctx.fillRect(20 + idx * 24, 142 - h, 14, h);
  });

  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  ctx.fillRect(160, 92, 78, 50);
  ctx.fillStyle = '#fbbf24';
  ctx.fillRect(170, 104, 48, 8);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(170, 120, 32, 10);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createPottedPlant(scale = 1) {
  const group = new THREE.Group();

  const potMat = new THREE.MeshStandardMaterial({ color: '#c97b59', roughness: 0.75 });
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.24, 0.48, 12), potMat);
  pot.position.y = 0.24;
  pot.castShadow = true;
  pot.receiveShadow = true;
  group.add(pot);

  const soil = new THREE.Mesh(
    new THREE.CylinderGeometry(0.29, 0.29, 0.06, 12),
    new THREE.MeshStandardMaterial({ color: '#4d3726', roughness: 1 })
  );
  soil.position.y = 0.47;
  group.add(soil);

  const leafMat1 = new THREE.MeshStandardMaterial({ color: '#3b8252', roughness: 0.6 });
  const leafMat2 = new THREE.MeshStandardMaterial({ color: '#4fa168', roughness: 0.6 });

  const leafClusters = [
    [0, 0.85, 0, 0.34, leafMat1],
    [0.2, 0.72, 0.12, 0.24, leafMat2],
    [-0.18, 0.76, -0.1, 0.26, leafMat2],
    [0.08, 1.08, -0.06, 0.23, leafMat1],
    [-0.12, 0.96, 0.16, 0.22, leafMat2]
  ];

  for (const [x, y, z, r, mat] of leafClusters) {
    const foliage = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), mat);
    foliage.position.set(x, y, z);
    foliage.castShadow = true;
    group.add(foliage);
  }

  group.scale.setScalar(scale);
  return group;
}

function createWorkstation(id, cfg) {
  const station = new THREE.Group();
  station.position.copy(cfg.home);

  const rugW = cfg.isExecutive ? 3.5 : 2.75;
  const rugD = cfg.isExecutive ? 2.6 : 2.55;
  const rug = new THREE.Mesh(
    new THREE.BoxGeometry(rugW, 0.035, rugD),
    new THREE.MeshStandardMaterial({ color: cfg.rugColor, roughness: 0.92 })
  );
  rug.position.y = 0.018;
  rug.receiveShadow = true;
  station.add(rug);

  const deskGroup = new THREE.Group();
  deskGroup.rotation.y = cfg.deskRotation;

  const deskW = cfg.isExecutive ? 2.15 : 1.72;
  const deskD = cfg.isExecutive ? 0.95 : 0.84;
  const woodMat = new THREE.MeshStandardMaterial({
    color: cfg.isExecutive ? '#9e6b43' : '#c69362',
    roughness: 0.55
  });
  const metalMat = new THREE.MeshStandardMaterial({ color: '#394657', roughness: 0.4, metalness: 0.35 });

  const top = new THREE.Mesh(new THREE.BoxGeometry(deskW, 0.09, deskD), woodMat);
  top.position.y = 0.76;
  top.castShadow = true;
  top.receiveShadow = true;
  deskGroup.add(top);

  const legGeo = new THREE.BoxGeometry(0.07, 0.74, 0.07);
  const legCoords = [
    [-deskW / 2 + 0.1, 0.37, -deskD / 2 + 0.1],
    [deskW / 2 - 0.1, 0.37, -deskD / 2 + 0.1],
    [-deskW / 2 + 0.1, 0.37, deskD / 2 - 0.1],
    [deskW / 2 - 0.1, 0.37, deskD / 2 - 0.1]
  ];
  for (const [lx, ly, lz] of legCoords) {
    const leg = new THREE.Mesh(legGeo, metalMat);
    leg.position.set(lx, ly, lz);
    leg.castShadow = true;
    deskGroup.add(leg);
  }

  const monitors = [];
  const monitorPositions = cfg.isExecutive ? [-0.36, 0.36] : [0];
  const screenTex = createScreenTexture(cfg.isExecutive ? '#60a5fa' : '#38bdf8');

  for (const mx of monitorPositions) {
    const stand = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.18, 0.08), metalMat);
    stand.position.set(mx, 0.88, 0.14);
    deskGroup.add(stand);

    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(0.64, 0.4, 0.05),
      new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.35 })
    );
    frame.position.set(mx, 1.12, 0.14);
    frame.castShadow = true;
    deskGroup.add(frame);

    const screenMat = new THREE.MeshStandardMaterial({
      map: screenTex,
      emissive: new THREE.Color('#38bdf8'),
      emissiveIntensity: 0.45,
      roughness: 0.2
    });
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.58, 0.34), screenMat);
    screen.position.set(mx, 1.12, 0.11);
    screen.rotation.y = Math.PI;
    deskGroup.add(screen);
    monitors.push(screenMat);
  }

  const kb = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.025, 0.15),
    new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.5 })
  );
  kb.position.set(0, 0.818, -0.14);
  deskGroup.add(kb);

  // Desk mug (hides automatically when character lifts handMug to drink!)
  const deskMug = new THREE.Mesh(
    new THREE.CylinderGeometry(0.045, 0.04, 0.1, 10),
    new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.35 })
  );
  deskMug.position.set(deskW / 2 - 0.24, 0.855, -0.16);
  deskMug.castShadow = true;
  deskGroup.add(deskMug);

  // Role-specific desk props
  if (id === 'andi') {
    // Concrete test cylinder specimen
    const sample = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.06, 0.14, 12),
      new THREE.MeshStandardMaterial({ color: '#94a3b8', roughness: 0.9 })
    );
    sample.position.set(-0.6, 0.87, 0.15);
    sample.castShadow = true;
    deskGroup.add(sample);
  } else if (id === 'maya') {
    // Stack of tender/RAB binders
    const binder1 = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.045, 0.32),
      new THREE.MeshStandardMaterial({ color: '#7c3f7c', roughness: 0.6 })
    );
    binder1.position.set(-0.56, 0.83, 0.08);
    const binder2 = new THREE.Mesh(
      new THREE.BoxGeometry(0.23, 0.04, 0.31),
      new THREE.MeshStandardMaterial({ color: '#e5b85c', roughness: 0.6 })
    );
    binder2.position.set(-0.55, 0.875, 0.08);
    binder2.rotation.y = 0.14;
    deskGroup.add(binder1, binder2);
  } else if (id === 'fajar') {
    // Calibration dial manometer stand
    const gaugeBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.07, 0.08, 0.04, 10),
      metalMat
    );
    gaugeBase.position.set(-0.58, 0.825, 0.14);
    const gaugeDial = new THREE.Mesh(
      new THREE.CylinderGeometry(0.065, 0.065, 0.03, 14),
      new THREE.MeshStandardMaterial({ color: '#eab308', metalness: 0.4, roughness: 0.3 })
    );
    gaugeDial.rotation.x = Math.PI / 2;
    gaugeDial.position.set(-0.58, 0.91, 0.14);
    deskGroup.add(gaugeBase, gaugeDial);
  }

  // Swivel Office Chair (seat + backrest rotate subtly with character chairSwivel!)
  const chairBaseGroup = new THREE.Group();
  chairBaseGroup.position.set(0, 0, -0.78);
  const chairMat = new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.65 });

  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.42, 8), metalMat);
  post.position.y = 0.23;
  chairBaseGroup.add(post);

  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.05, 6), metalMat);
  base.position.y = 0.04;
  chairBaseGroup.add(base);

  const chairSwivelPivot = new THREE.Group();
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.09, 0.5), chairMat);
  seat.position.y = 0.46;
  seat.castShadow = true;
  chairSwivelPivot.add(seat);

  const backrest = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.56, 0.08), chairMat);
  backrest.position.set(0, 0.76, -0.22);
  backrest.castShadow = true;
  chairSwivelPivot.add(backrest);

  chairBaseGroup.add(chairSwivelPivot);
  deskGroup.add(chairBaseGroup);

  if (!cfg.isExecutive) {
    const partition = new THREE.Mesh(
      new THREE.BoxGeometry(1.72, 1.16, 0.08),
      new THREE.MeshStandardMaterial({ color: '#e7dfd2', roughness: 0.85 })
    );
    partition.position.set(0, 0.58, 0.48);
    partition.castShadow = true;
    partition.receiveShadow = true;
    deskGroup.add(partition);

    const trim = new THREE.Mesh(
      new THREE.BoxGeometry(1.75, 0.06, 0.1),
      new THREE.MeshStandardMaterial({ color: '#b58456', roughness: 0.6 })
    );
    trim.position.set(0, 1.17, 0.48);
    deskGroup.add(trim);
  }

  station.add(deskGroup);

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.75, 0.94, 32),
    new THREE.MeshBasicMaterial({
      color: '#ef4444',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.75
    })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.set(cfg.chairOffset.x, 0.045, cfg.chairOffset.z);
  ring.visible = false;
  station.add(ring);

  return { station, monitors, ring, deskMug, chairSwivelPivot };
}

function createAgentCharacter(cfg) {
  const isFemale = cfg.gender === 'female';
  const wearsTrousers = !isFemale || cfg.hairStyle === 'bob'; // Maya wears tailored women's office trousers
  const root = new THREE.Group();
  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  const skinMat = new THREE.MeshStandardMaterial({ color: cfg.skinColor, roughness: 0.62 });
  const shirtMat = new THREE.MeshStandardMaterial({ color: cfg.shirtColor, roughness: 0.58 });
  const hairMat = new THREE.MeshStandardMaterial({ color: cfg.hairColor, roughness: 0.75 });
  const shoeMat = new THREE.MeshStandardMaterial({ color: cfg.shoeColor || '#2c221e', roughness: 0.5 });

  // Hip-pivoted Legs + Shoes
  const hipHalfW = isFemale ? 0.072 : 0.105;
  const leftLeg = new THREE.Group();
  leftLeg.position.set(-hipHalfW, 0.44, 0);
  const rightLeg = new THREE.Group();
  rightLeg.position.set(hipHalfW, 0.44, 0);

  if (isFemale && !wearsTrousers) {
    const lowerLegMat =
      cfg.hairStyle === 'hijab'
        ? new THREE.MeshStandardMaterial({ color: '#1d3f42', roughness: 0.75 })
        : skinMat;
    const calfGeo = new THREE.CylinderGeometry(0.048, 0.038, 0.37, 10);

    for (const legGroup of [leftLeg, rightLeg]) {
      const calf = new THREE.Mesh(calfGeo, lowerLegMat);
      calf.position.y = -0.19;
      calf.castShadow = true;
      legGroup.add(calf);

      const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.092, 0.052, 0.155), shoeMat);
      shoe.position.set(0, -0.395, 0.025);
      shoe.castShadow = true;
      legGroup.add(shoe);

      if (cfg.hairStyle !== 'hijab') {
        const heel = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.045, 0.035), shoeMat);
        heel.position.set(0, -0.4, -0.035);
        legGroup.add(heel);
      }
    }
  } else if (isFemale && wearsTrousers) {
    // Maya's tailored slim women's ankle trousers + flats
    const fPantsMat = new THREE.MeshStandardMaterial({ color: cfg.pantsColor || '#28334a', roughness: 0.72 });
    const slimGeo = new THREE.CylinderGeometry(0.058, 0.046, 0.38, 10);
    for (const legGroup of [leftLeg, rightLeg]) {
      const pant = new THREE.Mesh(slimGeo, fPantsMat);
      pant.position.y = -0.19;
      pant.castShadow = true;
      legGroup.add(pant);

      const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.092, 0.052, 0.158), shoeMat);
      shoe.position.set(0, -0.395, 0.025);
      shoe.castShadow = true;
      legGroup.add(shoe);
    }
  } else {
    const pantsMat = new THREE.MeshStandardMaterial({ color: cfg.pantsColor || '#273449', roughness: 0.78 });
    const pantGeo = new THREE.BoxGeometry(0.138, 0.38, 0.138);

    for (const legGroup of [leftLeg, rightLeg]) {
      const trouser = new THREE.Mesh(pantGeo, pantsMat);
      trouser.position.y = -0.19;
      trouser.castShadow = true;
      legGroup.add(trouser);

      const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.138, 0.062, 0.19), shoeMat);
      shoe.position.set(0, -0.395, 0.03);
      shoe.castShadow = true;
      legGroup.add(shoe);
    }
  }

  bodyPivot.add(leftLeg, rightLeg);

  const torsoGroup = new THREE.Group();
  torsoGroup.position.y = 0.45;
  bodyPivot.add(torsoGroup);

  let skirt = null;

  if (isFemale) {
    const blouseMat = new THREE.MeshStandardMaterial({ color: cfg.blouseColor || '#fff9f5', roughness: 0.6 });

    if (!wearsTrousers) {
      const skirtMat = new THREE.MeshStandardMaterial({ color: cfg.skirtColor || '#2d3a54', roughness: 0.72 });
      const isLongSkirt = cfg.hairStyle === 'hijab';
      const skirtH = isLongSkirt ? 0.34 : 0.25;
      skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.138, 0.238, skirtH, 14), skirtMat);
      skirt.scale.set(1.04, 1, 0.82);
      skirt.position.set(0, isLongSkirt ? -0.13 : -0.085, 0);
      skirt.castShadow = true;
      torsoGroup.add(skirt);
    } else {
      // Tailored hip block for Maya's office slacks
      const hipMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.135, 0.155, 0.12, 12),
        new THREE.MeshStandardMaterial({ color: cfg.pantsColor || '#28334a', roughness: 0.72 })
      );
      hipMesh.scale.set(1.04, 1, 0.76);
      hipMesh.position.y = -0.02;
      torsoGroup.add(hipMesh);
    }

    const blazer = new THREE.Mesh(new THREE.CylinderGeometry(0.168, 0.132, 0.42, 12), shirtMat);
    blazer.scale.set(1.05, 1, 0.72);
    blazer.position.y = 0.22;
    blazer.castShadow = true;
    torsoGroup.add(blazer);

    const bust = new THREE.Mesh(new THREE.SphereGeometry(0.115, 12, 10), shirtMat);
    bust.scale.set(1.22, 0.72, 0.68);
    bust.position.set(0, 0.27, 0.068);
    torsoGroup.add(bust);

    const blouse = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.22, 0.03), blouseMat);
    blouse.position.set(0, 0.3, 0.115);
    torsoGroup.add(blouse);

    if (cfg.hairStyle === 'hijab') {
      const hijabMat = new THREE.MeshStandardMaterial({ color: cfg.hijabColor || '#f3dec7', roughness: 0.68 });
      const shawl = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.205, 0.16, 14), hijabMat);
      shawl.scale.set(1.06, 1, 0.76);
      shawl.position.set(0, 0.39, 0.015);
      shawl.castShadow = true;
      torsoGroup.add(shawl);
    } else {
      const pendant = new THREE.Mesh(
        new THREE.SphereGeometry(0.018, 8, 8),
        new THREE.MeshStandardMaterial({ color: '#f5c451', metalness: 0.6, roughness: 0.3 })
      );
      pendant.position.set(0, 0.33, 0.132);
      torsoGroup.add(pendant);
    }
  } else {
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.43, 0.48, 0.24), shirtMat);
    torso.position.y = 0.24;
    torso.castShadow = true;
    torsoGroup.add(torso);

    const belt = new THREE.Mesh(
      new THREE.BoxGeometry(0.435, 0.045, 0.245),
      new THREE.MeshStandardMaterial({ color: '#1f1916', roughness: 0.5 })
    );
    belt.position.y = 0.015;
    torsoGroup.add(belt);

    const collar = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.07, 0.246),
      new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.5 })
    );
    collar.position.set(0, 0.455, 0.005);
    torsoGroup.add(collar);

    if (cfg.isExecutive) {
      const tie = new THREE.Mesh(
        new THREE.BoxGeometry(0.058, 0.27, 0.03),
        new THREE.MeshStandardMaterial({ color: '#e5b85c', roughness: 0.4 })
      );
      tie.position.set(0, 0.28, 0.13);
      torsoGroup.add(tie);
    }

    if (cfg.hasLanyard) {
      // WHM Blue lanyard + ID card badge for Fajar
      const strapMat = new THREE.MeshStandardMaterial({ color: '#1c57a5', roughness: 0.5 });
      const sL = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.2, 0.02), strapMat);
      sL.position.set(-0.045, 0.36, 0.125);
      sL.rotation.z = 0.22;
      const sR = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.2, 0.02), strapMat);
      sR.position.set(0.045, 0.36, 0.125);
      sR.rotation.z = -0.22;
      const badge = new THREE.Mesh(
        new THREE.BoxGeometry(0.075, 0.1, 0.02),
        new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.3 })
      );
      badge.position.set(0, 0.23, 0.128);
      torsoGroup.add(sL, sR, badge);
    }
  }

  // Neck
  const neck = new THREE.Mesh(
    new THREE.CylinderGeometry(isFemale ? 0.048 : 0.062, isFemale ? 0.054 : 0.068, 0.11, 10),
    skinMat
  );
  neck.position.y = 0.93;
  bodyPivot.add(neck);

  // Arms + Hands + Interactive Micro-Action Props
  const armW = isFemale ? 0.088 : 0.115;
  const armLen = isFemale ? 0.34 : 0.36;
  const shoulderX = isFemale ? 0.215 : 0.275;
  const shoulderY = isFemale ? 0.85 : 0.89;

  const armGeo = new THREE.BoxGeometry(armW, armLen, armW);
  armGeo.translate(0, -armLen * 0.45, 0);

  const leftArm = new THREE.Mesh(armGeo, shirtMat);
  leftArm.position.set(-shoulderX, shoulderY, 0);
  leftArm.castShadow = true;
  bodyPivot.add(leftArm);

  const rightArm = new THREE.Mesh(armGeo, shirtMat);
  rightArm.position.set(shoulderX, shoulderY, 0);
  rightArm.castShadow = true;
  bodyPivot.add(rightArm);

  const handGeo = new THREE.SphereGeometry(isFemale ? 0.042 : 0.05, 8, 8);
  const leftHand = new THREE.Mesh(handGeo, skinMat);
  leftHand.position.set(0, -armLen * 0.92, 0);
  leftArm.add(leftHand);

  const rightHand = new THREE.Mesh(handGeo, skinMat);
  rightHand.position.set(0, -armLen * 0.92, 0);
  rightArm.add(rightHand);

  // Prop 1: Proposal folder carried during handoff
  const folder = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.038, 0.3),
    new THREE.MeshStandardMaterial({
      color: '#fffbeb',
      emissive: '#fbbf24',
      emissiveIntensity: 0.25,
      roughness: 0.4
    })
  );
  folder.position.set(0, -0.32, 0.14);
  folder.visible = false;
  rightArm.add(folder);

  // Prop 2: Coffee mug in right hand (for sip_coffee & pantry break)
  const handMug = new THREE.Mesh(
    new THREE.CylinderGeometry(0.042, 0.036, 0.095, 10),
    new THREE.MeshStandardMaterial({ color: '#fff8eb', roughness: 0.35 })
  );
  handMug.position.set(-0.03, -armLen * 0.95, 0.06);
  handMug.rotation.x = Math.PI / 2;
  handMug.visible = false;
  rightArm.add(handMug);

  // Prop 3: Smartphone in left hand (for phone_call)
  const handPhone = new THREE.Mesh(
    new THREE.BoxGeometry(0.055, 0.11, 0.016),
    new THREE.MeshStandardMaterial({ color: '#0f172a', emissive: '#38bdf8', emissiveIntensity: 0.2 })
  );
  handPhone.position.set(0.03, -armLen * 0.95, 0.04);
  handPhone.visible = false;
  leftArm.add(handPhone);

  // Prop 4: Spec Clipboard / RAB Pad in left hand (for read_clipboard & lab inspection)
  const handPad = new THREE.Mesh(
    new THREE.BoxGeometry(0.2, 0.26, 0.02),
    new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.5 })
  );
  handPad.position.set(0.08, -armLen * 0.92, 0.11);
  handPad.rotation.x = -0.6;
  handPad.visible = false;
  leftArm.add(handPad);

  // Head & Face
  const headGroup = new THREE.Group();
  headGroup.position.y = isFemale ? 1.11 : 1.14;

  let ponytailPivot = null;

  if (isFemale) {
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.182, 18, 16), skinMat);
    head.scale.set(0.95, 1.0, 0.92);
    head.castShadow = true;
    headGroup.add(head);

    const eyeMat = new THREE.MeshBasicMaterial({ color: '#111827' });
    const sparkMat = new THREE.MeshBasicMaterial({ color: '#ffffff' });
    const blushMat = new THREE.MeshBasicMaterial({ color: '#f4979c', transparent: true, opacity: 0.55 });

    for (const side of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.024, 8, 8), eyeMat);
      eye.scale.set(0.9, 1.15, 0.5);
      eye.position.set(side * 0.068, 0.012, 0.158);
      headGroup.add(eye);

      const spark = new THREE.Mesh(new THREE.SphereGeometry(0.008, 6, 6), sparkMat);
      spark.position.set(side * 0.073, 0.022, 0.168);
      headGroup.add(spark);

      const lash = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.011, 0.015), eyeMat);
      lash.position.set(side * 0.072, 0.038, 0.16);
      lash.rotation.z = side * -0.18;
      headGroup.add(lash);

      const brow = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.008, 0.012), hairMat);
      brow.position.set(side * 0.068, 0.064, 0.156);
      brow.rotation.z = side * -0.08;
      headGroup.add(brow);

      const blush = new THREE.Mesh(new THREE.CircleGeometry(0.026, 10), blushMat);
      blush.position.set(side * 0.095, -0.028, 0.158);
      blush.rotation.y = side * 0.32;
      headGroup.add(blush);
    }

    const lips = new THREE.Mesh(
      new THREE.BoxGeometry(0.048, 0.016, 0.015),
      new THREE.MeshBasicMaterial({ color: '#d65a68' })
    );
    lips.position.set(0, -0.062, 0.162);
    headGroup.add(lips);

    if (cfg.hasGlasses) {
      // Chic thin glasses for Maya
      const fGlassMat = new THREE.MeshStandardMaterial({ color: '#4a2545', metalness: 0.4, roughness: 0.3 });
      const rimL = new THREE.Mesh(new THREE.BoxGeometry(0.098, 0.068, 0.015), fGlassMat);
      rimL.position.set(-0.068, 0.014, 0.168);
      const rimR = new THREE.Mesh(new THREE.BoxGeometry(0.098, 0.068, 0.015), fGlassMat);
      rimR.position.set(0.068, 0.014, 0.168);
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.014, 0.015), fGlassMat);
      bridge.position.set(0, 0.02, 0.168);
      headGroup.add(rimL, rimR, bridge);
    }

    if (cfg.hairStyle === 'hijab') {
      const hijabMat = new THREE.MeshStandardMaterial({ color: cfg.hijabColor || '#f3dec7', roughness: 0.68 });
      const innerBand = new THREE.Mesh(
        new THREE.CylinderGeometry(0.165, 0.165, 0.05, 14),
        new THREE.MeshStandardMaterial({ color: '#d6bfa6', roughness: 0.8 })
      );
      innerBand.rotation.x = 0.25;
      innerBand.position.set(0, 0.09, 0.025);
      headGroup.add(innerBand);

      const scarfHood = new THREE.Mesh(new THREE.SphereGeometry(0.202, 18, 16), hijabMat);
      scarfHood.scale.set(0.99, 1.04, 1.02);
      scarfHood.position.set(0, 0.012, -0.024);
      scarfHood.castShadow = true;
      headGroup.add(scarfHood);

      const backBun = new THREE.Mesh(new THREE.SphereGeometry(0.105, 12, 10), hijabMat);
      backBun.position.set(0, -0.01, -0.18);
      backBun.castShadow = true;
      headGroup.add(backBun);

      for (const side of [-1, 1]) {
        const cheekFold = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.22, 0.16), hijabMat);
        cheekFold.position.set(side * 0.155, -0.04, 0.02);
        cheekFold.rotation.z = side * 0.12;
        headGroup.add(cheekFold);
      }
    } else if (cfg.hairStyle === 'bob') {
      // Maya: Sleek chin-length bob haircut with neat side-swept fringe
      const bobCrown = new THREE.Mesh(new THREE.SphereGeometry(0.2, 18, 14), hairMat);
      bobCrown.scale.set(1.03, 1.02, 1.03);
      bobCrown.position.set(0, 0.032, -0.028);
      bobCrown.castShadow = true;
      headGroup.add(bobCrown);

      const bobBack = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.195, 0.24, 14, 1, false, Math.PI * 0.65, Math.PI * 1.7), hairMat);
      bobBack.position.set(0, -0.045, -0.02);
      bobBack.castShadow = true;
      headGroup.add(bobBack);

      const fringe = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.065, 0.07), hairMat);
      fringe.position.set(0.03, 0.12, 0.13);
      fringe.rotation.z = -0.12;
      headGroup.add(fringe);

      for (const side of [-1, 1]) {
        const bobSide = new THREE.Mesh(new THREE.BoxGeometry(0.058, 0.23, 0.15), hairMat);
        bobSide.position.set(side * 0.168, -0.04, 0.02);
        bobSide.rotation.z = side * -0.06;
        headGroup.add(bobSide);
      }
    } else {
      // Dina: Long hair + swept bangs + swaying ponytail
      const crown = new THREE.Mesh(new THREE.SphereGeometry(0.198, 18, 14), hairMat);
      crown.scale.set(1.02, 1.04, 1.04);
      crown.position.set(0, 0.028, -0.032);
      crown.castShadow = true;
      headGroup.add(crown);

      const bangLeft = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.075, 0.08), hairMat);
      bangLeft.position.set(-0.045, 0.115, 0.13);
      bangLeft.rotation.z = 0.16;
      headGroup.add(bangLeft);

      const bangRight = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.065, 0.075), hairMat);
      bangRight.position.set(0.095, 0.11, 0.125);
      bangRight.rotation.z = -0.22;
      headGroup.add(bangRight);

      const earringMat = new THREE.MeshStandardMaterial({ color: '#facc15', metalness: 0.65, roughness: 0.25 });
      for (const side of [-1, 1]) {
        const sideLock = new THREE.Mesh(new THREE.BoxGeometry(0.062, 0.27, 0.095), hairMat);
        sideLock.position.set(side * 0.168, -0.055, 0.045);
        sideLock.rotation.z = side * 0.08;
        sideLock.castShadow = true;
        headGroup.add(sideLock);

        const earring = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 8), earringMat);
        earring.position.set(side * 0.178, -0.03, 0.01);
        headGroup.add(earring);
      }

      ponytailPivot = new THREE.Group();
      ponytailPivot.position.set(0, 0.055, -0.19);

      const scrunchie = new THREE.Mesh(
        new THREE.TorusGeometry(0.048, 0.018, 8, 14),
        new THREE.MeshStandardMaterial({ color: cfg.shirtColor, roughness: 0.5 })
      );
      ponytailPivot.add(scrunchie);

      const tailUpper = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.085, 0.22, 10), hairMat);
      tailUpper.position.set(0, -0.1, -0.05);
      tailUpper.rotation.x = 0.35;
      tailUpper.castShadow = true;
      ponytailPivot.add(tailUpper);

      const tailLower = new THREE.Mesh(new THREE.ConeGeometry(0.082, 0.24, 10), hairMat);
      tailLower.position.set(0, -0.27, -0.09);
      tailLower.rotation.x = Math.PI - 0.18;
      tailLower.castShadow = true;
      ponytailPivot.add(tailLower);

      headGroup.add(ponytailPivot);
    }
  } else {
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.33, 0.34, 0.32), skinMat);
    head.castShadow = true;
    headGroup.add(head);

    const hairTop = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.12, 0.35), hairMat);
    hairTop.position.y = 0.145;
    headGroup.add(hairTop);

    const hairBack = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.25, 0.09), hairMat);
    hairBack.position.set(0, 0.025, -0.14);
    headGroup.add(hairBack);

    for (const side of [-1, 1]) {
      const sideburn = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.14, 0.12), hairMat);
      sideburn.position.set(side * 0.165, 0.05, -0.02);
      headGroup.add(sideburn);
    }

    if (cfg.hairStyle === 'quiff') {
      const quiff = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.09, 0.12), hairMat);
      quiff.position.set(0.02, 0.19, 0.13);
      quiff.rotation.x = -0.25;
      quiff.rotation.z = -0.08;
      headGroup.add(quiff);
    } else if (cfg.hairStyle === 'side_part') {
      const part = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.06, 0.1), hairMat);
      part.position.set(0.05, 0.175, 0.13);
      part.rotation.z = -0.1;
      headGroup.add(part);
    } else if (cfg.hairStyle === 'parted_wave') {
      // Fajar's center-parted wavy bangs
      const waveL = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.075, 0.1), hairMat);
      waveL.position.set(-0.085, 0.16, 0.13);
      waveL.rotation.z = 0.24;
      const waveR = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.075, 0.1), hairMat);
      waveR.position.set(0.085, 0.16, 0.13);
      waveR.rotation.z = -0.24;
      headGroup.add(waveL, waveR);
    }

    const eyeMat = new THREE.MeshBasicMaterial({ color: '#111827' });
    for (const side of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.05, 0.02), eyeMat);
      eye.position.set(side * 0.075, 0.01, 0.165);
      headGroup.add(eye);

      const brow = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.018, 0.02), hairMat);
      brow.position.set(side * 0.075, 0.062, 0.166);
      headGroup.add(brow);
    }

    if (cfg.hasGlasses) {
      const glassMat = new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.3 });
      const rimL = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.08, 0.02), glassMat);
      rimL.position.set(-0.075, 0.01, 0.172);
      const rimR = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.08, 0.02), glassMat);
      rimR.position.set(0.075, 0.01, 0.172);
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.02, 0.02), glassMat);
      bridge.position.set(0, 0.02, 0.172);
      headGroup.add(rimL, rimR, bridge);
    }
  }

  bodyPivot.add(headGroup);

  return {
    isFemale,
    root,
    bodyPivot,
    torsoGroup,
    skirt,
    ponytailPivot,
    headGroup,
    leftArm,
    rightArm,
    leftLeg,
    rightLeg,
    folder,
    handMug,
    handPhone,
    handPad
  };
}

export class OfficeScene {
  constructor(canvas, onProjectAgents) {
    this.canvas = canvas;
    this.onProjectAgents = onProjectAgents;
    this.clock = new THREE.Clock();
    this.agentEntities = new Map();
    this.cameraResetLerp = null;
    this.nextAmbientStrollCheck = 5.5;

    this._initRenderer();
    this._initScene();
    this._buildRoom();
    this._buildAgents();
    this._bindResize();
    this._isPaused = false;
    this._rafId = null;
    this._animate();
  }

  _initRenderer() {
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
  }

  _initScene() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#ece5d8');

    const aspect = window.innerWidth / window.innerHeight;
    this.camera = new THREE.PerspectiveCamera(28, aspect, 0.5, 130);
    this.camera.position.copy(DEFAULT_CAM_POS);

    this.controls = new OrbitControls(this.camera, this.canvas);
    this.controls.target.copy(DEFAULT_TARGET);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.07;
    this.controls.minDistance = 9.0;
    this.controls.maxDistance = 36;
    this.controls.maxPolarAngle = Math.PI / 2.22;
    this.controls.minPolarAngle = 0.32;
    this.controls.update();

    const hemi = new THREE.HemisphereLight('#fffdf6', '#c6a47c', 1.15);
    this.scene.add(hemi);

    const sun = new THREE.DirectionalLight('#fff6e5', 1.55);
    sun.position.set(13, 21, 12);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.near = 2;
    sun.shadow.camera.far = 55;
    sun.shadow.camera.left = -12;
    sun.shadow.camera.right = 12;
    sun.shadow.camera.top = 12;
    sun.shadow.camera.bottom = -12;
    sun.shadow.bias = -0.0005;
    this.scene.add(sun);

    const fill = new THREE.DirectionalLight('#d8e8ff', 0.45);
    fill.position.set(-12, 9, -8);
    this.scene.add(fill);
  }

  _buildRoom() {
    const roomW = 16.0;
    const roomD = 13.6;

    const floorTex = createWoodFloorTexture();
    const floorTopMat = new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.72 });
    const slabSideMat = new THREE.MeshStandardMaterial({ color: '#b7895b', roughness: 0.78 });
    const floor = new THREE.Mesh(
      new THREE.BoxGeometry(roomW, 0.45, roomD),
      [slabSideMat, slabSideMat, floorTopMat, slabSideMat, slabSideMat, slabSideMat]
    );
    floor.position.y = -0.225;
    floor.receiveShadow = true;
    this.scene.add(floor);

    const wallMat = new THREE.MeshStandardMaterial({ color: '#f7f1e5', roughness: 0.88 });
    const wallH = 3.7;

    const backWall = new THREE.Mesh(new THREE.BoxGeometry(roomW, wallH, 0.25), wallMat);
    backWall.position.set(0, wallH / 2, -roomD / 2 + 0.125);
    backWall.receiveShadow = true;
    backWall.castShadow = true;
    this.scene.add(backWall);

    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.25, wallH, roomD), wallMat);
    leftWall.position.set(-roomW / 2 + 0.125, wallH / 2, 0);
    leftWall.receiveShadow = true;
    leftWall.castShadow = true;
    this.scene.add(leftWall);

    const trimMat = new THREE.MeshStandardMaterial({ color: '#b48354', roughness: 0.65 });
    const trimBack = new THREE.Mesh(new THREE.BoxGeometry(roomW - 0.25, 0.16, 0.08), trimMat);
    trimBack.position.set(0.125, 0.08, -roomD / 2 + 0.27);
    this.scene.add(trimBack);

    const trimLeft = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.16, roomD - 0.25), trimMat);
    trimLeft.position.set(-roomW / 2 + 0.27, 0.08, 0.125);
    this.scene.add(trimLeft);

    // Official WHM Company Logo Plaque on Back Wall
    const frameMat = new THREE.MeshStandardMaterial({ color: '#d9a441', roughness: 0.38, metalness: 0.35 });
    const signBoard = new THREE.Mesh(
      new THREE.BoxGeometry(5.2, 1.58, 0.11),
      [
        frameMat,
        frameMat,
        frameMat,
        frameMat,
        new THREE.MeshStandardMaterial({ map: createWallSignTexture(), roughness: 0.3 }),
        new THREE.MeshStandardMaterial({ color: '#1b365d', roughness: 0.6 })
      ]
    );
    signBoard.position.set(0, 2.48, -roomD / 2 + 0.32);
    signBoard.castShadow = true;
    this.scene.add(signBoard);

    // Strategy Whiteboard on Back-Left Wall
    const wbFrame = new THREE.Mesh(
      new THREE.BoxGeometry(2.35, 1.38, 0.08),
      new THREE.MeshStandardMaterial({ color: '#64748b', roughness: 0.4 })
    );
    wbFrame.position.set(-3.3, 2.05, -roomD / 2 + 0.29);
    const wbSurface = new THREE.Mesh(
      new THREE.PlaneGeometry(2.22, 1.26),
      new THREE.MeshStandardMaterial({ map: createWhiteboardTexture(), roughness: 0.35 })
    );
    wbSurface.position.set(-3.3, 2.05, -roomD / 2 + 0.34);
    this.scene.add(wbFrame, wbSurface);

    // Coffee & Water Dispenser Pantry on Back-Right Wall
    const pantryCounter = new THREE.Mesh(
      new THREE.BoxGeometry(1.75, 0.86, 0.65),
      new THREE.MeshStandardMaterial({ color: '#b88656', roughness: 0.65 })
    );
    pantryCounter.position.set(3.45, 0.43, -roomD / 2 + 0.62);
    pantryCounter.castShadow = true;
    pantryCounter.receiveShadow = true;
    this.scene.add(pantryCounter);

    const coffeeMaker = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.44, 0.34),
      new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.35, metalness: 0.3 })
    );
    coffeeMaker.position.set(3.12, 1.08, -roomD / 2 + 0.6);
    coffeeMaker.castShadow = true;
    this.scene.add(coffeeMaker);

    const waterBase = new THREE.Mesh(
      new THREE.BoxGeometry(0.36, 0.88, 0.36),
      new THREE.MeshStandardMaterial({ color: '#f1f5f9', roughness: 0.4 })
    );
    waterBase.position.set(4.65, 0.44, -roomD / 2 + 0.55);
    const waterBottle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.15, 0.15, 0.42, 14),
      new THREE.MeshStandardMaterial({ color: '#38bdf8', transparent: true, opacity: 0.72, roughness: 0.15 })
    );
    waterBottle.position.set(4.65, 1.09, -roomD / 2 + 0.55);
    this.scene.add(waterBase, waterBottle);

    // Front-Center WHM Civil Lab Equipment Showcase Rack (Mini CTM 2000kN + Brass Sieves + Concrete Cylinders)
    const labBench = new THREE.Mesh(
      new THREE.BoxGeometry(2.3, 0.72, 0.72),
      new THREE.MeshStandardMaterial({ color: '#9e6b43', roughness: 0.6 })
    );
    labBench.position.set(0, 0.36, 5.25);
    labBench.castShadow = true;
    labBench.receiveShadow = true;
    this.scene.add(labBench);

    // Mini Blue WHM Compression Testing Machine (CTM)
    const ctmMat = new THREE.MeshStandardMaterial({ color: '#1c57a5', roughness: 0.4, metalness: 0.3 });
    const ctmFrame = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.68, 0.34), ctmMat);
    ctmFrame.position.set(-0.55, 1.06, 5.25);
    ctmFrame.castShadow = true;
    this.scene.add(ctmFrame);

    // Golden Brass Sieve Shaker stack
    const brassMat = new THREE.MeshStandardMaterial({ color: '#d9a441', metalness: 0.55, roughness: 0.32 });
    for (let s = 0; s < 4; s++) {
      const sieve = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.07, 16), brassMat);
      sieve.position.set(0.12, 0.76 + s * 0.08, 5.25);
      sieve.castShadow = true;
      this.scene.add(sieve);
    }

    // Concrete cylinders
    const cylMat = new THREE.MeshStandardMaterial({ color: '#94a3b8', roughness: 0.88 });
    for (const cx of [0.62, 0.82]) {
      const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.2, 12), cylMat);
      cyl.position.set(cx, 0.82, 5.25);
      cyl.castShadow = true;
      this.scene.add(cyl);
    }

    // Two sunlit windows on left wall
    for (const wz of [-2.4, 2.2]) {
      const winFrame = new THREE.Mesh(
        new THREE.BoxGeometry(0.12, 1.75, 2.45),
        new THREE.MeshStandardMaterial({ color: '#b48354', roughness: 0.6 })
      );
      winFrame.position.set(-roomW / 2 + 0.26, 2.05, wz);
      const winGlass = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 1.54, 2.24),
        new THREE.MeshStandardMaterial({
          color: '#dbeeff',
          emissive: '#bae6fd',
          emissiveIntensity: 0.4,
          roughness: 0.15
        })
      );
      winGlass.position.set(-roomW / 2 + 0.26, 2.05, wz);
      this.scene.add(winFrame, winGlass);
    }

    // Center Lounge Rug with WHM Oval Logo + Round Collaboration Table
    const hubRug = new THREE.Mesh(
      new THREE.CylinderGeometry(1.45, 1.45, 0.03, 36),
      new THREE.MeshStandardMaterial({ map: createCenterRugTexture(), roughness: 0.92 })
    );
    hubRug.position.set(0, 0.016, 0.65);
    hubRug.receiveShadow = true;
    this.scene.add(hubRug);

    const coffeeTable = new THREE.Mesh(
      new THREE.CylinderGeometry(0.62, 0.62, 0.07, 20),
      new THREE.MeshStandardMaterial({ color: '#c48f5c', roughness: 0.55 })
    );
    coffeeTable.position.set(0, 0.44, 0.65);
    coffeeTable.castShadow = true;
    coffeeTable.receiveShadow = true;
    this.scene.add(coffeeTable);

    const tableBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.24, 0.42, 10),
      new THREE.MeshStandardMaterial({ color: '#394657', roughness: 0.45 })
    );
    tableBase.position.set(0, 0.21, 0.65);
    this.scene.add(tableBase);

    // Corner Potted Plants
    const plantSpots = [
      [-6.9, -5.8, 1.25],
      [6.9, -5.8, 1.25],
      [-6.9, 5.8, 1.1],
      [6.9, 5.8, 1.15]
    ];
    for (const [px, pz, sc] of plantSpots) {
      const plant = createPottedPlant(sc);
      plant.position.set(px, 0, pz);
      this.scene.add(plant);
    }
  }

  _buildAgents() {
    const ids = Object.keys(AGENT_CONFIG);
    ids.forEach((id, index) => {
      const cfg = AGENT_CONFIG[id];
      const { station, monitors, ring, deskMug, chairSwivelPivot } = createWorkstation(id, cfg);
      this.scene.add(station);

      const avatar = createAgentCharacter(cfg);
      const seatPos = cfg.home.clone().add(cfg.chairOffset);
      avatar.root.position.copy(seatPos);
      avatar.root.rotation.y = cfg.deskRotation;
      this.scene.add(avatar.root);

      // Initialize every agent with a DIFFERENT starting micro-action & staggered timer!
      const initialAction = MICRO_ACTIONS[index % MICRO_ACTIONS.length];

      this.agentEntities.set(id, {
        id,
        cfg,
        avatar,
        monitors,
        ring,
        deskMug,
        chairSwivelPivot,
        seatPos,
        state: {
          status: 'idle',
          handoff_to: null,
          needs_approval: false
        },
        walkPhase: cfg.seed,
        waypoints: [],
        activeVisitSpot: null,
        // Asynchronous micro-animation state
        microAction: initialAction,
        microTimer: 2.5 + (index * 1.15) % 5.5,
        microProgress: 0,
        // Autonomous ambient stroll state (for idle/done agents)
        ambientStroll: null
      });
    });
  }

  /**
   * Picks a dedicated visitor slot around targetId's desk that is guaranteed
   * NOT to overlap (>= 0.90m separation) with any other agent's current/target spot.
   */
  _claimUniqueVisitorSpot(targetId, visitorId) {
    const destEnt = this.agentEntities.get(targetId);
    if (!destEnt) return null;

    const slots = destEnt.cfg.visitorSlots || [new THREE.Vector3(1.15, 0, 0.35)];
    const occupied = [];
    for (const [otherId, otherEnt] of this.agentEntities.entries()) {
      if (otherId === visitorId) continue;
      const pos =
        otherEnt.waypoints.length > 0
          ? otherEnt.waypoints[otherEnt.waypoints.length - 1]
          : otherEnt.avatar.root.position;
      occupied.push(pos);
    }

    // Deterministic preferred slot index by visitorId, falling back to freest slot
    const agentKeys = Object.keys(AGENT_CONFIG);
    const prefOffset = Math.max(0, agentKeys.indexOf(visitorId)) % slots.length;

    let bestWorldSlot = null;
    let bestMinDist = -1;

    for (let i = 0; i < slots.length; i++) {
      const candidate = destEnt.cfg.home.clone().add(slots[(prefOffset + i) % slots.length]);
      let minDist = Infinity;
      for (const occ of occupied) {
        minDist = Math.min(minDist, candidate.distanceTo(occ));
      }
      if (minDist >= 0.92) {
        return candidate;
      }
      if (minDist > bestMinDist) {
        bestMinDist = minDist;
        bestWorldSlot = candidate;
      }
    }
    return bestWorldSlot;
  }

  _buildCorridorWaypoints(fromPos, toPos, cfg) {
    const crossesWings = Math.abs(fromPos.x - toPos.x) > 3.6;
    if (!crossesWings) return [toPos];
    // Use per-agent corridor Z lane so two agents crossing the room never walk on the same line!
    const wp1 = new THREE.Vector3(Math.sign(fromPos.x || 1) * 1.65, 0, cfg.corridorZ);
    const wp2 = new THREE.Vector3(Math.sign(toPos.x || 1) * 1.65, 0, cfg.corridorZ);
    return [wp1, wp2, toPos];
  }

  updateFromLaporan(laporan) {
    if (!laporan || !Array.isArray(laporan.agents)) return;

    for (const agentData of laporan.agents) {
      const ent = this.agentEntities.get(agentData.id);
      if (!ent) continue;

      const prevStatus = ent.state.status;
      const prevHandoff = ent.state.handoff_to;

      ent.state = {
        status: agentData.status || 'idle',
        handoff_to: agentData.handoff_to || null,
        needs_approval: Boolean(agentData.needs_approval)
      };

      ent.ring.visible = ent.state.needs_approval;

      const emissiveHex =
        ent.state.status === 'working'
          ? '#38bdf8'
          : ent.state.status === 'done'
            ? '#4ade80'
            : ent.state.status === 'waiting_approval'
              ? '#f87171'
              : '#94a3b8';
      for (const m of ent.monitors) {
        m.emissive.set(emissiveHex);
        m.emissiveIntensity = ent.state.status === 'idle' ? 0.15 : 0.48;
      }

      if (ent.state.status === 'handoff' && ent.state.handoff_to) {
        // Cancel any casual stroll immediately
        ent.ambientStroll = null;
        if (prevStatus !== 'handoff' || prevHandoff !== ent.state.handoff_to) {
          const destSpot = this._claimUniqueVisitorSpot(ent.state.handoff_to, ent.id);
          if (destSpot) {
            ent.activeVisitSpot = destSpot;
            ent.waypoints = this._buildCorridorWaypoints(ent.avatar.root.position, destSpot, ent.cfg);
          }
        }
      } else if (ent.state.status === 'working' || ent.state.status === 'waiting_approval') {
        // Must be at own desk
        ent.ambientStroll = null;
        ent.activeVisitSpot = null;
        if (prevStatus === 'handoff' || ent.avatar.root.position.distanceTo(ent.seatPos) > 0.18) {
          ent.waypoints = this._buildCorridorWaypoints(
            ent.avatar.root.position,
            ent.seatPos.clone(),
            ent.cfg
          );
        }
      } else if (prevStatus === 'handoff') {
        ent.activeVisitSpot = null;
        ent.waypoints = this._buildCorridorWaypoints(
          ent.avatar.root.position,
          ent.seatPos.clone(),
          ent.cfg
        );
      }
    }
  }

  /**
   * Selects a fresh micro-action for an agent that is different from their current action
   * and avoids actions currently performed by neighboring agents.
   */
  _pickDistinctMicroAction(ent) {
    const inUse = new Set();
    for (const other of this.agentEntities.values()) {
      if (other.id !== ent.id) inUse.add(other.microAction);
    }

    const candidates = MICRO_ACTIONS.filter((a) => a !== ent.microAction && !inUse.has(a));
    const pool = candidates.length > 0 ? candidates : MICRO_ACTIONS.filter((a) => a !== ent.microAction);
    const chosen = pool[Math.floor(Math.random() * pool.length)];

    ent.microAction = chosen;
    ent.microProgress = 0;
    ent.microTimer = 3.8 + Math.random() * 4.8;
  }

  /**
   * Periodically sends one idle/done agent on a short, natural office stroll
   * (Whiteboard, Coffee Pantry, or WHM Lab Sample Rack) so the office feels alive.
   */
  _maybeTriggerAmbientStroll(dt) {
    this.nextAmbientStrollCheck -= dt;
    if (this.nextAmbientStrollCheck > 0) return;
    this.nextAmbientStrollCheck = 5.5 + Math.random() * 4.5;

    let activeStrollers = 0;
    const eligible = [];
    for (const ent of this.agentEntities.values()) {
      if (ent.ambientStroll) activeStrollers++;
      else if (
        (ent.state.status === 'done' || ent.state.status === 'idle') &&
        !ent.state.needs_approval &&
        ent.waypoints.length === 0 &&
        ent.avatar.root.position.distanceTo(ent.seatPos) < 0.2
      ) {
        eligible.push(ent);
      }
    }

    if (activeStrollers >= 2 || eligible.length === 0) return;

    const chosenEnt = eligible[Math.floor(Math.random() * eligible.length)];
    const zone = AMBIENT_ZONES[Math.floor(Math.random() * AMBIENT_ZONES.length)];

    // Pick a free slot at that zone
    let chosenSlot = null;
    for (const slot of zone.slots) {
      let clear = true;
      for (const other of this.agentEntities.values()) {
        if (other.id === chosenEnt.id) continue;
        const target =
          other.waypoints.length > 0
            ? other.waypoints[other.waypoints.length - 1]
            : other.avatar.root.position;
        if (target.distanceTo(slot) < 0.9) {
          clear = false;
          break;
        }
      }
      if (clear) {
        chosenSlot = slot.clone();
        break;
      }
    }

    if (!chosenSlot) return;

    chosenEnt.ambientStroll = {
      zone,
      dwellTimer: 5.0 + Math.random() * 3.0,
      returning: false
    };
    chosenEnt.waypoints = this._buildCorridorWaypoints(
      chosenEnt.avatar.root.position,
      chosenSlot,
      chosenEnt.cfg
    );
  }

  /**
   * Computes personal-space repulsion so two walking avatars NEVER merge/clip into each other
   * or walk through desks / the center lounge table.
   */
  _computeAvoidanceVector(ent) {
    const pos = ent.avatar.root.position;
    const push = new THREE.Vector3();

    // 1. Repel from all other agents (personal space >= 1.05m)
    for (const other of this.agentEntities.values()) {
      if (other.id === ent.id) continue;
      const diff = new THREE.Vector3().subVectors(pos, other.avatar.root.position);
      diff.y = 0;
      const d = diff.length();
      if (d > 0.001 && d < 1.08) {
        diff.normalize().multiplyScalar(((1.08 - d) / 1.08) * 1.85);
        push.add(diff);
      } else if (d <= 0.001) {
        push.x += Math.sin(ent.cfg.seed) * 0.5;
        push.z += Math.cos(ent.cfg.seed) * 0.5;
      }
    }

    // 2. Repel from center collaboration table (0, 0, 0.65)
    const toCenter = new THREE.Vector3(pos.x, 0, pos.z - 0.65);
    const cd = toCenter.length();
    if (cd > 0.01 && cd < 1.05) {
      push.add(toCenter.normalize().multiplyScalar((1.05 - cd) * 1.6));
    }

    // 3. Repel from other agents' desk footprints
    for (const [deskId, deskCfg] of Object.entries(AGENT_CONFIG)) {
      if (deskId === ent.id && ent.waypoints.length === 1 && ent.waypoints[0].distanceTo(ent.seatPos) < 0.2) {
        continue;
      }
      const toDesk = new THREE.Vector3().subVectors(pos, deskCfg.home);
      toDesk.y = 0;
      const dd = toDesk.length();
      if (dd > 0.01 && dd < 1.08) {
        push.add(toDesk.normalize().multiplyScalar((1.08 - dd) * 1.5));
      }
    }

    return push;
  }

  resetCamera() {
    this.cameraResetLerp = {
      startPos: this.camera.position.clone(),
      startTarget: this.controls.target.clone(),
      t: 0
    };
  }

  focusAgent(agentId) {
    const ent = this.agentEntities.get(agentId);
    if (!ent) return;
    const pos = ent.avatar.root.position;
    this.cameraResetLerp = {
      startPos: this.camera.position.clone(),
      startTarget: this.controls.target.clone(),
      endPos: new THREE.Vector3(pos.x + 6.6, 7.4, pos.z + 7.2),
      endTarget: new THREE.Vector3(pos.x, 1.0, pos.z),
      t: 0
    };
  }

  _bindResize() {
    window.addEventListener('resize', () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
    });
  }

  _resetHandProps(ent) {
    ent.avatar.handMug.visible = false;
    ent.avatar.handPhone.visible = false;
    ent.avatar.handPad.visible = false;
    ent.deskMug.visible = true;
  }

  setPaused(paused) {
    const next = Boolean(paused);
    if (this._isPaused === next) return;
    this._isPaused = next;
    if (this._isPaused) {
      if (this._rafId !== null) {
        cancelAnimationFrame(this._rafId);
        this._rafId = null;
      }
    } else {
      this.clock.getDelta(); // Flush accumulated idle delta
      this._onResize();
      this._animate();
    }
  }

  _animate() {
    if (this._isPaused) return;
    this._rafId = requestAnimationFrame(() => this._animate());

    const dt = Math.min(this.clock.getDelta(), 0.05);
    const elapsed = this.clock.elapsedTime;

    if (this.cameraResetLerp) {
      this.cameraResetLerp.t = Math.min(this.cameraResetLerp.t + dt * 2.4, 1);
      const ease = 1 - Math.pow(1 - this.cameraResetLerp.t, 3);
      const targetPos = this.cameraResetLerp.endPos || DEFAULT_CAM_POS;
      const targetLook = this.cameraResetLerp.endTarget || DEFAULT_TARGET;
      this.camera.position.lerpVectors(this.cameraResetLerp.startPos, targetPos, ease);
      this.controls.target.lerpVectors(this.cameraResetLerp.startTarget, targetLook, ease);
      if (this.cameraResetLerp.t >= 1) this.cameraResetLerp = null;
    }

    this.controls.update();
    this._maybeTriggerAmbientStroll(dt);

    const projected = [];
    const w = window.innerWidth;
    const h = window.innerHeight;

    for (const ent of this.agentEntities.values()) {
      const { avatar, state, cfg, ring, chairSwivelPivot } = ent;
      const isFem = avatar.isFemale;
      const localT = elapsed * cfg.tempo + cfg.seed;
      let isWalking = false;

      if (ent.waypoints.length > 0) {
        const nextPt = ent.waypoints[0];
        const toTarget = new THREE.Vector3().subVectors(nextPt, avatar.root.position);
        toTarget.y = 0;
        const dist = toTarget.length();
        const speed = 2.35 * (0.9 + cfg.tempo * 0.12);

        if (dist > 0.09) {
          isWalking = true;
          const desiredDir = toTarget.normalize();
          const avoidance = this._computeAvoidanceVector(ent);
          const steerDir = desiredDir.addScaledVector(avoidance, 0.65).normalize();

          avatar.root.position.addScaledVector(steerDir, Math.min(speed * dt, dist));
          // Clamp strictly within room bounds
          avatar.root.position.x = THREE.MathUtils.clamp(avatar.root.position.x, -6.8, 6.8);
          avatar.root.position.z = THREE.MathUtils.clamp(avatar.root.position.z, -5.6, 5.6);

          const targetYaw = Math.atan2(steerDir.x, steerDir.z);
          avatar.root.rotation.y = this._lerpAngle(avatar.root.rotation.y, targetYaw, dt * 10);
        } else {
          avatar.root.position.copy(nextPt);
          ent.waypoints.shift();
        }
      }

      if (isWalking) {
        this._resetHandProps(ent);
        chairSwivelPivot.rotation.y = this._lerpAngle(chairSwivelPivot.rotation.y, 0, dt * 5);

        ent.walkPhase += dt * (isFem ? 11.4 : 10.2) * cfg.tempo;
        const swing = Math.sin(ent.walkPhase) * (isFem ? 0.46 : 0.62);

        avatar.bodyPivot.position.y = Math.abs(Math.sin(ent.walkPhase)) * (isFem ? 0.052 : 0.072);
        avatar.bodyPivot.rotation.z = isFem ? Math.sin(ent.walkPhase) * 0.055 : Math.sin(ent.walkPhase) * 0.02;
        avatar.torsoGroup.rotation.x = 0.03;
        avatar.torsoGroup.rotation.y = isFem ? -Math.sin(ent.walkPhase) * 0.085 : -Math.sin(ent.walkPhase) * 0.04;

        avatar.leftLeg.rotation.x = swing;
        avatar.rightLeg.rotation.x = -swing;

        avatar.leftArm.rotation.x = -swing * (isFem ? 0.55 : 0.72);
        avatar.rightArm.rotation.x = state.status === 'handoff' ? -0.95 : swing * (isFem ? 0.55 : 0.72);
        avatar.leftArm.rotation.z = isFem ? -0.11 : -0.03;
        avatar.rightArm.rotation.z = isFem ? 0.11 : 0.03;

        if (avatar.skirt) {
          avatar.skirt.rotation.x = 0;
          avatar.skirt.rotation.z = Math.sin(ent.walkPhase) * 0.06;
          avatar.skirt.position.z = 0;
        }
        if (avatar.ponytailPivot) {
          avatar.ponytailPivot.rotation.x = 0.14 + Math.abs(Math.cos(ent.walkPhase)) * 0.24;
          avatar.ponytailPivot.rotation.z = Math.sin(ent.walkPhase) * 0.18;
        }

        avatar.folder.visible = state.status === 'handoff';
        avatar.headGroup.rotation.set(0, Math.sin(localT * 0.7) * 0.06, isFem ? Math.sin(ent.walkPhase) * 0.04 : 0);
      } else if (state.status === 'handoff' && state.handoff_to) {
        // Standing at colleague's unique visitor slot & discussing handoff
        this._resetHandProps(ent);
        avatar.folder.visible = true;

        const destEnt = this.agentEntities.get(state.handoff_to);
        if (destEnt) {
          const lookDir = new THREE.Vector3().subVectors(destEnt.cfg.home, avatar.root.position);
          const yaw = Math.atan2(lookDir.x, lookDir.z);
          avatar.root.rotation.y = this._lerpAngle(avatar.root.rotation.y, yaw, dt * 8);
        }

        avatar.bodyPivot.position.y = Math.sin(localT * 3.1) * 0.02;
        avatar.bodyPivot.rotation.z = 0;
        avatar.torsoGroup.rotation.set(0, Math.sin(localT * 1.9) * 0.06, 0);
        avatar.leftLeg.rotation.x = 0;
        avatar.rightLeg.rotation.x = 0;

        avatar.leftArm.rotation.x = (isFem ? -0.52 : -0.42) + Math.sin(localT * 4.6) * 0.18;
        avatar.leftArm.rotation.z = (isFem ? -0.12 : -0.06) + Math.cos(localT * 3.2) * 0.08;
        avatar.rightArm.rotation.x = -0.95 + Math.sin(localT * 2.5) * 0.05;
        avatar.rightArm.rotation.z = isFem ? -0.08 : 0;

        avatar.headGroup.rotation.x = Math.sin(localT * 3.7) * 0.07;
        avatar.headGroup.rotation.y = Math.sin(localT * 1.8) * 0.1;
        avatar.headGroup.rotation.z = isFem ? Math.sin(localT * 2.3) * 0.065 : 0;

        if (avatar.skirt) {
          avatar.skirt.rotation.set(0, 0, 0);
          avatar.skirt.position.z = 0;
        }
        if (avatar.ponytailPivot) {
          avatar.ponytailPivot.rotation.x = 0.06 + Math.sin(localT * 3.8) * 0.06;
          avatar.ponytailPivot.rotation.z = Math.sin(localT * 2.4) * 0.08;
        }
      } else if (ent.ambientStroll && !ent.ambientStroll.returning) {
        // Standing at Whiteboard, Coffee Pantry, or WHM Lab Rack during an ambient break!
        avatar.folder.visible = false;
        this._resetHandProps(ent);

        const { zone } = ent.ambientStroll;
        const lookDir = new THREE.Vector3().subVectors(zone.lookAt, avatar.root.position);
        const yaw = Math.atan2(lookDir.x, lookDir.z);
        avatar.root.rotation.y = this._lerpAngle(avatar.root.rotation.y, yaw, dt * 7);

        avatar.bodyPivot.position.y = Math.sin(localT * 2.4) * 0.015;
        avatar.bodyPivot.rotation.z = 0;
        avatar.leftLeg.rotation.x = 0;
        avatar.rightLeg.rotation.x = 0;

        if (avatar.skirt) {
          avatar.skirt.rotation.set(0, 0, 0);
          avatar.skirt.position.z = 0;
        }

        if (zone.pose === 'drink_break') {
          avatar.handMug.visible = true;
          const sipWave = Math.max(0, Math.sin(localT * 1.8));
          avatar.rightArm.rotation.set(-0.9 - sipWave * 0.75, 0, -0.18);
          avatar.leftArm.rotation.set(-0.25, 0, isFem ? -0.1 : -0.04);
          avatar.headGroup.rotation.set(-sipWave * 0.22, Math.sin(localT * 0.9) * 0.14, 0);
        } else if (zone.pose === 'point_board') {
          avatar.rightArm.rotation.set(-1.35 + Math.sin(localT * 3.2) * 0.22, 0, 0.12);
          avatar.leftArm.rotation.set(-0.4, 0, -0.08);
          avatar.headGroup.rotation.set(-0.12, Math.sin(localT * 1.7) * 0.18, 0);
        } else {
          // inspect_lab: holding spec clipboard while examining CTM & sieves
          avatar.handPad.visible = true;
          avatar.leftArm.rotation.set(-0.95, 0, 0.12);
          avatar.rightArm.rotation.set(-0.75 + Math.sin(localT * 3.5) * 0.18, 0, -0.1);
          avatar.headGroup.rotation.set(0.14 + Math.sin(localT * 2.1) * 0.08, Math.sin(localT * 1.3) * 0.16, 0);
        }

        ent.ambientStroll.dwellTimer -= dt;
        if (ent.ambientStroll.dwellTimer <= 0) {
          ent.ambientStroll.returning = true;
          ent.waypoints = this._buildCorridorWaypoints(
            avatar.root.position,
            ent.seatPos.clone(),
            ent.cfg
          );
        }
      } else {
        // Seated at own workstation with varied asynchronous micro-animations!
        if (ent.ambientStroll && ent.ambientStroll.returning && ent.waypoints.length === 0) {
          ent.ambientStroll = null;
        }

        avatar.folder.visible = false;

        // Cycle micro-actions independently per agent
        ent.microTimer -= dt;
        ent.microProgress += dt;
        if (ent.microTimer <= 0) {
          this._pickDistinctMicroAction(ent);
        }

        // Subtle asynchronous chair + character swivel so nobody sits frozen at identical angles
        const swivelAngle =
          state.status === 'waiting_approval' || state.needs_approval
            ? Math.sin(localT * 2.0) * 0.14
            : ent.microAction === 'think_chin'
              ? Math.sin(localT * 1.1) * 0.22
              : ent.microAction === 'inspect_desk'
                ? -0.22 + Math.sin(localT * 1.4) * 0.08
                : Math.sin(localT * 0.75) * 0.07;

        chairSwivelPivot.rotation.y = this._lerpAngle(chairSwivelPivot.rotation.y, swivelAngle, dt * 5);
        avatar.root.rotation.y = this._lerpAngle(
          avatar.root.rotation.y,
          cfg.deskRotation + swivelAngle,
          dt * 7
        );

        avatar.bodyPivot.position.y = -0.14;
        avatar.bodyPivot.rotation.z = 0;
        avatar.leftLeg.rotation.x = isFem ? -1.28 : -1.2;
        avatar.rightLeg.rotation.x = isFem ? -1.28 : -1.2;

        if (avatar.skirt) {
          avatar.skirt.rotation.x = -0.48;
          avatar.skirt.rotation.z = 0;
          avatar.skirt.position.z = 0.055;
        }

        this._resetHandProps(ent);

        if (state.status === 'waiting_approval' || state.needs_approval) {
          // Attentive wave for Boss decision
          avatar.torsoGroup.rotation.set(0, 0, 0);
          avatar.leftArm.rotation.set(-0.7, 0, isFem ? 0.08 : 0);
          avatar.rightArm.rotation.set(-2.35 + Math.sin(localT * 5.8) * 0.3, 0, Math.cos(localT * 5.8) * 0.15);
          avatar.headGroup.rotation.set(-0.05, Math.sin(localT * 2.1) * 0.18, isFem ? Math.sin(localT * 3) * 0.06 : 0);
        } else {
          // Apply rich varied micro-behaviors!
          this._applySeatedMicroBehavior(ent, localT, isFem);
        }

        if (avatar.ponytailPivot) {
          avatar.ponytailPivot.rotation.x = 0.05 + Math.sin(localT * 2.3) * 0.04;
          avatar.ponytailPivot.rotation.z = -avatar.headGroup.rotation.y * 0.75;
        }
      }

      if (ring.visible) {
        const s = 1 + Math.sin(elapsed * 5) * 0.12;
        ring.scale.set(s, s, 1);
      }

      const anchor = new THREE.Vector3(
        avatar.root.position.x,
        avatar.root.position.y + (isWalking || state.status === 'handoff' || ent.ambientStroll ? 1.72 : 1.56),
        avatar.root.position.z
      );
      anchor.project(this.camera);

      const visible = anchor.z < 1;
      const sx = (anchor.x * 0.5 + 0.5) * w;
      const sy = (-anchor.y * 0.5 + 0.5) * h;

      projected.push({ id: ent.id, x: sx, y: sy, visible });
    }

    if (this.onProjectAgents) {
      this.onProjectAgents(projected);
    }

    this.renderer.render(this.scene, this.camera);
  }

  _applySeatedMicroBehavior(ent, localT, isFem) {
    const { avatar, state } = ent;
    const action = ent.microAction;

    switch (action) {
      case 'sip_coffee': {
        // Lift mug from desk, take a sip, lower smoothly
        ent.deskMug.visible = false;
        avatar.handMug.visible = true;
        const sipCurve = Math.sin(Math.min(1, ent.microProgress / 3.4) * Math.PI);
        avatar.torsoGroup.rotation.set(-sipCurve * 0.06, 0, 0);
        avatar.leftArm.rotation.set(-0.75, 0, isFem ? 0.08 : 0.02);
        avatar.rightArm.rotation.set(-0.85 - sipCurve * 0.95, 0, -0.22 * sipCurve);
        avatar.headGroup.rotation.set(0.05 - sipCurve * 0.28, -0.08 * sipCurve, 0);
        break;
      }

      case 'phone_call': {
        // Hold phone to left ear while gesturing with right hand
        avatar.handPhone.visible = true;
        avatar.torsoGroup.rotation.set(0, 0.08, 0);
        avatar.leftArm.rotation.set(-1.88, 0, 0.28);
        avatar.rightArm.rotation.set(-0.78 + Math.sin(localT * 4.5) * 0.2, 0, -0.1 + Math.cos(localT * 3.4) * 0.1);
        avatar.headGroup.rotation.set(
          Math.sin(localT * 3.2) * 0.07,
          0.12 + Math.sin(localT * 1.5) * 0.08,
          -0.08
        );
        break;
      }

      case 'read_clipboard': {
        // Hold spec/RAB pad in left hand, point & jot notes with right hand
        avatar.handPad.visible = true;
        avatar.torsoGroup.rotation.set(0.05, -0.06, 0);
        avatar.leftArm.rotation.set(-1.02, 0, 0.16);
        avatar.rightArm.rotation.set(-0.96 + Math.sin(localT * 6.2) * 0.1, 0, -0.16);
        avatar.headGroup.rotation.set(0.18 + Math.sin(localT * 2.4) * 0.05, -0.1 + Math.sin(localT * 1.7) * 0.08, 0);
        break;
      }

      case 'think_chin': {
        // Hand resting under chin, thoughtful head tilt & screen gaze
        avatar.torsoGroup.rotation.set(-0.04, 0, 0);
        avatar.leftArm.rotation.set(-0.62, 0, 0.08);
        avatar.rightArm.rotation.set(-1.58, 0, -0.26);
        avatar.headGroup.rotation.set(
          -0.06 + Math.sin(localT * 1.6) * 0.04,
          Math.sin(localT * 1.1) * 0.14,
          0.09
        );
        break;
      }

      case 'stretch_arms': {
        // Lean back and stretch both arms high overhead, then relax
        const stretchWave = Math.sin(Math.min(1, ent.microProgress / 3.2) * Math.PI);
        avatar.torsoGroup.rotation.set(-stretchWave * 0.14, 0, 0);
        avatar.leftArm.rotation.set(-0.75 - stretchWave * 1.85, 0, -stretchWave * 0.18);
        avatar.rightArm.rotation.set(-0.75 - stretchWave * 1.85, 0, stretchWave * 0.18);
        avatar.headGroup.rotation.set(-stretchWave * 0.18, Math.sin(localT * 2) * 0.08, 0);
        break;
      }

      case 'inspect_desk': {
        // Turn slightly toward side desk prop / notes & tap/adjust
        avatar.torsoGroup.rotation.set(0.06, -0.14, 0);
        avatar.leftArm.rotation.set(-0.92 + Math.sin(localT * 5.2) * 0.12, 0, -0.08);
        avatar.rightArm.rotation.set(-0.7, 0, -0.06);
        avatar.headGroup.rotation.set(0.14, -0.22 + Math.sin(localT * 1.9) * 0.07, isFem ? -0.05 : 0);
        break;
      }

      case 'typing_focus':
      default: {
        // Asymmetric realistic typing bursts with brief reading pauses
        const burst = state.status === 'working' ? (Math.sin(localT * 1.7) > -0.35 ? 1 : 0.2) : 0.35;
        const amp = (isFem ? 0.11 : 0.14) * burst;
        avatar.torsoGroup.rotation.set(0.04, 0, 0);
        avatar.leftArm.rotation.set(
          -1.05 + Math.sin(localT * 13.5) * amp,
          0,
          isFem ? 0.08 : 0.02
        );
        avatar.rightArm.rotation.set(
          -1.05 + Math.sin(localT * 15.1 + 1.9) * amp,
          0,
          isFem ? -0.08 : -0.02
        );
        avatar.headGroup.rotation.set(
          0.08 + Math.sin(localT * 2.3) * 0.04,
          Math.sin(localT * 1.3) * 0.12,
          isFem ? Math.sin(localT * 1.8) * 0.05 : 0
        );
        break;
      }
    }
  }

  _lerpAngle(a, b, t) {
    let diff = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
    if (diff < -Math.PI) diff += Math.PI * 2;
    return a + diff * Math.min(t, 1);
  }
}
