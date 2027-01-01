import React, { useEffect, useRef } from 'react';
import { PortfolioScene } from '../three/PortfolioScene.js';
import { soundEngine } from '../utils/soundEngine.js';

const INTERACTIVE_UI_SELECTOR =
  'button, a, input, textarea, select, label, [role="button"], [data-interactive]';

function isInteractiveElement(target) {
  return Boolean(target && typeof target.closest === 'function' && target.closest(INTERACTIVE_UI_SELECTOR));
}

export function WebGLCanvas({
  scrollProgress = 0,
  mode = 'prism',
  mood,
  onObjectInteract,
  onHoverChange,
  onSceneReady,
  className = '',
}) {
  const canvasRef = useRef(null);
  const sceneRef = useRef(null);
  const callbacksRef = useRef({ onObjectInteract, onHoverChange, onSceneReady });

  useEffect(() => {
    callbacksRef.current = { onObjectInteract, onHoverChange, onSceneReady };
  }, [onObjectInteract, onHoverChange, onSceneReady]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const scene = new PortfolioScene(canvas, {
      initialMode: mode,
      mood,
      onObjectInteract: (info) => {
        if (info?.type === 'core') {
          soundEngine.playPortal();
        } else {
          soundEngine.playClick();
        }
        callbacksRef.current.onObjectInteract?.(info);
      },
      onHoverChange: (hitInfo) => {
        if (hitInfo) {
          soundEngine.playHover();
        }
        callbacksRef.current.onHoverChange?.(hitInfo);
      },
    });

    sceneRef.current = scene;
    scene.setScrollProgress(scrollProgress);
    callbacksRef.current.onSceneReady?.(scene);

    const handlePointerMove = (e) => {
      const overUI = isInteractiveElement(e.target);
      scene.handlePointerMove(e.clientX, e.clientY, overUI);
    };

    const handleTouchStart = (e) => {
      if (e.touches && e.touches.length > 0) {
        const touch = e.touches[0];
        scene.handleTouchStart(touch.clientX, touch.clientY);
      }
    };

    const handleTouchMove = (e) => {
      if (e.touches && e.touches.length > 0) {
        const touch = e.touches[0];
        scene.handleTouchMove(touch.clientX, touch.clientY);
      }
    };

    const handleWindowClick = (e) => {
      // Never intercept clicks intended for interactive UI controls, links, cards, or inputs
      if (isInteractiveElement(e.target)) return;

      const result = scene.handleClick(e.clientX, e.clientY);
      if (!result?.hit) {
        soundEngine.playBurst();
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('click', handleWindowClick);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('click', handleWindowClick);

      scene.dispose();
      sceneRef.current = null;
    };
    // Mount WebGL context once; live updates happen via dedicated prop effects below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    sceneRef.current?.setScrollProgress(scrollProgress);
  }, [scrollProgress]);

  useEffect(() => {
    if (mode) {
      sceneRef.current?.setMode(mode);
    }
  }, [mode]);

  useEffect(() => {
    if (mood) {
      sceneRef.current?.setMood(mood);
    }
  }, [mood]);

  return (
    <div
      className={`fixed inset-0 z-0 pointer-events-none select-none overflow-hidden ${className}`}
      aria-hidden="false"
    >
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Interactive 3D WebGL portfolio scene with a morphing geometric prism, orbital rings, and starfield"
        className="block w-full h-full"
      />
    </div>
  );
}

export default WebGLCanvas;
