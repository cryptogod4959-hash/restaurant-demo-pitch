export interface LightConfig {
  type: 'AmbientLight' | 'DirectionalLight' | 'PointLight' | 'SpotLight' | 'HemisphereLight';
  color: number;
  intensity: number;
  position?: [number, number, number];
  groundColor?: number;
  distance?: number;
  decay?: number;
  angle?: number;
  penumbra?: number;
  target?: [number, number, number];
  castShadow?: boolean;
  shadow?: {
    mapSize?: { width: number; height: number };
    camera?: { near: number; far: number; left: number; right: number; top: number; bottom: number };
    bias?: number;
    normalBias?: number;
  };
}

export function createStudioLights(): LightConfig[] {
  const lights: LightConfig[] = [];

  // Ambient hemisphere for natural fill
  lights.push({
    type: 'HemisphereLight',
    color: 0xfff8f0,
    groundColor: 0x1a1816,
    intensity: 0.6,
    position: [0, 10, 0],
  });

  // Key light - warm golden (simulating chandelier/ambient restaurant lighting)
  lights.push({
    type: 'DirectionalLight',
    color: 0xfff0d8,
    intensity: 1.2,
    position: [5, 15, 8],
    castShadow: true,
    shadow: {
      mapSize: { width: 2048, height: 2048 },
      camera: { near: 0.5, far: 50, left: -15, right: 15, top: 15, bottom: -15 },
      bias: -0.001,
      normalBias: 0.02,
    },
  });

  // Fill light - cooler, softer
  lights.push({
    type: 'DirectionalLight',
    color: 0xe8f0ff,
    intensity: 0.4,
    position: [-8, 8, -5],
  });

  // Rim light - edge highlight
  lights.push({
    type: 'DirectionalLight',
    color: 0xffeed8,
    intensity: 0.6,
    position: [0, -5, -15],
  });

  // Accent point lights for sparkle
  const accentColors = [0xffd78a, 0xffc87a, 0xffb86a];
  accentColors.forEach((color, i) => {
    const angle = (i / accentColors.length) * Math.PI * 2;
    const radius = 8;
    lights.push({
      type: 'PointLight',
      color,
      intensity: 0.3,
      position: [
        Math.cos(angle) * radius,
        3 + Math.sin(i) * 2,
        Math.sin(angle) * radius,
      ],
      distance: 20,
      decay: 2,
    });
  });

  // Subtle spotlight for centerpiece focus
  lights.push({
    type: 'SpotLight',
    color: 0xfff5e0,
    intensity: 0.5,
    position: [0, 12, 0],
    target: [0, 0, 0],
    angle: Math.PI / 6,
    penumbra: 0.5,
    decay: 1.5,
    distance: 30,
  });

  return lights;
}

export function createMinimalLights(): LightConfig[] {
  return [
    {
      type: 'AmbientLight',
      color: 0x2a2824,
      intensity: 0.8,
    },
    {
      type: 'DirectionalLight',
      color: 0xfff0d8,
      intensity: 0.8,
      position: [5, 10, 5],
    },
    {
      type: 'DirectionalLight',
      color: 0xe8f0ff,
      intensity: 0.3,
      position: [-5, 5, -5],
    },
  ];
}