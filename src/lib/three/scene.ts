import type { Scene, PerspectiveCamera, WebGLRenderer, Clock } from 'three';

export interface ThreeSceneConfig {
  fov?: number;
  near?: number;
  far?: number;
  position?: [number, number, number];
  clearColor?: number;
  clearAlpha?: number;
  pixelRatio?: number;
  antialias?: boolean;
  alpha?: boolean;
}

export const defaultSceneConfig: Required<ThreeSceneConfig> = {
  fov: 50,
  near: 0.1,
  far: 1000,
  position: [0, 0, 5],
  clearColor: 0x1a1a1a,
  clearAlpha: 0,
  pixelRatio: Math.min(window.devicePixelRatio, 2),
  antialias: true,
  alpha: true,
};

export function createScene(config: ThreeSceneConfig = {}): {
  scene: Scene;
  camera: PerspectiveCamera;
  renderer: WebGLRenderer;
  clock: Clock;
} {
  const { Scene, PerspectiveCamera, WebGLRenderer, Clock } = require('three');

  const finalConfig = { ...defaultSceneConfig, ...config };

  const scene = new Scene();
  scene.background = null;

  const camera = new PerspectiveCamera(
    finalConfig.fov,
    window.innerWidth / window.innerHeight,
    finalConfig.near,
    finalConfig.far
  );
  camera.position.set(...finalConfig.position);

  const renderer = new WebGLRenderer({
    antialias: finalConfig.antialias,
    alpha: finalConfig.alpha,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(finalConfig.pixelRatio);
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(finalConfig.clearColor, finalConfig.clearAlpha);
  renderer.physicallyCorrectLights = true;
  renderer.outputColorSpace = 'srgb-linear';
  renderer.toneMapping = 'ACESFilmic';
  renderer.toneMappingExposure = 1;

  const clock = new Clock();

  return { scene, camera, renderer, clock };
}

export function handleResize(
  camera: PerspectiveCamera,
  renderer: WebGLRenderer
): void {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

export function createResizeHandler(
  camera: PerspectiveCamera,
  renderer: WebGLRenderer
): () => void {
  return () => handleResize(camera, renderer);
}