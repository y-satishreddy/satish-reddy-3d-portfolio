import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { soundEngine } from '../utils/soundEngine.js';

const DEFAULT_SKILLS = [
  { name: 'Three.js / WebGL', group: '3D & Graphics' },
  { name: 'GLSL Shaders', group: '3D & Graphics' },
  { name: 'React 19', group: 'Frontend' },
  { name: 'TypeScript', group: 'Frontend' },
  { name: 'GSAP & Motion', group: 'Creative Tech' },
  { name: 'Tailwind CSS', group: 'Frontend' },
  { name: 'Node.js', group: 'Backend' },
  { name: 'Next.js', group: 'Frontend' },
  { name: 'Web Audio API', group: 'Creative Tech' },
  { name: 'Procedural Geo', group: '3D & Graphics' },
  { name: 'GraphQL / REST', group: 'Backend' },
  { name: 'Performance 60fps', group: 'Architecture' },
];

const GROUP_OFFSETS = [0.0, 0.14, -0.14, 0.24, -0.22, 0.08];

function normalizeSkills(skills) {
  const source = Array.isArray(skills) && skills.length > 0 ? skills : DEFAULT_SKILLS;
  return source.map((item, idx) =>
    typeof item === 'string'
      ? { name: item, group: 'Core', index: idx }
      : {
          name: item?.name || `Skill ${idx + 1}`,
          group: item?.group || 'Core',
          level: item?.level,
          index: idx,
        }
  );
}

export function SkillConstellation3D({
  skills = DEFAULT_SKILLS,
  accentColor = '#38bdf8',
  onSelectSkill,
  selectedSkill = null,
  className = '',
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const tooltipRef = useRef(null);
  const onSelectRef = useRef(onSelectSkill);
  const selectedSkillRef = useRef(selectedSkill);

  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [activeSkill, setActiveSkill] = useState(selectedSkill);

  const normalizedSkills = useMemo(() => normalizeSkills(skills), [skills]);

  useEffect(() => {
    onSelectRef.current = onSelectSkill;
  }, [onSelectSkill]);

  useEffect(() => {
    selectedSkillRef.current = selectedSkill;
    if (selectedSkill !== undefined) {
      setActiveSkill(selectedSkill);
    }
  }, [selectedSkill]);

  // Keep refs to Three.js objects for live accentColor updates without rebuilding context
  const themeRefs = useRef({
    accent: new THREE.Color(accentColor),
    lineMat: null,
    coreWireMat: null,
    ringMat: null,
    nodeMaterials: [],
  });

  useEffect(() => {
    const nextColor = new THREE.Color(accentColor || '#38bdf8');
    themeRefs.current.accent.copy(nextColor);
    if (themeRefs.current.lineMat) {
      themeRefs.current.lineMat.color.copy(nextColor);
    }
    if (themeRefs.current.coreWireMat) {
      themeRefs.current.coreWireMat.color.copy(nextColor);
    }
    if (themeRefs.current.ringMat) {
      themeRefs.current.ringMat.color.copy(nextColor);
    }
    themeRefs.current.nodeMaterials.forEach(({ mat, haloMat, hueShift }) => {
      const c = nextColor.clone().offsetHSL(hueShift, 0.05, 0.05);
      mat.color.copy(c);
      mat.emissive.copy(c);
      if (haloMat) haloMat.color.copy(c);
    });
  }, [accentColor]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return undefined;

    const motionQuery =
      typeof window !== 'undefined' && window.matchMedia
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;
    let reducedMotion = Boolean(motionQuery && motionQuery.matches);

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 400;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 50);
    camera.position.set(0, 0, 6.2);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    renderer.setClearColor(0x000000, 0);

    // Subtle lighting for 3D spherical nodes
    const ambient = new THREE.AmbientLight(0xe2e8f0, 0.75);
    scene.add(ambient);
    const keyLight = new THREE.PointLight(0xffffff, 2.2, 18);
    keyLight.position.set(3.5, 4.0, 5.0);
    scene.add(keyLight);

    const constellationGroup = new THREE.Group();
    scene.add(constellationGroup);

    const baseAccent = themeRefs.current.accent.clone();

    // Inner subtle geodesic core
    const coreWireGeo = new THREE.IcosahedronGeometry(1.18, 1);
    const coreWireMat = new THREE.MeshBasicMaterial({
      color: baseAccent,
      wireframe: true,
      transparent: true,
      opacity: 0.14,
      blending: THREE.AdditiveBlending,
    });
    const coreWireMesh = new THREE.Mesh(coreWireGeo, coreWireMat);
    constellationGroup.add(coreWireMesh);
    themeRefs.current.coreWireMat = coreWireMat;

    // Equator guide ring
    const ringGeo = new THREE.TorusGeometry(2.35, 0.008, 8, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: baseAccent,
      transparent: true,
      opacity: 0.24,
      blending: THREE.AdditiveBlending,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI * 0.42;
    constellationGroup.add(ringMesh);
    themeRefs.current.ringMat = ringMat;

    // Fibonacci sphere placement
    const count = normalizedSkills.length;
    const radius = 2.05;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const groupMap = new Map();
    let groupCounter = 0;

    const nodeGeo = new THREE.SphereGeometry(0.115, 20, 20);
    const haloGeo = new THREE.RingGeometry(0.15, 0.205, 28);
    const nodes = [];
    const nodePositions = [];
    const nodeMaterials = [];

    normalizedSkills.forEach((skill, idx) => {
      if (!groupMap.has(skill.group)) {
        groupMap.set(skill.group, groupCounter++);
      }
      const gIdx = groupMap.get(skill.group);
      const hueShift = GROUP_OFFSETS[gIdx % GROUP_OFFSETS.length];

      const y = count === 1 ? 0 : 1 - (idx / (count - 1)) * 2;
      const rAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * idx;

      const pos = new THREE.Vector3(
        Math.cos(theta) * rAtY * radius,
        y * radius,
        Math.sin(theta) * rAtY * radius
      );
      nodePositions.push(pos);

      const nodeColor = baseAccent.clone().offsetHSL(hueShift, 0.05, 0.05);
      const mat = new THREE.MeshStandardMaterial({
        color: nodeColor,
        emissive: nodeColor,
        emissiveIntensity: 0.9,
        roughness: 0.22,
        metalness: 0.4,
      });

      const nodeMesh = new THREE.Mesh(nodeGeo, mat);
      nodeMesh.position.copy(pos);

      const haloMat = new THREE.MeshBasicMaterial({
        color: nodeColor,
        transparent: true,
        opacity: 0.35,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
      });
      const haloMesh = new THREE.Mesh(haloGeo, haloMat);
      nodeMesh.add(haloMesh);

      nodeMesh.userData = {
        skill,
        baseScale: 1,
        currentScale: 1,
        haloMesh,
        haloMat,
      };

      constellationGroup.add(nodeMesh);
      nodes.push(nodeMesh);
      nodeMaterials.push({ mat, haloMat, hueShift });
    });

    themeRefs.current.nodeMaterials = nodeMaterials;

    // Build connecting constellation lines (k-nearest neighbors + same-group links)
    const linePositions = [];
    const seenPairs = new Set();
    const addEdge = (a, b) => {
      const key = a < b ? `${a}-${b}` : `${b}-${a}`;
      if (seenPairs.has(key)) return;
      seenPairs.add(key);
      linePositions.push(
        nodePositions[a].x,
        nodePositions[a].y,
        nodePositions[a].z,
        nodePositions[b].x,
        nodePositions[b].y,
        nodePositions[b].z
      );
    };

    for (let i = 0; i < count; i++) {
      const distances = [];
      for (let j = 0; j < count; j++) {
        if (i === j) continue;
        const dist = nodePositions[i].distanceToSquared(nodePositions[j]);
        const sameGroup = normalizedSkills[i].group === normalizedSkills[j].group;
        distances.push({ j, score: sameGroup ? dist * 0.68 : dist });
      }
      distances.sort((a, b) => a.score - b.score);
      const maxLinks = Math.min(3, distances.length);
      for (let k = 0; k < maxLinks; k++) {
        addEdge(i, distances[k].j);
      }
    }

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: baseAccent,
      transparent: true,
      opacity: 0.28,
      blending: THREE.AdditiveBlending,
    });
    const lineSegments = new THREE.LineSegments(lineGeo, lineMat);
    constellationGroup.add(lineSegments);
    themeRefs.current.lineMat = lineMat;

    // Interaction & Orbit state
    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2(-99, -99);
    const projectedVec = new THREE.Vector3();
    const worldVec = new THREE.Vector3();

    let isDragging = false;
    let dragDistance = 0;
    let lastClientX = 0;
    let lastClientY = 0;
    let velX = 0;
    let velY = 0;
    let currentHoverMesh = null;
    let rafId = null;
    let disposed = false;

    const updateNDC = (clientX, clientY) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    };

    const runRaycast = () => {
      raycaster.setFromCamera(pointerNDC, camera);
      const hits = raycaster.intersectObjects(nodes, false);
      const hitMesh = hits.length > 0 ? hits[0].object : null;

      if (hitMesh !== currentHoverMesh) {
        currentHoverMesh = hitMesh;
        if (hitMesh) {
          canvas.style.cursor = 'pointer';
          setHoveredSkill(hitMesh.userData.skill);
          soundEngine.playHover();
        } else {
          canvas.style.cursor = isDragging ? 'grabbing' : 'grab';
          setHoveredSkill(null);
        }
      }
    };

    const onPointerDown = (e) => {
      if (e.pointerType === 'touch') return;
      isDragging = true;
      dragDistance = 0;
      lastClientX = e.clientX;
      lastClientY = e.clientY;
      updateNDC(e.clientX, e.clientY);
      canvas.style.cursor = 'grabbing';
    };

    const onPointerMove = (e) => {
      if (e.pointerType === 'touch') return;
      updateNDC(e.clientX, e.clientY);
      if (isDragging) {
        const dx = e.clientX - lastClientX;
        const dy = e.clientY - lastClientY;
        dragDistance += Math.hypot(dx, dy);
        lastClientX = e.clientX;
        lastClientY = e.clientY;

        velY = dx * 0.0085;
        velX = dy * 0.0085;
        constellationGroup.rotation.y += velY;
        constellationGroup.rotation.x = Math.max(
          -1.2,
          Math.min(1.2, constellationGroup.rotation.x + velX)
        );
      } else {
        runRaycast();
      }
    };

    const onPointerUp = (e) => {
      if (e.pointerType === 'touch') return;
      if (!isDragging) return;
      isDragging = false;
      updateNDC(e.clientX, e.clientY);

      if (dragDistance < 6) {
        raycaster.setFromCamera(pointerNDC, camera);
        const hits = raycaster.intersectObjects(nodes, false);
        if (hits.length > 0) {
          const picked = hits[0].object.userData.skill;
          setActiveSkill(picked);
          selectedSkillRef.current = picked;
          soundEngine.playClick();
          onSelectRef.current?.(picked);
        }
      }
      runRaycast();
    };

    const onPointerLeave = () => {
      isDragging = false;
      pointerNDC.set(-99, -99);
      if (currentHoverMesh) {
        currentHoverMesh = null;
        setHoveredSkill(null);
      }
      canvas.style.cursor = 'grab';
    };

    // Touch support (passively track touches on the widget canvas)
    const onTouchStart = (e) => {
      if (!e.touches || e.touches.length === 0) return;
      const t = e.touches[0];
      isDragging = true;
      dragDistance = 0;
      lastClientX = t.clientX;
      lastClientY = t.clientY;
      updateNDC(t.clientX, t.clientY);
      runRaycast();
    };

    const onTouchMove = (e) => {
      if (!e.touches || e.touches.length === 0 || !isDragging) return;
      const t = e.touches[0];
      const dx = t.clientX - lastClientX;
      const dy = t.clientY - lastClientY;
      dragDistance += Math.hypot(dx, dy);
      lastClientX = t.clientX;
      lastClientY = t.clientY;

      velY = dx * 0.009;
      velX = dy * 0.009;
      constellationGroup.rotation.y += velY;
      constellationGroup.rotation.x = Math.max(
        -1.2,
        Math.min(1.2, constellationGroup.rotation.x + velX)
      );
      updateNDC(t.clientX, t.clientY);
    };

    const onTouchEnd = () => {
      if (!isDragging) return;
      isDragging = false;
      if (dragDistance < 8) {
        raycaster.setFromCamera(pointerNDC, camera);
        const hits = raycaster.intersectObjects(nodes, false);
        if (hits.length > 0) {
          const picked = hits[0].object.userData.skill;
          setActiveSkill(picked);
          selectedSkillRef.current = picked;
          soundEngine.playClick();
          onSelectRef.current?.(picked);
        }
      }
    };

    let resizeRafId = 0;
    const handleResize = () => {
      if (disposed) return;
      const w = container.clientWidth || 420;
      const h = container.clientHeight || 400;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
    };

    const scheduleResize = () => {
      if (resizeRafId) cancelAnimationFrame(resizeRafId);
      resizeRafId = requestAnimationFrame(handleResize);
    };

    const onMotionChange = (e) => {
      reducedMotion = e.matches;
    };

    canvas.style.cursor = 'grab';
    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerLeave);
    canvas.addEventListener('pointerleave', onPointerLeave);
    canvas.addEventListener('touchstart', onTouchStart, { passive: true });
    canvas.addEventListener('touchmove', onTouchMove, { passive: true });
    canvas.addEventListener('touchend', onTouchEnd, { passive: true });

    let resizeObserver = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(scheduleResize);
      resizeObserver.observe(container);
    }
    window.addEventListener('resize', scheduleResize, { passive: true });
    if (motionQuery && motionQuery.addEventListener) {
      motionQuery.addEventListener('change', onMotionChange);
    }

    let lastTime = performance.now();

    const animate = () => {
      if (disposed) return;
      rafId = requestAnimationFrame(animate);

      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!isDragging) {
        // Inertia decay + subtle idle spin
        velX *= 0.92;
        velY *= 0.92;
        const autoSpin = !reducedMotion && !currentHoverMesh ? 0.18 * dt : 0;
        constellationGroup.rotation.y += velY + autoSpin;
        constellationGroup.rotation.x = Math.max(
          -1.2,
          Math.min(1.2, constellationGroup.rotation.x + velX)
        );
      }

      if (!reducedMotion) {
        ringMesh.rotation.z += dt * 0.15;
        coreWireMesh.rotation.y -= dt * 0.12;
      }

      // Scale & billboard halos + highlight hovered/selected node
      const selName = selectedSkillRef.current?.name;
      let targetTooltipNode = currentHoverMesh;

      nodes.forEach((node) => {
        const isHovered = node === currentHoverMesh;
        const isSelected = selName && node.userData.skill.name === selName;
        if (!targetTooltipNode && isSelected) {
          targetTooltipNode = node;
        }

        const goalScale = isHovered ? 1.65 : isSelected ? 1.42 : 1.0;
        node.userData.currentScale += (goalScale - node.userData.currentScale) * 0.16;
        node.scale.setScalar(node.userData.currentScale);
        node.material.emissiveIntensity = isHovered ? 2.1 : isSelected ? 1.55 : 0.85;
        node.userData.haloMat.opacity = isHovered ? 0.85 : isSelected ? 0.65 : 0.28;
        node.userData.haloMesh.quaternion.copy(constellationGroup.quaternion).invert();
      });

      // Project 3D node position to 2D tooltip overlay coordinates without triggering React re-renders
      const tooltipEl = tooltipRef.current;
      if (tooltipEl) {
        if (targetTooltipNode) {
          targetTooltipNode.getWorldPosition(worldVec);
          projectedVec.copy(worldVec).project(camera);

          const w = container.clientWidth || 1;
          const h = container.clientHeight || 1;
          const screenX = (projectedVec.x * 0.5 + 0.5) * w;
          const screenY = (-projectedVec.y * 0.5 + 0.5) * h;

          tooltipEl.style.opacity = projectedVec.z < 1 ? '1' : '0';
          tooltipEl.style.transform = `translate3d(${screenX.toFixed(1)}px, ${(screenY - 18).toFixed(1)}px, 0) translate(-50%, -100%)`;
        } else {
          tooltipEl.style.opacity = '0';
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      disposed = true;
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (resizeObserver) resizeObserver.disconnect();

      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerLeave);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('touchstart', onTouchStart);
      canvas.removeEventListener('touchmove', onTouchMove);
      canvas.removeEventListener('touchend', onTouchEnd);

      if (resizeRafId) cancelAnimationFrame(resizeRafId);
      window.removeEventListener('resize', scheduleResize);
      if (motionQuery && motionQuery.removeEventListener) {
        motionQuery.removeEventListener('change', onMotionChange);
      }

      nodeGeo.dispose();
      haloGeo.dispose();
      coreWireGeo.dispose();
      coreWireMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      nodeMaterials.forEach(({ mat, haloMat }) => {
        mat.dispose();
        haloMat.dispose();
      });

      themeRefs.current.lineMat = null;
      themeRefs.current.coreWireMat = null;
      themeRefs.current.ringMat = null;
      themeRefs.current.nodeMaterials = [];

      renderer.dispose();
    };
  }, [normalizedSkills]);

  const displayedSkill = hoveredSkill || activeSkill;

  return (
    <div
      ref={containerRef}
      data-interactive="true"
      className={`relative w-full h-[360px] sm:h-[420px] select-none overflow-hidden rounded-2xl ${className}`}
    >
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Interactive 3D skill constellation sphere showing connected technical competencies"
        className="block w-full h-full touch-none"
      />

      {/* 3D-to-2D projected floating tooltip overlay */}
      <div
        ref={tooltipRef}
        aria-live="polite"
        style={{ opacity: 0 }}
        className="pointer-events-none absolute top-0 left-0 z-10 transition-opacity duration-150 will-change-transform"
      >
        {displayedSkill && (
          <div className="rounded-xl border border-white/15 bg-slate-950/85 px-3 py-1.5 text-center shadow-xl backdrop-blur-md">
            <div className="text-xs font-semibold tracking-wide text-white whitespace-nowrap">
              {displayedSkill.name}
            </div>
            <div className="text-[10px] font-medium uppercase tracking-wider text-sky-300/90 whitespace-nowrap">
              {displayedSkill.group}
            </div>
          </div>
        )}
      </div>

      {/* Subtle interaction hint */}
      <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-slate-950/60 px-3 py-1 text-[11px] text-slate-300/80 backdrop-blur-sm whitespace-nowrap">
        Drag to orbit • Click node to inspect
      </div>
    </div>
  );
}

export default SkillConstellation3D;
