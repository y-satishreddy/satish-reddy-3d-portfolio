import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Blocks,
  Bot,
  Bug,
  Database,
  FlaskConical,
  Gauge,
  GitFork,
  IterationCw,
  Layers,
  MonitorSmartphone,
  Network,
  PlugZap,
  RotateCcw,
  SearchCheck,
  ShieldCheck,
  Shuffle,
  Sparkles,
  Terminal,
  TestTube2,
  Waves,
  Webhook,
} from 'lucide-react';
import { FaAws, FaDatabase, FaJava } from 'react-icons/fa6';
import {
  SiApachekafka,
  SiApachemaven,
  SiCss,
  SiDocker,
  SiGit,
  SiGithub,
  SiGithubcopilot,
  SiGoogle,
  SiGreensock,
  SiHibernate,
  SiHtml5,
  SiJavascript,
  SiJunit5,
  SiMysql,
  SiNetlify,
  SiPhp,
  SiPostman,
  SiReact,
  SiSpring,
  SiSpringboot,
  SiSpringsecurity,
  SiTailwindcss,
  SiThreedotjs,
  SiVite,
  SiWordpress,
} from 'react-icons/si';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import InteractiveCubeGrid from './InteractiveCubeGrid';
import { STACK_GROUPS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const SKILL_STYLES = {
  // Backend Development
  'Java 8': { bg: '#E76F00', text: '#FFFFFF', border: '#B85600' },
  'Spring Boot': { bg: '#6DB33F', text: '#0F2406', border: '#4E8C28' },
  'Spring MVC': { bg: '#57A639', text: '#FFFFFF', border: '#3E7A27' },
  'Spring Security': { bg: '#3F8624', text: '#FFFFFF', border: '#2E6619' },
  'Spring Data JPA': { bg: '#4E9A2A', text: '#FFFFFF', border: '#3A781D' },
  Hibernate: { bg: '#C5B682', text: '#1F1B16', border: '#9C8D58' },
  Microservices: { bg: '#ED7C32', text: '#FFFFFF', border: '#C45614' },
  'Spring Cloud Gateway': { bg: '#2D6A4F', text: '#FFFFFF', border: '#1B4332' },
  Eureka: { bg: '#1D4ED8', text: '#FFFFFF', border: '#1E40AF' },
  OpenFeign: { bg: '#2563EB', text: '#FFFFFF', border: '#1D4ED8' },
  Resilience4j: { bg: '#10B981', text: '#042F1E', border: '#059669' },
  'Apache Kafka': { bg: '#3B3537', text: '#FFF1D6', border: '#272324' },
  'REST APIs': { bg: '#F59E0B', text: '#14110E', border: '#D97706' },
  // Database & Data Management
  MySQL: { bg: '#00758F', text: '#FFFFFF', border: '#005569' },
  SQL: { bg: '#336791', text: '#FFFFFF', border: '#244B6B' },
  'Database Design': { bg: '#0F766E', text: '#FFFFFF', border: '#115E59' },
  'Entity Relationships': { bg: '#0369A1', text: '#FFFFFF', border: '#075985' },
  'Query Optimization': { bg: '#0E7490', text: '#FFFFFF', border: '#155E75' },
  // Frontend Development
  'React.js': { bg: '#61DAFB', text: '#0B2229', border: '#27B3DC' },
  'JavaScript ES6+': { bg: '#F7DF1E', text: '#14110E', border: '#C9B307' },
  HTML5: { bg: '#E34F26', text: '#FFFFFF', border: '#B83916' },
  CSS3: { bg: '#1572B6', text: '#FFFFFF', border: '#0F558A' },
  'Tailwind CSS': { bg: '#06B6D4', text: '#04242B', border: '#0891B2' },
  Vite: { bg: '#646CFF', text: '#FFFFFF', border: '#464EE0' },
  // Web Development & Design
  'Responsive Web Design': { bg: '#EA580C', text: '#FFFFFF', border: '#C2410C' },
  WordPress: { bg: '#21759B', text: '#FFFFFF', border: '#165370' },
  PHP: { bg: '#777BB4', text: '#FFFFFF', border: '#565A91' },
  GSAP: { bg: '#88CE02', text: '#122204', border: '#6AA300' },
  'Three.js': { bg: '#475569', text: '#FFFFFF', border: '#334155' },
  Lenis: { bg: '#FF5A5F', text: '#FFFFFF', border: '#D93E43' },
  'On-Page SEO': { bg: '#0D9488', text: '#FFFFFF', border: '#0F766E' },
  // Cloud & DevOps
  'AWS (EC2, S3, RDS)': { bg: '#FF9900', text: '#14110E', border: '#CC7A00' },
  Docker: { bg: '#2496ED', text: '#FFFFFF', border: '#1273BF' },
  Maven: { bg: '#C71A36', text: '#FFFFFF', border: '#9C1329' },
  Netlify: { bg: '#00AD9F', text: '#FFFFFF', border: '#00877C' },
  Git: { bg: '#F05032', text: '#FFFFFF', border: '#C2351B' },
  GitHub: { bg: '#334155', text: '#FFFFFF', border: '#1E293B' },
  // Testing & Development Tools
  JUnit: { bg: '#25A162', text: '#FFFFFF', border: '#187D49' },
  Mockito: { bg: '#15803D', text: '#FFFFFF', border: '#166534' },
  Postman: { bg: '#FF6C37', text: '#FFFFFF', border: '#D44D1C' },
  'API Testing': { bg: '#D97706', text: '#FFFFFF', border: '#B45309' },
  Debugging: { bg: '#B91C1C', text: '#FFFFFF', border: '#991B1B' },
  'Agile Development': { bg: '#0284C7', text: '#FFFFFF', border: '#0369A1' },
  // AI Development Tools
  'GitHub Copilot': { bg: '#24292F', text: '#FFF3DC', border: '#14110E' },
  'OpenAI Codex': { bg: '#6D28D9', text: '#FFFFFF', border: '#5B21B6' },
  ChatGPT: { bg: '#10A37F', text: '#FFFFFF', border: '#0B7A5E' },
  'Google Antigravity': { bg: '#2563EB', text: '#FFFFFF', border: '#1D4ED8' },
};

const DEFAULT_SKILL_STYLE = {
  bg: '#ED7C32',
  text: '#FFFFFF',
  border: '#C85614',
};

const SKILL_ICONS = {
  // Backend Development
  'Java 8': FaJava,
  'Spring Boot': SiSpringboot,
  'Spring MVC': Layers,
  'Spring Security': SiSpringsecurity,
  'Spring Data JPA': SiSpring,
  Hibernate: SiHibernate,
  Microservices: Blocks,
  'Spring Cloud Gateway': Network,
  Eureka: SiSpring,
  OpenFeign: PlugZap,
  Resilience4j: ShieldCheck,
  'Apache Kafka': SiApachekafka,
  'REST APIs': Webhook,
  // Database & Data Management
  MySQL: SiMysql,
  SQL: FaDatabase,
  'Database Design': Database,
  'Entity Relationships': GitFork,
  'Query Optimization': Gauge,
  // Frontend Development
  'React.js': SiReact,
  'JavaScript ES6+': SiJavascript,
  HTML5: SiHtml5,
  CSS3: SiCss,
  'Tailwind CSS': SiTailwindcss,
  Vite: SiVite,
  // Web Development & Design
  'Responsive Web Design': MonitorSmartphone,
  WordPress: SiWordpress,
  PHP: SiPhp,
  GSAP: SiGreensock,
  'Three.js': SiThreedotjs,
  Lenis: Waves,
  'On-Page SEO': SearchCheck,
  // Cloud & DevOps
  'AWS (EC2, S3, RDS)': FaAws,
  Docker: SiDocker,
  Maven: SiApachemaven,
  Netlify: SiNetlify,
  Git: SiGit,
  GitHub: SiGithub,
  // Testing & Development Tools
  JUnit: SiJunit5,
  Mockito: FlaskConical,
  Postman: SiPostman,
  'API Testing': TestTube2,
  Debugging: Bug,
  'Agile Development': IterationCw,
  // AI Development Tools
  'GitHub Copilot': SiGithubcopilot,
  'OpenAI Codex': Terminal,
  ChatGPT: Bot,
  'Google Antigravity': SiGoogle,
};

const ALL_SKILLS = STACK_GROUPS.flatMap((g) => g.items);

export default function SkillsSection() {
  const sectionRef = useRef(null);
  const arenaRef = useRef(null);
  const headerRef = useRef(null);
  const pillRefs = useRef(new Map());
  const bodyRefs = useRef(new Map());
  const bodiesRef = useRef([]);
  const rafRef = useRef(null);
  const dragRef = useRef(null);
  const zeroGRef = useRef(false);
  const restoringRef = useRef(false);

  const [collapsed, setCollapsed] = useState(false);
  const [zeroG, setZeroG] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState('');
  const [draggingName, setDraggingName] = useState('');
  const [sandboxHeight, setSandboxHeight] = useState(null);
  const [fallenList, setFallenList] = useState([]);

  useEffect(() => {
    zeroGRef.current = zeroG;
    if (!zeroG && collapsed) {
      bodiesRef.current.forEach((b) => {
        b.vy += 45;
      });
    }
  }, [zeroG, collapsed]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true,
        },
      });

      tl.from('.skills-reveal', {
        y: 16,
        opacity: 0,
        duration: 0.48,
        stagger: 0.05,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      }).from(
        '.skill-chip-reveal',
        {
          y: 12,
          scale: 0.94,
          opacity: 0,
          duration: 0.34,
          stagger: 0.01,
          ease: 'back.out(1.3)',
          clearProps: 'transform,opacity',
        },
        '-=0.25'
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const setPillRef = (name) => (el) => {
    if (el) pillRefs.current.set(name, el);
    else pillRefs.current.delete(name);
  };

  const setBodyRef = (name) => (el) => {
    if (el) bodyRefs.current.set(name, el);
    else bodyRefs.current.delete(name);
  };

  // Physics bounds strictly inside the max-w-6xl arena container
  const getArenaBounds = useCallback(() => {
    const arena = arenaRef.current;
    const hdr = headerRef.current;
    if (!arena) return { width: 960, height: 520, minY: 120, padX: 24 };
    const arenaRect = arena.getBoundingClientRect();
    const hdrRect = hdr?.getBoundingClientRect();
    const minY = hdrRect ? Math.max(80, hdrRect.bottom - arenaRect.top + 12) : 110;
    const padX = arenaRect.width < 640 ? 16 : 24;
    return {
      width: arenaRect.width,
      height: arenaRect.height,
      minY,
      padX,
    };
  }, []);

  const syncBodyDOM = useCallback((body) => {
    const el = bodyRefs.current.get(body.name);
    if (!el) return;
    const isDragged = dragRef.current?.name === body.name;
    el.style.transform = `translate3d(${body.x.toFixed(1)}px, ${body.y.toFixed(1)}px, 0) rotate(${body.angle.toFixed(2)}deg) scale(${isDragged ? 1.07 : 1})`;
  }, []);

  // 2D Physics Sandbox Loop confined inside max-w-6xl arena
  useEffect(() => {
    if (!collapsed || fallenList.length === 0) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      bodiesRef.current.forEach(syncBodyDOM);
      return undefined;
    }

    let lastTime = performance.now();

    const step = (now) => {
      const dt = Math.min(0.032, (now - lastTime) / 1000);
      lastTime = now;

      const bounds = getArenaBounds();
      const { padX } = bounds;
      const floorGap = 16;
      const gravity = zeroGRef.current ? 0 : 1950;
      const bodies = bodiesRef.current;
      const activeDrag = dragRef.current;

      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        if (activeDrag && activeDrag.name === b.name) continue;

        b.vy += gravity * dt;

        if (zeroGRef.current) {
          b.vx *= 0.994;
          b.vy *= 0.994;
          b.vAngle *= 0.985;
        } else {
          b.vx *= 0.992;
          b.vAngle *= 0.95;
        }

        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.angle += b.vAngle * dt;

        if (b.angle > 34) {
          b.angle = 34;
          b.vAngle *= -0.4;
        } else if (b.angle < -34) {
          b.angle = -34;
          b.vAngle *= -0.4;
        }

        const maxX = Math.max(padX, bounds.width - b.w - padX);
        const maxY = Math.max(bounds.minY, bounds.height - b.h - floorGap);

        if (b.x < padX) {
          b.x = padX;
          b.vx = Math.abs(b.vx) * (zeroGRef.current ? 0.85 : 0.52);
          b.vAngle += b.vy * 0.04;
        } else if (b.x > maxX) {
          b.x = maxX;
          b.vx = -Math.abs(b.vx) * (zeroGRef.current ? 0.85 : 0.52);
          b.vAngle -= b.vy * 0.04;
        }

        if (b.y < bounds.minY) {
          b.y = bounds.minY;
          b.vy = Math.abs(b.vy) * (zeroGRef.current ? 0.85 : 0.45);
        }

        if (b.y >= maxY) {
          b.y = maxY;
          if (Math.abs(b.vy) > 45) {
            b.vy = -Math.abs(b.vy) * (zeroGRef.current ? 0.85 : 0.36);
          } else {
            b.vy = 0;
          }
          if (!zeroGRef.current) {
            b.vx *= 0.88;
            b.vAngle *= 0.78;
            if (Math.abs(b.vx) < 4) b.vx = 0;
            if (Math.abs(b.vAngle) < 2) b.vAngle = 0;
          }
        }
      }

      for (let pass = 0; pass < 2; pass++) {
        for (let i = 0; i < bodies.length; i++) {
          for (let j = i + 1; j < bodies.length; j++) {
            const a = bodies[i];
            const b = bodies[j];

            const gap = 4;
            const ox = Math.min(a.x + a.w + gap, b.x + b.w + gap) - Math.max(a.x, b.x);
            const oy = Math.min(a.y + a.h + gap, b.y + b.h + gap) - Math.max(a.y, b.y);
            if (ox <= 0 || oy <= 0) continue;

            const aDragged = activeDrag && activeDrag.name === a.name;
            const bDragged = activeDrag && activeDrag.name === b.name;

            if (ox < oy) {
              const dir = a.x + a.w * 0.5 < b.x + b.w * 0.5 ? -1 : 1;
              if (aDragged) {
                b.x -= dir * ox;
                b.vx = (a.vx || -dir * 180) * 0.85;
              } else if (bDragged) {
                a.x += dir * ox;
                a.vx = (b.vx || dir * 180) * 0.85;
              } else {
                a.x += dir * ox * 0.5;
                b.x -= dir * ox * 0.5;
                const avgVx = (a.vx + b.vx) * 0.5;
                const relVx = a.vx - b.vx;
                a.vx = avgVx - relVx * 0.35;
                b.vx = avgVx + relVx * 0.35;
              }
            } else {
              const dir = a.y + a.h * 0.5 < b.y + b.h * 0.5 ? -1 : 1;
              if (aDragged) {
                b.y -= dir * oy;
                b.vy = (a.vy || -dir * 180) * 0.8;
                b.vx += ((b.x + b.w * 0.5) - (a.x + a.w * 0.5)) * 1.4;
              } else if (bDragged) {
                a.y += dir * oy;
                a.vy = (b.vy || dir * 180) * 0.8;
                a.vx += ((a.x + a.w * 0.5) - (b.x + b.w * 0.5)) * 1.4;
              } else {
                a.y += dir * oy * 0.5;
                b.y -= dir * oy * 0.5;
                const relVy = a.vy - b.vy;
                if ((dir < 0 && relVy > 0) || (dir > 0 && relVy < 0)) {
                  const avgVy = (a.vy + b.vy) * 0.5;
                  a.vy = avgVy - relVy * 0.25;
                  b.vy = avgVy + relVy * 0.25;
                }
                const dxCenter = (a.x + a.w * 0.5) - (b.x + b.w * 0.5);
                if (Math.abs(dxCenter) > 4) {
                  a.vx += Math.sign(dxCenter) * 14 * dt * 60;
                  b.vx -= Math.sign(dxCenter) * 14 * dt * 60;
                }
              }
            }

            const maxX = Math.max(padX, bounds.width - a.w - padX);
            const maxY = Math.max(bounds.minY, bounds.height - a.h - floorGap);
            a.x = Math.min(maxX, Math.max(padX, a.x));
            a.y = Math.min(maxY, Math.max(bounds.minY, a.y));

            const maxXb = Math.max(padX, bounds.width - b.w - padX);
            const maxYb = Math.max(bounds.minY, bounds.height - b.h - floorGap);
            b.x = Math.min(maxXb, Math.max(padX, b.x));
            b.y = Math.min(maxYb, Math.max(bounds.minY, b.y));
          }
        }
      }

      for (let i = 0; i < bodies.length; i++) {
        syncBodyDOM(bodies[i]);
      }

      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
    const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 250);

    return () => {
      clearTimeout(refreshTimer);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    };
  }, [collapsed, fallenList, getArenaBounds, syncBodyDOM]);

  // Keep fallen pills inside arena bounds on mobile rotation / viewport resize
  useEffect(() => {
    if (!collapsed) return undefined;

    const onResize = () => {
      const bounds = getArenaBounds();
      const { padX } = bounds;
      const floorGap = 16;
      bodiesRef.current.forEach((b) => {
        const maxX = Math.max(padX, bounds.width - b.w - padX);
        const maxY = Math.max(bounds.minY, bounds.height - b.h - floorGap);
        b.x = Math.min(maxX, Math.max(padX, b.x));
        b.y = Math.min(maxY, Math.max(bounds.minY, b.y));
        syncBodyDOM(b);
      });
    };

    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [collapsed, getArenaBounds, syncBodyDOM]);

  const handleSkillClick = (clickedName) => {
    if (collapsed) return;
    const arena = arenaRef.current;
    if (!arena) return;

    const arenaRect = arena.getBoundingClientRect();
    const hdrRect = headerRef.current?.getBoundingClientRect();
    const headerHeight = hdrRect ? hdrRect.bottom - arenaRect.top : 120;
    const initialBodies = [];

    STACK_GROUPS.forEach((group) => {
      group.items.forEach((item) => {
        const node = pillRefs.current.get(item);
        if (!node) return;
        const r = node.getBoundingClientRect();
        const isClicked = item === clickedName;
        initialBodies.push({
          name: item,
          x: r.left - arenaRect.left,
          y: r.top - arenaRect.top,
          homeX: r.left - arenaRect.left,
          homeY: r.top - arenaRect.top,
          w: r.width,
          h: r.height,
          vx: (Math.random() - 0.5) * (isClicked ? 240 : 130),
          vy: isClicked ? -190 : -40 + Math.random() * 60,
          angle: 0,
          vAngle: (Math.random() - 0.5) * 90,
        });
      });
    });

    const targetHeight = Math.max(arenaRect.height, headerHeight + 360);
    restoringRef.current = false;
    bodiesRef.current = initialBodies;
    setSandboxHeight(targetHeight);
    setSelectedSkill(clickedName);
    setZeroG(false);
    setFallenList(initialBodies.map((b) => b.name));
    setCollapsed(true);
  };

  const handlePillPointerDown = (name, e) => {
    if (restoringRef.current) return;
    e.preventDefault();
    const body = bodiesRef.current.find((b) => b.name === name);
    const arena = arenaRef.current;
    if (!body || !arena) return;

    e.currentTarget.setPointerCapture?.(e.pointerId);
    const arenaRect = arena.getBoundingClientRect();
    const pointerX = e.clientX - arenaRect.left;
    const pointerY = e.clientY - arenaRect.top;

    setSelectedSkill(name);
    setDraggingName(name);

    dragRef.current = {
      name,
      pointerId: e.pointerId,
      offsetX: pointerX - body.x,
      offsetY: pointerY - body.y,
      lastX: pointerX,
      lastY: pointerY,
      lastTime: performance.now(),
      vx: 0,
      vy: 0,
    };
  };

  const handlePillPointerMove = (name, e) => {
    const drag = dragRef.current;
    if (!drag || drag.name !== name || drag.pointerId !== e.pointerId) return;

    const arena = arenaRef.current;
    const body = bodiesRef.current.find((b) => b.name === name);
    if (!arena || !body) return;

    const arenaRect = arena.getBoundingClientRect();
    const bounds = getArenaBounds();
    const pointerX = e.clientX - arenaRect.left;
    const pointerY = e.clientY - arenaRect.top;
    const now = performance.now();
    const dt = Math.max(0.008, (now - drag.lastTime) / 1000);

    const newVx = (pointerX - drag.lastX) / dt;
    const newVy = (pointerY - drag.lastY) / dt;
    drag.vx = drag.vx * 0.45 + newVx * 0.55;
    drag.vy = drag.vy * 0.45 + newVy * 0.55;

    const { padX } = bounds;
    const maxX = Math.max(padX, bounds.width - body.w - padX);
    const maxY = Math.max(bounds.minY, bounds.height - body.h - 16);

    body.x = Math.min(maxX, Math.max(padX, pointerX - drag.offsetX));
    body.y = Math.min(maxY, Math.max(bounds.minY, pointerY - drag.offsetY));
    body.vx = drag.vx;
    body.vy = drag.vy;
    body.angle = Math.max(-18, Math.min(18, drag.vx * 0.018));
    body.vAngle = 0;

    drag.lastX = pointerX;
    drag.lastY = pointerY;
    drag.lastTime = now;
    syncBodyDOM(body);
  };

  const handlePillPointerUp = (name, e) => {
    const drag = dragRef.current;
    if (!drag || drag.name !== name) return;

    e.currentTarget.releasePointerCapture?.(e.pointerId);
    const body = bodiesRef.current.find((b) => b.name === name);
    if (body) {
      const clampVel = (v) => Math.max(-1400, Math.min(1400, v));
      body.vx = clampVel(drag.vx);
      body.vy = clampVel(drag.vy);
      body.vAngle = Math.max(-180, Math.min(180, body.vx * 0.14));
    }
    dragRef.current = null;
    setDraggingName('');
  };

  const handleToss = () => {
    if (restoringRef.current) return;
    bodiesRef.current.forEach((b) => {
      b.vx = (Math.random() - 0.5) * 680;
      b.vy = -480 - Math.random() * 440;
      b.vAngle = (Math.random() - 0.5) * 260;
    });
  };

  const handleRestore = () => {
    if (restoringRef.current) return;
    restoringRef.current = true;

    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    dragRef.current = null;
    setDraggingName('');
    setZeroG(false);

    const finishRestore = () => {
      restoringRef.current = false;
      setCollapsed(false);
      setFallenList([]);
      setSelectedSkill('');
      setSandboxHeight(null);
      bodiesRef.current = [];
      requestAnimationFrame(() => ScrollTrigger.refresh());
    };

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || bodiesRef.current.length === 0) {
      finishRestore();
      return;
    }

    const tl = gsap.timeline({ onComplete: finishRestore });
    bodiesRef.current.forEach((body, idx) => {
      const el = bodyRefs.current.get(body.name);
      if (!el) return;
      tl.to(
        el,
        {
          x: body.homeX,
          y: body.homeY,
          rotation: 0,
          scale: 1,
          duration: 0.56,
          ease: 'power3.inOut',
        },
        idx * 0.008
      );
    });
  };

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[#E3D4B8] bg-cream pt-14 pb-0 text-[#14110E] sm:pt-24 sm:pb-0"
    >
      {/* Same interactive pixel cube grid pattern as About & Experience */}
      <InteractiveCubeGrid />

      {/* Subtle warm radial backdrop accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/4 z-0 h-96 w-96 rounded-full bg-orange/10 blur-3xl"
      />

      {/* max-w-6xl Content & Contained Physics Arena */}
      <div
        ref={arenaRef}
        style={collapsed && sandboxHeight ? { height: `${sandboxHeight}px` } : undefined}
        className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8"
      >
        <div data-exclude-pixels="true" className={collapsed ? 'h-full' : undefined}>
          {/* Header + Playground Controls */}
          <div
            ref={headerRef}
            className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
          >
            <div className="max-w-2xl">
              <div className="skills-reveal flex items-center gap-3">
                <span aria-hidden="true" className="h-[2px] w-10 bg-orange" />
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-orange-text">
                  Skills
                </span>
              </div>
              <h2 className="skills-reveal mt-2 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                Tools &amp; <span className="text-orange-hover">Technologies</span>
              </h2>
              <p className="skills-reveal mt-2.5 text-sm leading-relaxed text-[#14110E]/85 sm:text-base">
                Full-stack technologies, microservices architectures, frontend motion tools, and
                cloud workflows I use to build and ship scalable production applications. Click any
                skill to drop them.
              </p>
            </div>

            {collapsed && (
              <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
                <button
                  type="button"
                  onClick={handleToss}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-btn border border-sand bg-surface px-3 py-1.5 text-[11px] font-semibold text-ink shadow-sm transition-colors duration-200 hover:border-orange hover:text-orange-text sm:px-3.5 sm:py-2 sm:text-xs"
                >
                  <Shuffle className="h-3.5 w-3.5 text-orange-text" aria-hidden="true" />
                  <span>Toss</span>
                </button>

                <button
                  type="button"
                  onClick={() => setZeroG((prev) => !prev)}
                  aria-pressed={zeroG}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-btn border px-3 py-1.5 text-[11px] font-semibold shadow-sm transition-colors duration-200 sm:px-3.5 sm:py-2 sm:text-xs ${
                    zeroG
                      ? 'border-orange-hover bg-orange-hover text-[#FFFDF8]'
                      : 'border-sand bg-surface text-ink hover:border-orange hover:text-orange-text'
                  }`}
                >
                  <Sparkles
                    className={`h-3.5 w-3.5 ${zeroG ? 'text-[#FFFDF8]' : 'text-orange-text'}`}
                    aria-hidden="true"
                  />
                  <span>{zeroG ? 'Gravity On' : 'Zero-G'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleRestore}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-btn bg-orange-hover px-3 py-1.5 text-[11px] font-semibold text-[#FFFDF8] shadow-sm transition-colors duration-200 hover:bg-orange-text sm:px-3.5 sm:py-2 sm:text-xs"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Restore</span>
                </button>
              </div>
            )}
          </div>

          {/* Clean Colored Skill Cloud (No Headings, No Lines, No Card Boxes) */}
          {!collapsed && (
            <div className="skills-reveal mt-6 flex flex-wrap items-center gap-2 pb-14 sm:mt-8 sm:gap-3.5 sm:pb-20">
              {ALL_SKILLS.map((item) => {
                const style = SKILL_STYLES[item] || DEFAULT_SKILL_STYLE;
                const SkillIcon = SKILL_ICONS[item] || Sparkles;
                return (
                  <button
                    key={item}
                    ref={setPillRef(item)}
                    type="button"
                    onClick={() => handleSkillClick(item)}
                    style={{
                      backgroundColor: style.bg,
                      color: style.text,
                      borderColor: style.border,
                      boxShadow:
                        'inset 0 1px 0 rgba(255,255,255,0.24), 0 3px 0 rgba(20,17,14,0.16)',
                    }}
                    className="skill-chip-reveal inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-tag border px-3 py-1.5 text-xs font-semibold transition-transform duration-150 hover:-translate-y-1 hover:scale-[1.03] active:translate-y-0.5 sm:gap-2 sm:px-4 sm:py-2 sm:text-[13px]"
                  >
                    <SkillIcon className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
                    <span>{item}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Collapsed Draggable Pills Confined Strictly Inside max-w-6xl */}
        {collapsed && (
          <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
            {fallenList.map((name) => {
              const style = SKILL_STYLES[name] || DEFAULT_SKILL_STYLE;
              const SkillIcon = SKILL_ICONS[name] || Sparkles;
              const isDragging = draggingName === name;
              const isSelected = selectedSkill === name;
              return (
                <button
                  key={name}
                  ref={setBodyRef(name)}
                  type="button"
                  onPointerDown={(e) => handlePillPointerDown(name, e)}
                  onPointerMove={(e) => handlePillPointerMove(name, e)}
                  onPointerUp={(e) => handlePillPointerUp(name, e)}
                  onPointerCancel={(e) => handlePillPointerUp(name, e)}
                  style={{
                    backgroundColor: style.bg,
                    color: style.text,
                    borderColor: isDragging || isSelected ? '#14110E' : style.border,
                    boxShadow: isDragging
                      ? '0 14px 28px rgba(20,17,14,0.24)'
                      : 'inset 0 1px 0 rgba(255,255,255,0.22), 0 4px 10px rgba(20,17,14,0.14)',
                    touchAction: 'none',
                  }}
                  className={`pointer-events-auto absolute left-0 top-0 inline-flex select-none items-center gap-1.5 whitespace-nowrap rounded-tag border px-3 py-1.5 text-xs font-semibold sm:gap-2 sm:px-4 sm:py-2 sm:text-[13px] ${
                    isDragging ? 'z-40 cursor-grabbing' : 'z-20 cursor-grab'
                  }`}
                >
                  <SkillIcon className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
                  <span>{name}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
