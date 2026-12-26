export const vertexShaders = {
  basic: `
    varying vec2 vUv;
    varying vec3 vNormal;
    varying vec3 vWorldPosition;

    void main() {
      vUv = uv;
      vNormal = normalize(normalMatrix * normal);
      vec4 worldPosition = modelMatrix * vec4(position, 1.0);
      vWorldPosition = worldPosition.xyz;
      gl_Position = projectionMatrix * viewMatrix * worldPosition;
    }
  `,

  noise: `
    varying vec2 vUv;
    varying vec3 vNormal;
    varying vec3 vWorldPosition;
    uniform float uTime;
    uniform float uNoiseScale;
    uniform float uNoiseStrength;

    // Simplex 3D Noise by Ian McEwan, Ashima Arts
    vec4 permute(vec4 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
    vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

    float snoise(vec3 v) {
      const vec2 C = vec2(1.0/6.0, 1.0/3.0);
      const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

      vec3 i = floor(v + dot(v, C.yyy));
      vec3 x0 = v - i + dot(i, C.xxx);

      vec3 g = step(x0.yzx, x0.xyz);
      vec3 l = 1.0 - g;
      vec3 i1 = min(g.xyz, l.zxy);
      vec3 i2 = max(g.xyz, l.zxy);

      vec3 x1 = x0 - i1 + C.xxx;
      vec3 x2 = x0 - i2 + C.yyy;
      vec3 x3 = x0 - D.yyy;

      i = mod(i, 289.0);
      vec4 p = permute(permute(permute(
        i.z + vec4(0.0, i1.z, i2.z, 1.0))
        + i.y + vec4(0.0, i1.y, i2.y, 1.0))
        + i.x + vec4(0.0, i1.x, i2.x, 1.0));

      float n_ = 1.0/7.0;
      vec3 ns = n_ * D.wyz - D.xzx;

      vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
      vec4 x_ = floor(j * ns.z);
      vec4 y_ = floor(j - 7.0 * x_);
      vec4 x = x_ * ns.x + ns.yyyy;
      vec4 y = y_ * ns.x + ns.yyyy;
      vec4 h = 1.0 - abs(x) - abs(y);

      vec4 b0 = vec4(x.xy, y.xy);
      vec4 b1 = vec4(x.zw, y.zw);
      vec4 s0 = floor(b0) * 2.0 + 1.0;
      vec4 s1 = floor(b1) * 2.0 + 1.0;
      vec4 sh = -step(h, vec4(0.0));

      vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
      vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

      vec3 p0 = vec3(a0.xy, h.x);
      vec3 p1 = vec3(a0.zw, h.y);
      vec3 p2 = vec3(a1.xy, h.z);
      vec3 p3 = vec3(a1.zw, h.w);

      vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
      p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;

      vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
      m = m * m;
      return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
    }

    void main() {
      vUv = uv;
      vNormal = normalize(normalMatrix * normal);
      vec4 worldPosition = modelMatrix * vec4(position, 1.0);
      vWorldPosition = worldPosition.xyz;

      float noise = snoise(vWorldPosition * uNoiseScale + uTime * 0.1) * uNoiseStrength;
      vec3 displacedPosition = position + normal * noise;

      gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(displacedPosition, 1.0);
    }
  `,

  parallax: `
    varying vec2 vUv;
    uniform float uScrollProgress;
    uniform float uParallaxStrength;

    void main() {
      vUv = uv;
      vec3 pos = position;
      pos.z += uScrollProgress * uParallaxStrength;
      gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(pos, 1.0);
    }
  `,
};

export const fragmentShaders = {
  basic: `
    varying vec2 vUv;
    varying vec3 vNormal;
    varying vec3 vWorldPosition;
    uniform vec3 uColor;
    uniform float uOpacity;

    void main() {
      vec3 color = uColor;
      float fresnel = pow(1.0 - abs(dot(vNormal, normalize(vWorldPosition))), 3.0);
      color += vec3(fresnel * 0.3);
      gl_FragColor = vec4(color, uOpacity);
    }
  `,

  gold: `
    varying vec2 vUv;
    varying vec3 vNormal;
    varying vec3 vWorldPosition;
    uniform float uTime;
    uniform vec3 uBaseColor;
    uniform vec3 uHighlightColor;

    void main() {
      float fresnel = pow(1.0 - abs(dot(vNormal, normalize(vWorldPosition))), 2.0);
      vec3 color = mix(uBaseColor, uHighlightColor, fresnel);
      color += vec3(fresnel * 0.5) * sin(uTime * 2.0 + vWorldPosition.x * 10.0) * 0.1;
      gl_FragColor = vec4(color, 1.0);
    }
  `,

  iridescent: `
    varying vec2 vUv;
    varying vec3 vNormal;
    varying vec3 vWorldPosition;
    uniform float uTime;
    uniform float uIntensity;

    vec3 iridescence(float thickness, vec3 viewDir, vec3 normal) {
      float n1 = 1.0;
      float n2 = 1.33;
      float cosTheta1 = dot(-viewDir, normal);
      float sinTheta2 = n1 / n2 * sqrt(1.0 - cosTheta1 * cosTheta1);
      float cosTheta2 = sqrt(1.0 - sinTheta2 * sinTheta2);
      float pathDiff = 2.0 * n2 * thickness * cosTheta2;
      float phase = pathDiff / 550.0 * 2.0 * 3.14159;
      vec3 color = vec3(
        sin(phase + 0.0),
        sin(phase + 2.094),
        sin(phase + 4.188)
      );
      return color * 0.5 + 0.5;
    }

    void main() {
      vec3 viewDir = normalize(vWorldPosition - cameraPosition);
      vec3 color = iridescence(300.0, viewDir, vNormal) * uIntensity;
      color += vec3(0.1) * pow(1.0 - abs(dot(vNormal, viewDir)), 3.0);
      gl_FragColor = vec4(color, 1.0);
    }
  `,

  gradient: `
    varying vec2 vUv;
    uniform vec3 uColorTop;
    uniform vec3 uColorBottom;
    uniform float uTime;

    void main() {
      float gradient = vUv.y;
      gradient += sin(uTime * 0.5 + vUv.x * 10.0) * 0.02;
      vec3 color = mix(uColorBottom, uColorTop, gradient);
      gl_FragColor = vec4(color, 1.0);
    }
  `,

  noise: `
    varying vec2 vUv;
    varying vec3 vNormal;
    varying vec3 vWorldPosition;
    uniform float uTime;
    uniform vec3 uColorA;
    uniform vec3 uColorB;
    uniform float uNoiseScale;

    // Simplex 3D Noise
    vec4 permute(vec4 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
    vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

    float snoise(vec3 v) {
      const vec2 C = vec2(1.0/6.0, 1.0/3.0);
      const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
      vec3 i = floor(v + dot(v, C.yyy));
      vec3 x0 = v - i + dot(i, C.xxx);
      vec3 g = step(x0.yzx, x0.xyz);
      vec3 l = 1.0 - g;
      vec3 i1 = min(g.xyz, l.zxy);
      vec3 i2 = max(g.xyz, l.zxy);
      vec3 x1 = x0 - i1 + C.xxx;
      vec3 x2 = x0 - i2 + C.yyy;
      vec3 x3 = x0 - D.yyy;
      i = mod(i, 289.0);
      vec4 p = permute(permute(permute(i.z + vec4(0.0, i1.z, i2.z, 1.0)) + i.y + vec4(0.0, i1.y, i2.y, 1.0)) + i.x + vec4(0.0, i1.x, i2.x, 1.0));
      float n_ = 1.0/7.0;
      vec3 ns = n_ * D.wyz - D.xzx;
      vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
      vec4 x_ = floor(j * ns.z);
      vec4 y_ = floor(j - 7.0 * x_);
      vec4 x = x_ * ns.x + ns.yyyy;
      vec4 y = y_ * ns.x + ns.yyyy;
      vec4 h = 1.0 - abs(x) - abs(y);
      vec4 b0 = vec4(x.xy, y.xy);
      vec4 b1 = vec4(x.zw, y.zw);
      vec4 s0 = floor(b0) * 2.0 + 1.0;
      vec4 s1 = floor(b1) * 2.0 + 1.0;
      vec4 sh = -step(h, vec4(0.0));
      vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
      vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
      vec3 p0 = vec3(a0.xy, h.x);
      vec3 p1 = vec3(a0.zw, h.y);
      vec3 p2 = vec3(a1.xy, h.z);
      vec3 p3 = vec3(a1.zw, h.w);
      vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
      p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
      vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
      m = m * m;
      return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
    }

    void main() {
      float noise = snoise(vWorldPosition * uNoiseScale + uTime * 0.2);
      noise = noise * 0.5 + 0.5;
      vec3 color = mix(uColorA, uColorB, noise);
      float fresnel = pow(1.0 - abs(dot(vNormal, normalize(vWorldPosition))), 2.0);
      color += vec3(fresnel * 0.2);
      gl_FragColor = vec4(color, 1.0);
    }
  `,
};

export const shaderUniforms = {
  basic: {
    uColor: { value: [0.83, 0.66, 0.26] },
    uOpacity: { value: 1.0 },
  },
  gold: {
    uTime: { value: 0 },
    uBaseColor: { value: [0.7, 0.5, 0.15] },
    uHighlightColor: { value: [1.0, 0.85, 0.3] },
  },
  iridescent: {
    uTime: { value: 0 },
    uIntensity: { value: 0.5 },
  },
  gradient: {
    uColorTop: { value: [0.96, 0.84, 0.54] },
    uColorBottom: { value: [0.83, 0.66, 0.26] },
    uTime: { value: 0 },
  },
  noise: {
    uTime: { value: 0 },
    uColorA: { value: [0.96, 0.98, 0.96] },
    uColorB: { value: [0.48, 0.66, 0.48] },
    uNoiseScale: { value: 2.0 },
  },
};