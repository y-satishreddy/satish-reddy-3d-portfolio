import * as THREE from 'three';
import {
  coreVertexShader,
  coreFragmentShader,
  particleVertexShader,
  particleFragmentShader,
  gridVertexShader,
  gridFragmentShader,
} from './shaders.js';

const VALID_MODES = ['prism', 'lattice', 'orbital', 'nebula'];
const PARTICLE_COUNT = 2400;

const DEFAULT_MOOD = {
  accentHex: '#38bdf8',
  secondaryHex: '#a855f7',
  tertiaryHex: '#22d3ee',
};

// Scroll choreography keyframes: Hero -> About -> Projects -> Skills -> Contact
const SCROLL_KEYFRAMES = [
  {
    t: 0.0,
    camPos: new THREE.Vector3(0.0, 0.2, 7.2),
    lookAt: new THREE.Vector3(0.35, 0.0, 0.0),
    corePos: new THREE.Vector3(1.65, 0.05, 0.0),
    coreScale: 1.0,
    rotOffset: new THREE.Euler(0.15, 0.0, 0.0),
  },
  {
    t: 0.25,
    camPos: new THREE.Vector3(-0.35, 0.15, 6.8),
    lookAt: new THREE.Vector3(-0.25, 0.0, 0.0),
    corePos: new THREE.Vector3(-1.7, 0.05, 0.15),
    coreScale: 0.96,
    rotOffset: new THREE.Euler(0.28, 1.35, 0.18),
  },
  {
    t: 0.52,
    camPos: new THREE.Vector3(0.25, 0.85, 8.5),
    lookAt: new THREE.Vector3(0.0, -0.1, 0.0),
    corePos: new THREE.Vector3(1.55, 0.25, -1.85),
    coreScale: 0.76,
    rotOffset: new THREE.Euler(0.45, 2.7, -0.22),
  },
  {
    t: 0.76,
    camPos: new THREE.Vector3(-0.2, -0.15, 7.85),
    lookAt: new THREE.Vector3(0.0, 0.0, 0.0),
    corePos: new THREE.Vector3(-1.85, -0.1, -2.0),
    coreScale: 0.72,
    rotOffset: new THREE.Euler(-0.2, 4.1, 0.32),
  },
  {
    t: 1.0,
    camPos: new THREE.Vector3(0.0, 0.0, 7.1),
    lookAt: new THREE.Vector3(0.0, 0.0, 0.0),
    corePos: new THREE.Vector3(0.0, 0.15, -2.2),
    coreScale: 0.78,
    rotOffset: new THREE.Euler(0.0, 5.6, 0.0),
  },
];

function lerpVec3(out, a, b, alpha) {
  out.x = a.x + (b.x - a.x) * alpha;
  out.y = a.y + (b.y - a.y) * alpha;
  out.z = a.z + (b.z - a.z) * alpha;
  return out;
}

export class PortfolioScene {
  constructor(canvas, options = {}) {
    if (!canvas) {
      throw new Error('PortfolioScene requires a valid HTMLCanvasElement.');
    }

    this.canvas = canvas;
    this.options = options;
    this.onObjectInteract = options.onObjectInteract || null;
    this.onHoverChange = options.onHoverChange || null;

    // Accessibility attributes on WebGL canvas
    if (!this.canvas.getAttribute('role')) {
      this.canvas.setAttribute('role', 'img');
    }
    if (!this.canvas.getAttribute('aria-label')) {
      this.canvas.setAttribute(
        'aria-label',
        options.ariaLabel ||
          'Interactive 3D WebGL centerpiece with morphing geometric prism, orbital rings, and starfield'
      );
    }

    // Motion preference tracking
    this.motionQuery =
      typeof window !== 'undefined' && window.matchMedia
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;
    this.reducedMotion = Boolean(
      options.reducedMotion ?? (this.motionQuery ? this.motionQuery.matches : false)
    );

    // State
    this.mode = VALID_MODES.includes(options.initialMode) ? options.initialMode : 'prism';
    this.scrollProgress = 0;
    this.targetScrollProgress = 0;
    this.elapsedTime = 0;
    this.lastFrameTime = performance.now();
    this.rafId = null;
    this.isDisposed = false;
    this.weSetCursor = false;

    // Pointer / Raycasting state
    this.mouseNDC = new THREE.Vector2(0, 0);
    this.targetMouseNDC = new THREE.Vector2(0, 0);
    this.raycaster = new THREE.Raycaster();
    this.hoveredObject = null;
    this.isPointerOverUI = false;

    // Shockwave state
    this.shockwaveProgress = 0;
    this.shockwaveActive = false;
    this.particleBurstBoost = 0;
    this.shockwaveRingPool = [];
    this.rayPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    this.rayHitPoint = new THREE.Vector3();

    // Palette colors (smoothly lerped)
    const initialMood = { ...DEFAULT_MOOD, ...(options.mood || {}) };
    this.colorA = new THREE.Color(initialMood.accentHex);
    this.colorB = new THREE.Color(initialMood.secondaryHex);
    this.colorC = new THREE.Color(initialMood.tertiaryHex);
    this.targetColorA = this.colorA.clone();
    this.targetColorB = this.colorB.clone();
    this.targetColorC = this.colorC.clone();

    // Interpolated camera & choreography targets
    this.currentCamPos = SCROLL_KEYFRAMES[0].camPos.clone();
    this.targetCamPos = SCROLL_KEYFRAMES[0].camPos.clone();
    this.currentLookAt = SCROLL_KEYFRAMES[0].lookAt.clone();
    this.targetLookAt = SCROLL_KEYFRAMES[0].lookAt.clone();
    this.currentCorePos = SCROLL_KEYFRAMES[0].corePos.clone();
    this.targetCorePos = SCROLL_KEYFRAMES[0].corePos.clone();
    this.currentCoreScale = SCROLL_KEYFRAMES[0].coreScale;
    this.targetCoreScale = SCROLL_KEYFRAMES[0].coreScale;
    this.scrollRotOffset = new THREE.Euler();

    this._initRendererAndScene();
    this._initLights();
    this._initCenterpiece();
    this._initStarfield();
    this._initGrid();
    this._initShockwavePool();
    this._applyModeVisuals(true);
    this._bindEvents();

    // Kick off loop
    this._animate();
  }

  _initRendererAndScene() {
    const width = this.canvas.clientWidth || window.innerWidth || 1;
    const height = this.canvas.clientHeight || window.innerHeight || 1;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 140);
    this.camera.position.copy(this.currentCamPos);

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    this.pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    this.renderer.setPixelRatio(this.pixelRatio);
    this.renderer.setSize(width, height, false);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.renderer.setClearColor(0x000000, 0);
  }

  _initLights() {
    this.ambientLight = new THREE.AmbientLight(0xdbeafe, 0.55);
    this.scene.add(this.ambientLight);

    this.keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
    this.keyLight.position.set(5, 7, 6);
    this.scene.add(this.keyLight);

    this.accentLight = new THREE.PointLight(this.colorA.getHex(), 3.2, 24);
    this.accentLight.position.set(3.2, 2.0, 3.0);
    this.scene.add(this.accentLight);

    this.secondaryLight = new THREE.PointLight(this.colorB.getHex(), 2.8, 24);
    this.secondaryLight.position.set(-3.4, -1.8, 2.4);
    this.scene.add(this.secondaryLight);

    this.rimLight = new THREE.PointLight(this.colorC.getHex(), 2.2, 20);
    this.rimLight.position.set(0.0, 3.5, -3.5);
    this.scene.add(this.rimLight);
  }

  _initCenterpiece() {
    this.coreGroup = new THREE.Group();
    this.coreGroup.position.copy(this.currentCorePos);
    this.scene.add(this.coreGroup);

    // Pre-build geometries for zero-allocation live mode switching
    this.modeGeometries = {
      prism: new THREE.IcosahedronGeometry(1.48, 5),
      lattice: new THREE.IcosahedronGeometry(1.45, 2),
      orbital: new THREE.TorusKnotGeometry(1.02, 0.31, 150, 24),
      nebula: new THREE.SphereGeometry(1.32, 48, 48),
    };

    this.coreMaterial = new THREE.ShaderMaterial({
      vertexShader: coreVertexShader,
      fragmentShader: coreFragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uShockwave: { value: 0 },
        uMorph: { value: 0.7 },
        uHovered: { value: 0 },
        uOpacity: { value: 0.94 },
        uColorA: { value: this.colorA.clone() },
        uColorB: { value: this.colorB.clone() },
        uColorC: { value: this.colorC.clone() },
      },
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    this.coreMesh = new THREE.Mesh(this.modeGeometries[this.mode], this.coreMaterial);
    this.coreMesh.userData = {
      interactive: true,
      id: 'core-prism',
      label: 'Morphing Core',
      type: 'core',
      baseScale: 1,
      hoverScale: 1.07,
      currentScale: 1,
    };
    this.coreGroup.add(this.coreMesh);

    // Inner glowing wireframe icosahedron
    this.innerWireGeo = new THREE.IcosahedronGeometry(1.08, 1);
    this.innerWireMat = new THREE.MeshBasicMaterial({
      color: this.colorC,
      wireframe: true,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
    });
    this.innerWireMesh = new THREE.Mesh(this.innerWireGeo, this.innerWireMat);
    this.coreGroup.add(this.innerWireMesh);

    // Outer lattice cage (prominent in 'lattice' mode, subtle otherwise)
    this.latticeCageGeo = new THREE.IcosahedronGeometry(1.74, 1);
    this.latticeCageMat = new THREE.MeshBasicMaterial({
      color: this.colorA,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
      blending: THREE.AdditiveBlending,
    });
    this.latticeCageMesh = new THREE.Mesh(this.latticeCageGeo, this.latticeCageMat);
    this.coreGroup.add(this.latticeCageMesh);

    // 3 tilted precision gyroscope orbital rings
    this.gyroRings = [];
    const ringConfigs = [
      { radius: 2.18, tube: 0.015, tiltX: 0.95, tiltY: 0.25, speedX: 0.28, speedY: 0.42, colorRef: 'A' },
      { radius: 2.48, tube: 0.012, tiltX: -0.75, tiltY: 1.15, speedX: -0.24, speedY: 0.34, colorRef: 'B' },
      { radius: 2.78, tube: 0.01, tiltX: 0.42, tiltY: -0.95, speedX: 0.18, speedY: -0.29, colorRef: 'C' },
    ];

    ringConfigs.forEach((cfg) => {
      const geo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 12, 120);
      const mat = new THREE.MeshBasicMaterial({
        color: cfg.colorRef === 'A' ? this.colorA : cfg.colorRef === 'B' ? this.colorB : this.colorC,
        transparent: true,
        opacity: 0.52,
        blending: THREE.AdditiveBlending,
      });
      const ring = new THREE.Mesh(geo, mat);
      ring.rotation.set(cfg.tiltX, cfg.tiltY, 0);
      ring.userData = { ...cfg };
      this.coreGroup.add(ring);
      this.gyroRings.push(ring);
    });

    // Floating polyhedral satellites (raycastable & interactive)
    this.satellites = [];
    this.interactiveTargets = [this.coreMesh];

    const satelliteSpecs = [
      {
        id: 'sat-tetra',
        label: 'Shaders & GLSL',
        geo: new THREE.TetrahedronGeometry(0.24, 0),
        orbitRadius: 2.45,
        speed: 0.48,
        phase: 0.2,
        inclination: 0.45,
        yOffset: 0.35,
      },
      {
        id: 'sat-octa',
        label: 'Architecture',
        geo: new THREE.OctahedronGeometry(0.23, 0),
        orbitRadius: 2.8,
        speed: -0.39,
        phase: 1.8,
        inclination: -0.55,
        yOffset: -0.45,
      },
      {
        id: 'sat-dodeca',
        label: 'Motion Systems',
        geo: new THREE.DodecahedronGeometry(0.22, 0),
        orbitRadius: 2.25,
        speed: 0.54,
        phase: 3.1,
        inclination: 0.72,
        yOffset: 0.15,
      },
      {
        id: 'sat-icosa',
        label: 'WebGL Pipeline',
        geo: new THREE.IcosahedronGeometry(0.21, 0),
        orbitRadius: 3.05,
        speed: 0.33,
        phase: 4.5,
        inclination: -0.32,
        yOffset: 0.55,
      },
      {
        id: 'sat-torus',
        label: 'Audio Synth',
        geo: new THREE.TorusGeometry(0.18, 0.065, 12, 28),
        orbitRadius: 2.6,
        speed: -0.44,
        phase: 5.4,
        inclination: 0.62,
        yOffset: -0.25,
      },
    ];

    satelliteSpecs.forEach((spec, idx) => {
      const mat = new THREE.MeshStandardMaterial({
        color: 0x0f172a,
        emissive: idx % 2 === 0 ? this.colorA : this.colorB,
        emissiveIntensity: 0.85,
        metalness: 0.75,
        roughness: 0.22,
        flatShading: true,
      });

      const mesh = new THREE.Mesh(spec.geo, mat);
      // Add subtle wireframe highlight child on each satellite
      const wireMat = new THREE.MeshBasicMaterial({
        color: this.colorC,
        wireframe: true,
        transparent: true,
        opacity: 0.45,
      });
      const wire = new THREE.Mesh(spec.geo, wireMat);
      wire.scale.setScalar(1.06);
      mesh.add(wire);

      mesh.userData = {
        interactive: true,
        id: spec.id,
        label: spec.label,
        type: 'satellite',
        orbitRadius: spec.orbitRadius,
        speed: spec.speed,
        phase: spec.phase,
        inclination: spec.inclination,
        yOffset: spec.yOffset,
        baseScale: 1,
        hoverScale: 1.42,
        currentScale: 1,
        pulseBoost: 0,
        wireMat,
      };

      this.coreGroup.add(mesh);
      this.satellites.push(mesh);
      this.interactiveTargets.push(mesh);
    });

    // Ensure satellites start at their orbital positions immediately (crucial for reduced-motion)
    this.satellites.forEach((sat) => {
      const d = sat.userData;
      const angle = d.phase;
      sat.position.set(
        Math.cos(angle) * d.orbitRadius,
        Math.sin(angle * 1.2) * d.inclination + d.yOffset,
        Math.sin(angle) * d.orbitRadius
      );
    });
  }

  _initStarfield() {
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const scales = new Float32Array(PARTICLE_COUNT);
    const phases = new Float32Array(PARTICLE_COUNT);
    const colorMix = new Float32Array(PARTICLE_COUNT);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      // Distribute in an enveloping 3D volume with denser mid-field presence
      const radius = 3.2 + Math.pow(Math.random(), 0.72) * 20.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = radius * Math.cos(phi) * 0.68;
      positions[i3 + 2] = radius * Math.sin(phi) * Math.sin(theta) - 2.0;

      scales[i] = 0.55 + Math.random() * 1.65;
      phases[i] = Math.random() * Math.PI * 2;
      colorMix[i] = Math.random();
    }

    this.particleGeo = new THREE.BufferGeometry();
    this.particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.particleGeo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
    this.particleGeo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    this.particleGeo.setAttribute('aColorMix', new THREE.BufferAttribute(colorMix, 1));

    this.particleMat = new THREE.ShaderMaterial({
      vertexShader: particleVertexShader,
      fragmentShader: particleFragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: this.pixelRatio },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uShockwave: { value: 0 },
        uSize: { value: 18.0 },
        uColorA: { value: this.colorA.clone() },
        uColorB: { value: this.colorB.clone() },
        uColorC: { value: this.colorC.clone() },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    this.particles = new THREE.Points(this.particleGeo, this.particleMat);
    this.scene.add(this.particles);
  }

  _initGrid() {
    this.gridGeo = new THREE.PlaneGeometry(52, 52, 1, 1);
    this.gridGeo.rotateX(-Math.PI / 2);

    this.gridMat = new THREE.ShaderMaterial({
      vertexShader: gridVertexShader,
      fragmentShader: gridFragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uShockwave: { value: 0 },
        uColorA: { value: this.colorA.clone() },
        uColorB: { value: this.colorB.clone() },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });

    this.gridMesh = new THREE.Mesh(this.gridGeo, this.gridMat);
    this.gridMesh.position.set(0, -3.9, -2.0);
    this.scene.add(this.gridMesh);
  }

  _initShockwavePool() {
    const ringGeo = new THREE.TorusGeometry(1, 0.025, 10, 84);
    for (let i = 0; i < 3; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: this.colorC.clone(),
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(ringGeo, mat);
      mesh.visible = false;
      mesh.userData = { active: false, age: 0, duration: 1.05, maxScale: 6.5 };
      this.scene.add(mesh);
      this.shockwaveRingPool.push(mesh);
    }
    this.shockwaveRingGeo = ringGeo;
  }

  _applyModeVisuals(immediate = false) {
    const targetGeo = this.modeGeometries[this.mode] || this.modeGeometries.prism;
    if (this.coreMesh.geometry !== targetGeo) {
      this.coreMesh.geometry = targetGeo;
    }

    if (this.mode === 'prism') {
      this.coreMaterial.uniforms.uMorph.value = 0.72;
      this.coreMaterial.uniforms.uOpacity.value = 0.94;
      this.innerWireMat.opacity = 0.42;
      this.latticeCageMat.opacity = 0.14;
      this.particleMat.uniforms.uSize.value = 18.0;
    } else if (this.mode === 'lattice') {
      this.coreMaterial.uniforms.uMorph.value = 0.35;
      this.coreMaterial.uniforms.uOpacity.value = 0.72;
      this.innerWireMat.opacity = 0.72;
      this.latticeCageMat.opacity = 0.48;
      this.particleMat.uniforms.uSize.value = 16.5;
    } else if (this.mode === 'orbital') {
      this.coreMaterial.uniforms.uMorph.value = 0.55;
      this.coreMaterial.uniforms.uOpacity.value = 0.96;
      this.innerWireMat.opacity = 0.25;
      this.latticeCageMat.opacity = 0.1;
      this.particleMat.uniforms.uSize.value = 19.0;
    } else if (this.mode === 'nebula') {
      this.coreMaterial.uniforms.uMorph.value = 1.35;
      this.coreMaterial.uniforms.uOpacity.value = 0.62;
      this.innerWireMat.opacity = 0.55;
      this.latticeCageMat.opacity = 0.08;
      this.particleMat.uniforms.uSize.value = 25.0;
    }

    if (immediate) {
      this.render();
    }
  }

  setMode(mode) {
    if (!VALID_MODES.includes(mode) || this.mode === mode) return;
    this.mode = mode;
    this._applyModeVisuals(this.reducedMotion);
    if (!this.reducedMotion) {
      this.triggerShockwave(0, 0);
    }
  }

  getMode() {
    return this.mode;
  }

  setMood(mood = {}) {
    if (mood.accentHex) this.targetColorA.set(mood.accentHex);
    if (mood.secondaryHex) this.targetColorB.set(mood.secondaryHex);
    if (mood.tertiaryHex) this.targetColorC.set(mood.tertiaryHex);

    if (this.reducedMotion) {
      this._syncColors(1.0);
      this.render();
    }
  }

  setScrollProgress(progress) {
    const clamped = Math.max(0, Math.min(1, Number(progress) || 0));
    this.targetScrollProgress = clamped;
    this._computeScrollTargets(clamped);

    if (this.reducedMotion) {
      this.scrollProgress = clamped;
      this.currentCamPos.copy(this.targetCamPos);
      this.currentLookAt.copy(this.targetLookAt);
      this.currentCorePos.copy(this.targetCorePos);
      this.currentCoreScale = this.targetCoreScale;
      this.coreGroup.position.copy(this.currentCorePos);
      this.coreGroup.scale.setScalar(this.currentCoreScale);
      this.camera.position.copy(this.currentCamPos);
      this.camera.lookAt(this.currentLookAt);
      this.render();
    }
  }

  _computeScrollTargets(p) {
    let start = SCROLL_KEYFRAMES[0];
    let end = SCROLL_KEYFRAMES[SCROLL_KEYFRAMES.length - 1];

    for (let i = 0; i < SCROLL_KEYFRAMES.length - 1; i++) {
      if (p >= SCROLL_KEYFRAMES[i].t && p <= SCROLL_KEYFRAMES[i + 1].t) {
        start = SCROLL_KEYFRAMES[i];
        end = SCROLL_KEYFRAMES[i + 1];
        break;
      }
    }

    const span = Math.max(end.t - start.t, 0.0001);
    const localT = Math.max(0, Math.min(1, (p - start.t) / span));
    // Smoothstep easing between scroll sections
    const smoothT = localT * localT * (3 - 2 * localT);

    lerpVec3(this.targetCamPos, start.camPos, end.camPos, smoothT);
    lerpVec3(this.targetLookAt, start.lookAt, end.lookAt, smoothT);
    lerpVec3(this.targetCorePos, start.corePos, end.corePos, smoothT);

    this.targetCoreScale = start.coreScale + (end.coreScale - start.coreScale) * smoothT;
    this.scrollRotOffset.set(
      start.rotOffset.x + (end.rotOffset.x - start.rotOffset.x) * smoothT,
      start.rotOffset.y + (end.rotOffset.y - start.rotOffset.y) * smoothT,
      start.rotOffset.z + (end.rotOffset.z - start.rotOffset.z) * smoothT
    );
  }

  _clientToNDC(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    const w = rect.width || window.innerWidth || 1;
    const h = rect.height || window.innerHeight || 1;
    const x = ((clientX - rect.left) / w) * 2 - 1;
    const y = -((clientY - rect.top) / h) * 2 + 1;
    return { x, y };
  }

  handlePointerMove(clientX, clientY, isOverUI = false) {
    this.isPointerOverUI = isOverUI;
    const { x, y } = this._clientToNDC(clientX, clientY);
    this.targetMouseNDC.set(x, y);

    if (this.reducedMotion) {
      this.mouseNDC.copy(this.targetMouseNDC);
      this._updateRaycast();
      this.render();
    }
  }

  handleTouchStart(clientX, clientY) {
    const { x, y } = this._clientToNDC(clientX, clientY);
    this.targetMouseNDC.set(x, y);
  }

  handleTouchMove(clientX, clientY) {
    const { x, y } = this._clientToNDC(clientX, clientY);
    this.targetMouseNDC.set(x, y);
  }

  handleClick(clientX, clientY) {
    const { x, y } = this._clientToNDC(clientX, clientY);
    this.targetMouseNDC.set(x, y);
    this.mouseNDC.set(x, y);

    // Raycast against interactive 3D targets
    this.raycaster.setFromCamera(this.mouseNDC, this.camera);
    const hits = this.raycaster.intersectObjects(this.interactiveTargets, false);

    if (hits.length > 0) {
      const hitMesh = hits[0].object;
      hitMesh.userData.pulseBoost = 1.0;

      // Cycle mode if core clicked, or energize satellite
      if (hitMesh.userData.type === 'core') {
        const nextIdx = (VALID_MODES.indexOf(this.mode) + 1) % VALID_MODES.length;
        this.setMode(VALID_MODES[nextIdx]);
      }

      this.triggerShockwave(x, y, hits[0].point);

      if (this.onObjectInteract) {
        this.onObjectInteract({
          id: hitMesh.userData.id,
          label: hitMesh.userData.label,
          type: hitMesh.userData.type,
          mode: this.mode,
        });
      }
      return { hit: true, object: hitMesh.userData };
    }

    // Background click triggers 3D shockwave at ray plane intersection
    this.triggerShockwave(x, y);
    return { hit: false };
  }

  triggerShockwave(ndcX = 0, ndcY = 0, worldPoint = null) {
    if (this.isDisposed) return;

    this.shockwaveActive = true;
    this.shockwaveProgress = 0;
    this.particleBurstBoost = 1.0;

    let spawnPos = worldPoint;
    if (!spawnPos) {
      this.raycaster.setFromCamera(new THREE.Vector2(ndcX, ndcY), this.camera);
      this.rayPlane.normal.copy(this.camera.getWorldDirection(new THREE.Vector3())).negate();
      this.rayPlane.constant = 0;
      const intersected = this.raycaster.ray.intersectPlane(this.rayPlane, this.rayHitPoint);
      spawnPos = intersected ? this.rayHitPoint : this.coreGroup.position;
    }

    const ring =
      this.shockwaveRingPool.find((r) => !r.userData.active) || this.shockwaveRingPool[0];
    if (ring) {
      ring.userData.active = true;
      ring.userData.age = 0;
      ring.position.copy(spawnPos);
      ring.quaternion.copy(this.camera.quaternion);
      ring.scale.setScalar(0.18);
      ring.material.color.copy(this.colorC);
      ring.material.opacity = 0.9;
      ring.visible = true;
    }
  }

  _updateRaycast() {
    if (this.isPointerOverUI) {
      if (this.hoveredObject) {
        this.hoveredObject = null;
        if (this.weSetCursor) {
          document.body.style.cursor = '';
          this.weSetCursor = false;
        }
        if (this.onHoverChange) this.onHoverChange(null);
      }
      return;
    }

    this.raycaster.setFromCamera(this.mouseNDC, this.camera);
    const hits = this.raycaster.intersectObjects(this.interactiveTargets, false);
    const hitMesh = hits.length > 0 ? hits[0].object : null;

    if (hitMesh !== this.hoveredObject) {
      this.hoveredObject = hitMesh;
      if (hitMesh) {
        document.body.style.cursor = 'pointer';
        this.weSetCursor = true;
        if (this.onHoverChange) {
          this.onHoverChange({
            id: hitMesh.userData.id,
            label: hitMesh.userData.label,
            type: hitMesh.userData.type,
          });
        }
      } else {
        if (this.weSetCursor) {
          document.body.style.cursor = '';
          this.weSetCursor = false;
        }
        if (this.onHoverChange) this.onHoverChange(null);
      }
    }
  }

  _syncColors(alpha) {
    this.colorA.lerp(this.targetColorA, alpha);
    this.colorB.lerp(this.targetColorB, alpha);
    this.colorC.lerp(this.targetColorC, alpha);

    this.coreMaterial.uniforms.uColorA.value.copy(this.colorA);
    this.coreMaterial.uniforms.uColorB.value.copy(this.colorB);
    this.coreMaterial.uniforms.uColorC.value.copy(this.colorC);

    this.particleMat.uniforms.uColorA.value.copy(this.colorA);
    this.particleMat.uniforms.uColorB.value.copy(this.colorB);
    this.particleMat.uniforms.uColorC.value.copy(this.colorC);

    this.gridMat.uniforms.uColorA.value.copy(this.colorA);
    this.gridMat.uniforms.uColorB.value.copy(this.colorB);

    this.accentLight.color.copy(this.colorA);
    this.secondaryLight.color.copy(this.colorB);
    this.rimLight.color.copy(this.colorC);

    this.innerWireMat.color.copy(this.colorC);
    this.latticeCageMat.color.copy(this.colorA);

    this.gyroRings.forEach((ring) => {
      const ref = ring.userData.colorRef;
      ring.material.color.copy(ref === 'A' ? this.colorA : ref === 'B' ? this.colorB : this.colorC);
    });

    this.satellites.forEach((sat, idx) => {
      sat.material.emissive.copy(idx % 2 === 0 ? this.colorA : this.colorB);
      if (sat.userData.wireMat) {
        sat.userData.wireMat.color.copy(this.colorC);
      }
    });
  }

  _bindEvents() {
    this._onResize = () => {
      if (this.isDisposed) return;
      const width = this.canvas.clientWidth || window.innerWidth || 1;
      const height = this.canvas.clientHeight || window.innerHeight || 1;
      this.pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

      this.camera.aspect = width / height;
      this.camera.updateProjectionMatrix();

      this.renderer.setPixelRatio(this.pixelRatio);
      this.renderer.setSize(width, height, false);
      this.particleMat.uniforms.uPixelRatio.value = this.pixelRatio;

      if (this.reducedMotion) {
        this.render();
      }
    };

    this._onMotionChange = (e) => {
      this.reducedMotion = e.matches;
      if (this.reducedMotion) {
        this.render();
      }
    };

    window.addEventListener('resize', this._onResize, { passive: true });
    if (this.motionQuery && this.motionQuery.addEventListener) {
      this.motionQuery.addEventListener('change', this._onMotionChange);
    }
  }

  _animate = () => {
    if (this.isDisposed) return;
    this.rafId = requestAnimationFrame(this._animate);

    const now = performance.now();
    const dt = Math.min((now - this.lastFrameTime) / 1000, 0.05);
    this.lastFrameTime = now;

    if (!this.reducedMotion) {
      this.elapsedTime += dt;
    }

    const dampFast = 1 - Math.exp(-8.5 * dt);
    const dampSmooth = 1 - Math.exp(-5.0 * dt);
    const dampColor = 1 - Math.exp(-3.8 * dt);

    // Smooth pointer & mood colors
    this.mouseNDC.lerp(this.targetMouseNDC, dampFast);
    this._syncColors(dampColor);

    // Update raycast hover
    this._updateRaycast();

    // Update shockwave pulse
    if (this.shockwaveActive && !this.reducedMotion) {
      this.shockwaveProgress += dt * 1.15;
      if (this.shockwaveProgress >= 1) {
        this.shockwaveProgress = 0;
        this.shockwaveActive = false;
      }
    }
    this.particleBurstBoost = Math.max(0, this.particleBurstBoost - dt * 1.4);

    // Update expanding 3D torus shockwave rings
    this.shockwaveRingPool.forEach((ring) => {
      if (!ring.userData.active) return;
      ring.userData.age += dt;
      const p = ring.userData.age / ring.userData.duration;
      if (p >= 1) {
        ring.userData.active = false;
        ring.visible = false;
        return;
      }
      const easeOut = 1 - Math.pow(1 - p, 3);
      ring.scale.setScalar(0.18 + easeOut * ring.userData.maxScale);
      ring.material.opacity = (1 - p) * 0.85;
    });

    // Camera & Core scroll choreography + subtle mouse parallax
    this.currentCamPos.lerp(this.targetCamPos, dampSmooth);
    this.currentLookAt.lerp(this.targetLookAt, dampSmooth);
    this.currentCorePos.lerp(this.targetCorePos, dampSmooth);
    this.currentCoreScale += (this.targetCoreScale - this.currentCoreScale) * dampSmooth;

    const parallaxX = this.reducedMotion ? 0 : this.mouseNDC.x * 0.38;
    const parallaxY = this.reducedMotion ? 0 : this.mouseNDC.y * 0.28;

    this.camera.position.set(
      this.currentCamPos.x + parallaxX,
      this.currentCamPos.y + parallaxY,
      this.currentCamPos.z
    );
    this.camera.lookAt(this.currentLookAt);

    this.coreGroup.position.copy(this.currentCorePos);
    this.coreGroup.scale.setScalar(this.currentCoreScale);

    // Centerpiece rotation & hover energize
    const isCoreHovered = this.hoveredObject === this.coreMesh ? 1 : 0;
    const hoverUniform = this.coreMaterial.uniforms.uHovered;
    hoverUniform.value += (isCoreHovered - hoverUniform.value) * dampFast;

    const targetCoreScale = isCoreHovered
      ? this.coreMesh.userData.hoverScale
      : this.coreMesh.userData.baseScale;
    this.coreMesh.userData.currentScale +=
      (targetCoreScale - this.coreMesh.userData.currentScale) * dampFast;
    this.coreMesh.scale.setScalar(this.coreMesh.userData.currentScale);

    const t = this.elapsedTime;
    const modeSpeed = this.mode === 'orbital' ? 1.55 : this.mode === 'nebula' ? 0.75 : 1.0;

    if (!this.reducedMotion) {
      this.coreMesh.rotation.y = this.scrollRotOffset.y + t * 0.24 * modeSpeed + this.mouseNDC.x * 0.35;
      this.coreMesh.rotation.x = this.scrollRotOffset.x + t * 0.14 * modeSpeed - this.mouseNDC.y * 0.25;
      this.coreMesh.rotation.z = this.scrollRotOffset.z;

      this.innerWireMesh.rotation.y = -t * 0.32;
      this.innerWireMesh.rotation.x = t * 0.21;

      this.latticeCageMesh.rotation.y = t * 0.16;
      this.latticeCageMesh.rotation.z = -t * 0.12;

      // Gyroscope orbital rings
      this.gyroRings.forEach((ring) => {
        const cfg = ring.userData;
        ring.rotation.x = cfg.tiltX + t * cfg.speedX * modeSpeed;
        ring.rotation.y = cfg.tiltY + t * cfg.speedY * modeSpeed;
      });

      // Orbiting interactive satellites
      this.satellites.forEach((sat) => {
        const d = sat.userData;
        const angle = d.phase + t * d.speed;
        const r = d.orbitRadius + (this.mode === 'nebula' ? 0.35 : 0);

        sat.position.set(
          Math.cos(angle) * r,
          Math.sin(angle * 1.2) * d.inclination + d.yOffset,
          Math.sin(angle) * r
        );

        const isHovered = this.hoveredObject === sat;
        d.pulseBoost = Math.max(0, d.pulseBoost - dt * 1.8);
        const goalScale = (isHovered ? d.hoverScale : d.baseScale) + d.pulseBoost * 0.38;
        d.currentScale += (goalScale - d.currentScale) * dampFast;
        sat.scale.setScalar(d.currentScale);

        sat.material.emissiveIntensity = isHovered ? 1.85 : 0.85 + d.pulseBoost * 1.4;
        sat.rotation.x += dt * (isHovered ? 2.4 : 0.85);
        sat.rotation.y += dt * (isHovered ? 2.8 : 1.05);
      });

      // Starfield swirl + burst boost
      this.particles.rotation.y = t * 0.035 + this.particleBurstBoost * 0.18 + this.mouseNDC.x * 0.08;
      this.particles.rotation.x = this.mouseNDC.y * 0.05;
    }

    // Update shader uniforms
    this.coreMaterial.uniforms.uTime.value = t;
    this.coreMaterial.uniforms.uMouse.value.copy(this.mouseNDC);
    this.coreMaterial.uniforms.uShockwave.value = this.shockwaveProgress;

    this.particleMat.uniforms.uTime.value = t;
    this.particleMat.uniforms.uMouse.value.copy(this.mouseNDC);
    this.particleMat.uniforms.uShockwave.value = this.shockwaveProgress;

    this.gridMat.uniforms.uTime.value = t;
    this.gridMat.uniforms.uShockwave.value = this.shockwaveProgress;

    this.render();
  };

  render() {
    if (this.isDisposed) return;
    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    if (this.isDisposed) return;
    this.isDisposed = true;

    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }

    window.removeEventListener('resize', this._onResize);
    if (this.motionQuery && this.motionQuery.removeEventListener) {
      this.motionQuery.removeEventListener('change', this._onMotionChange);
    }

    if (this.weSetCursor) {
      document.body.style.cursor = '';
      this.weSetCursor = false;
    }

    // Dispose all prebuilt mode geometries
    Object.values(this.modeGeometries).forEach((geo) => geo.dispose());
    if (this.shockwaveRingGeo) this.shockwaveRingGeo.dispose();

    // Traverse and dispose every geometry & material in scene
    this.scene.traverse((obj) => {
      if (obj.geometry && typeof obj.geometry.dispose === 'function') {
        obj.geometry.dispose();
      }
      if (obj.material) {
        if (Array.isArray(obj.material)) {
          obj.material.forEach((m) => m && typeof m.dispose === 'function' && m.dispose());
        } else if (typeof obj.material.dispose === 'function') {
          obj.material.dispose();
        }
      }
    });

    this.renderer.dispose();
  }
}

export default PortfolioScene;
