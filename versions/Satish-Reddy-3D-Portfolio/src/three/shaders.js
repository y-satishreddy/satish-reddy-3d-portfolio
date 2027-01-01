// Custom GLSL shaders for the 3D WebGL portfolio centerpiece and bokeh starfield.
// Compatible with both WebGL1 and WebGL2 contexts in Three.js.

export const coreVertexShader = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uShockwave;
  uniform float uMorph;
  uniform float uHovered;

  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  varying float vDisplacement;
  varying float vShockwaveRing;

  // Compact 3D harmonic noise for smooth organic surface ripples
  float gyroidNoise(vec3 p) {
    return dot(sin(p), cos(p.yzx));
  }

  float fbmHarmonic(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 3; i++) {
      v += a * gyroidNoise(p);
      p = p * 2.07 + vec3(1.7, 9.2, 4.3);
      a *= 0.48;
    }
    return v;
  }

  void main() {
    vUv = uv;

    vec3 pos = position;
    vec3 norm = normalize(normal);

    // Continuous harmonic wave displacement
    float waveA = fbmHarmonic(norm * 2.3 + vec3(uTime * 0.45, -uTime * 0.35, uTime * 0.25));
    float waveB = sin(pos.y * 3.4 - uTime * 1.4) * cos(pos.x * 2.8 + uTime * 1.1) * 0.14;

    // Pointer proximity influence (maps NDC mouse into subtle directional pull & ripple)
    vec3 mouseDir = normalize(vec3(uMouse.x * 1.3, uMouse.y * 1.3, 0.9));
    float mouseAlign = max(0.0, dot(norm, mouseDir));
    float mouseRipple = pow(mouseAlign, 3.0) * (0.14 + 0.08 * uHovered);

    // Click shockwave traveling from center/equator outward along surface
    float shockDist = abs(length(norm.xy - uMouse * 0.45) - uShockwave * 1.65);
    float shockRing = exp(-shockDist * 7.5) * sin(uShockwave * 3.14159265);
    float shockPulse = shockRing * 0.26;

    float totalDisp = (waveA * 0.13 + waveB) * (0.7 + 0.55 * uMorph) + mouseRipple + shockPulse;
    pos += norm * totalDisp;

    vDisplacement = totalDisp;
    vShockwaveRing = shockRing;

    vec4 worldPosition = modelMatrix * vec4(pos, 1.0);
    vWorldPos = worldPosition.xyz;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    vViewPosition = -mvPosition.xyz;
    vNormal = normalize(normalMatrix * norm);

    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const coreFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uShockwave;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;
  uniform float uOpacity;
  uniform float uHovered;

  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  varying float vDisplacement;
  varying float vShockwaveRing;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);

    // Fresnel edge factor
    float ndotv = clamp(dot(normal, viewDir), 0.0, 1.0);
    float fresnel = pow(1.0 - ndotv, 2.65);
    float sharpRim = pow(1.0 - ndotv, 5.0);

    // Iridescent phase shift driven by view angle, world position, displacement, and time
    float iridPhase = fresnel * 2.4 + vDisplacement * 4.2 + vWorldPos.y * 0.35 + uTime * 0.35;
    float mixAB = 0.5 + 0.5 * sin(iridPhase);
    float mixBC = 0.5 + 0.5 * cos(iridPhase * 1.37 + 1.1);

    vec3 iridColor = mix(uColorA, uColorB, mixAB);
    iridColor = mix(iridColor, uColorC, mixBC * 0.72);

    // Pointer-reactive specular highlight
    vec3 lightDir = normalize(vec3(uMouse.x * 2.2 + 0.4, uMouse.y * 2.2 + 0.6, 1.6));
    vec3 halfVec = normalize(lightDir + viewDir);
    float spec = pow(max(dot(normal, halfVec), 0.0), 42.0);

    // Deep obsidian translucent core + luminous iridescent shell
    vec3 obsidianCore = mix(vec3(0.03, 0.04, 0.08), uColorA * 0.22, 0.35);
    vec3 color = mix(obsidianCore, iridColor, fresnel * 0.92 + 0.12);

    // Add rim glow, specular glint, and hover energy boost
    color += uColorB * sharpRim * (0.9 + 0.45 * uHovered);
    color += mix(uColorC, vec3(1.0), 0.55) * spec * 0.75;

    // Traveling click shockwave luminosity
    vec3 shockColor = mix(uColorC, vec3(1.0), 0.6);
    color += shockColor * vShockwaveRing * (1.15 + 0.5 * uShockwave);

    // Subtle energy scanline shimmer
    float scan = 0.96 + 0.04 * sin(vWorldPos.y * 24.0 - uTime * 3.0);
    color *= scan;

    float alpha = clamp((0.52 + fresnel * 0.48 + vShockwaveRing * 0.35) * uOpacity, 0.0, 1.0);
    gl_FragColor = vec4(color, alpha);
  }
`;

export const particleVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec2 uMouse;
  uniform float uShockwave;
  uniform float uSize;

  attribute float aScale;
  attribute float aPhase;
  attribute float aColorMix;

  varying float vAlpha;
  varying float vColorMix;
  varying float vPulse;

  void main() {
    vColorMix = aColorMix;

    vec3 pos = position;

    // Gentle orbital breathing & vertical harmonic drift
    float drift = sin(uTime * 0.45 + aPhase) * 0.22;
    pos.y += drift;
    pos.x += cos(uTime * 0.32 + aPhase * 1.3) * 0.14;

    // Pointer parallax attraction/repulsion in XY
    vec2 toMouse = pos.xy - uMouse * 3.8;
    float distMouse = length(toMouse) + 0.001;
    float mouseInfluence = smoothstep(3.2, 0.0, distMouse);
    pos.xy += normalize(toMouse) * mouseInfluence * 0.32;

    // Radial shockwave burst impulse
    float distCenter = length(pos);
    float waveFront = uShockwave * 18.0;
    float shockBand = exp(-abs(distCenter - waveFront) * 0.65) * sin(uShockwave * 3.14159265);
    pos += normalize(pos + vec3(0.0001)) * shockBand * 1.35;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    float depth = max(-mvPosition.z, 0.8);

    float pulse = 0.65 + 0.35 * sin(uTime * 1.8 + aPhase * 2.0);
    vPulse = pulse;

    // Depth-attenuated bokeh size
    float pointSize = uSize * aScale * uPixelRatio * (0.85 + 0.35 * pulse + shockBand * 0.9) * (10.0 / depth);
    gl_PointSize = clamp(pointSize, 1.0, 44.0);

    // Fade particles very close to or very far from camera
    float nearFade = smoothstep(1.2, 4.0, depth);
    float farFade = 1.0 - smoothstep(24.0, 42.0, depth);
    vAlpha = nearFade * farFade * (0.45 + 0.55 * pulse + shockBand * 0.4);

    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const particleFragmentShader = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;

  varying float vAlpha;
  varying float vColorMix;
  varying float vPulse;

  void main() {
    vec2 centered = gl_PointCoord - vec2(0.5);
    float dist = length(centered);
    if (dist > 0.5) discard;

    // Soft bokeh kernel: bright pinpoint core + velvety outer halo
    float core = smoothstep(0.24, 0.0, dist);
    float halo = pow(smoothstep(0.5, 0.0, dist), 2.1);

    vec3 baseColor = vColorMix < 0.5
      ? mix(uColorA, uColorB, vColorMix * 2.0)
      : mix(uColorB, uColorC, (vColorMix - 0.5) * 2.0);

    vec3 finalColor = mix(baseColor, vec3(1.0), core * 0.55 * vPulse);
    float alpha = (halo * 0.72 + core * 0.48) * vAlpha;

    gl_FragColor = vec4(finalColor, clamp(alpha, 0.0, 1.0));
  }
`;

export const gridVertexShader = /* glsl */ `
  varying vec2 vWorldXZ;

  void main() {
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldXZ = worldPosition.xz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

export const gridFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uShockwave;

  varying vec2 vWorldXZ;

  void main() {
    // Crisp architectural grid lines with fwidth anti-aliasing fallback
    vec2 coord = vWorldXZ * 0.85;
    vec2 grid = abs(fract(coord - 0.5) - 0.5) / max(fwidth(coord), vec2(0.002));
    float line = 1.0 - min(min(grid.x, grid.y), 1.0);

    // Major architectural axis lines every 4 units
    vec2 majorCoord = vWorldXZ * 0.2125;
    vec2 majorGrid = abs(fract(majorCoord - 0.5) - 0.5) / max(fwidth(majorCoord), vec2(0.002));
    float majorLine = 1.0 - min(min(majorGrid.x, majorGrid.y), 1.0);

    float dist = length(vWorldXZ);
    float radialFade = 1.0 - smoothstep(4.5, 22.0, dist);

    // Traveling shockwave ring across the floor grid
    float waveDist = abs(dist - uShockwave * 20.0);
    float waveGlow = exp(-waveDist * 0.9) * sin(uShockwave * 3.14159265);

    vec3 gridCol = mix(uColorA, uColorB, clamp(dist / 18.0, 0.0, 1.0));
    float alpha = (line * 0.14 + majorLine * 0.26 + waveGlow * 0.35) * radialFade;

    if (alpha < 0.004) discard;
    gl_FragColor = vec4(gridCol + waveGlow * 0.35, clamp(alpha, 0.0, 0.55));
  }
`;
