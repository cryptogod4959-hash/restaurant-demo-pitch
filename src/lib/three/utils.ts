import type { Vector3, Euler, Quaternion, Matrix4, Color, Object3D, Camera, Raycaster, Intersection, Material } from 'three';

export function degToRad(degrees: number): number {
  return degrees * (Math.PI / 180);
}

export function radToDeg(radians: number): number {
  return radians * (180 / Math.PI);
}

export function lerp(start: number, end: number, factor: number): number {
  return start + (end - start) * factor;
}

export function lerpVec3(start: Vector3, end: Vector3, factor: number, target = new (require('three').Vector3)()): Vector3 {
  return target.lerpVectors(start, end, factor);
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export function smootherstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * t * (t * (t * 6 - 15) + 10);
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function mapRange(
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number
): number {
  return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
}

export function randomInRange(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

export function randomVec3(
  min: Vector3,
  max: Vector3,
  target = new (require('three').Vector3)()
): Vector3 {
  return target.set(
    randomInRange(min.x, max.x),
    randomInRange(min.y, max.y),
    randomInRange(min.z, max.z)
  );
}

export function setPosition(
  object: Object3D,
  x: number,
  y: number,
  z: number
): Object3D {
  object.position.set(x, y, z);
  return object;
}

export function setRotation(
  object: Object3D,
  x: number,
  y: number,
  z: number,
  order: 'XYZ' | 'YXZ' | 'ZXY' | 'ZYX' | 'YZX' | 'XZY' = 'XYZ'
): Object3D {
  object.rotation.set(x, y, z, order);
  return object;
}

export function setScale(
  object: Object3D,
  x: number,
  y: number,
  z: number
): Object3D {
  object.scale.set(x, y, z);
  return object;
}

export function lookAt(
  object: Object3D,
  target: Vector3,
  up?: Vector3
): Object3D {
  object.lookAt(target);
  return object;
}

export function getWorldPosition(
  object: Object3D,
  target = new (require('three').Vector3)()
): Vector3 {
  return object.getWorldPosition(target);
}

export function getWorldQuaternion(
  object: Object3D,
  target = new (require('three').Quaternion)()
): Quaternion {
  return object.getWorldQuaternion(target);
}

export function getWorldScale(
  object: Object3D,
  target = new (require('three').Vector3)()
): Vector3 {
  return object.getWorldScale(target);
}

export function getWorldDirection(
  object: Object3D,
  target = new (require('three').Vector3)()
): Vector3 {
  return object.getWorldDirection(target);
}

export function raycastFromCamera(
  camera: Camera,
  x: number,
  y: number,
  width: number,
  height: number,
  objects: Object3D[],
  recursive = true
): Intersection[] {
  const { Raycaster, Vector2 } = require('three');
  const raycaster = new Raycaster();
  const mouse = new Vector2();
  mouse.x = (x / width) * 2 - 1;
  mouse.y = -(y / height) * 2 + 1;
  raycaster.setFromCamera(mouse, camera);
  return raycaster.intersectObjects(objects, recursive);
}

export function raycastFromMouse(
  camera: Camera,
  mouse: { x: number; y: number },
  objects: Object3D[],
  recursive = true
): Intersection[] {
  const { Raycaster, Vector2 } = require('three');
  const raycaster = new Raycaster();
  const vec = new Vector2(mouse.x, mouse.y);
  raycaster.setFromCamera(vec, camera);
  return raycaster.intersectObjects(objects, recursive);
}

export function createRaycaster(
  origin: Vector3,
  direction: Vector3,
  near = 0,
  far = Infinity
): Raycaster {
  const { Raycaster } = require('three');
  const raycaster = new Raycaster();
  raycaster.ray.origin.copy(origin);
  raycaster.ray.direction.copy(direction).normalize();
  raycaster.near = near;
  raycaster.far = far;
  return raycaster;
}

export function disposeObject(object: Object3D): void {
  object.traverse((child) => {
    if ((child as any).geometry) {
      (child as any).geometry.dispose();
    }
    if ((child as any).material) {
      const material = (child as any).material;
      if (Array.isArray(material)) {
        material.forEach((m) => m.dispose());
      } else {
        material.dispose();
      }
    }
    if ((child as any).texture) {
      (child as any).texture.dispose();
    }
  });
}

export function cloneMaterial(material: Material): Material {
  return material.clone();
}

export function cloneGeometry(geometry: any): any {
  return geometry.clone();
}

export function createRenderTarget(
  width: number,
  height: number,
  options?: {
    minFilter?: number;
    magFilter?: number;
    format?: number;
    type?: number;
    encoding?: number;
    depthBuffer?: boolean;
    stencilBuffer?: boolean;
  }
): any {
  const { WebGLRenderTarget, LinearFilter, NearestFilter, RGBAFormat, FloatType, sRGBEncoding } = require('three');
  return new WebGLRenderTarget(width, height, {
    minFilter: options?.minFilter ?? LinearFilter,
    magFilter: options?.magFilter ?? LinearFilter,
    format: options?.format ?? RGBAFormat,
    type: options?.type ?? FloatType,
    encoding: options?.encoding ?? sRGBEncoding,
    depthBuffer: options?.depthBuffer ?? true,
    stencilBuffer: options?.stencilBuffer ?? false,
  });
}

export function createComposer(renderer: any, renderTarget?: any): any {
  const { EffectComposer, RenderPass } = require('three/examples/jsm/postprocessing/EffectComposer.js');
  const composer = new EffectComposer(renderer, renderTarget);
  return composer;
}

export function createRenderPass(scene: any, camera: any): any {
  const { RenderPass } = require('three/examples/jsm/postprocessing/RenderPass.js');
  return new RenderPass(scene, camera);
}

export function createBloomPass(
  strength = 1.5,
  radius = 0.4,
  threshold = 0.85
): any {
  const { UnrealBloomPass } = require('three/examples/jsm/postprocessing/UnrealBloomPass.js');
  return new UnrealBloomPass(new (require('three').Vector2)(window.innerWidth, window.innerHeight), strength, radius, threshold);
}

export function createFXAAPass(): any {
  const { ShaderPass, FXAAShader } = require('three/examples/jsm/postprocessing/ShaderPass.js');
  return new ShaderPass(FXAAShader);
}

export function createSSAOPass(
  scene: any,
  camera: any,
  width: number,
  height: number
): any {
  const { SSAOPass } = require('three/examples/jsm/postprocessing/SSAOPass.js');
  return new SSAOPass(scene, camera, width, height);
}

export function createOutlinePass(
  width: number,
  height: number,
  scene: any,
  camera: any,
  selectedObjects: any[] = []
): any {
  const { OutlinePass } = require('three/examples/jsm/postprocessing/OutlinePass.js');
  return new OutlinePass(new (require('three').Vector2)(width, height), scene, camera, selectedObjects);
}

export function getDevicePixelRatio(max = 2): number {
  return Math.min(window.devicePixelRatio, max);
}

export function isMobile(): boolean {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

export function isTouchDevice(): boolean {
  return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
}

export function getPerformanceLevel(): 'high' | 'medium' | 'low' {
  const nav = navigator as any;
  const { deviceMemory, hardwareConcurrency } = nav;
  const memory = deviceMemory || 4;
  const cores = hardwareConcurrency || 4;

  if (memory >= 8 && cores >= 8) return 'high';
  if (memory >= 4 && cores >= 4) return 'medium';
  return 'low';
}

export function getWebGLContext(canvas: HTMLCanvasElement, options?: WebGLContextAttributes): WebGLRenderingContext | WebGL2RenderingContext | null {
  return canvas.getContext('webgl2', options) || canvas.getContext('webgl', options);
}

export function isWebGL2Supported(): boolean {
  const canvas = document.createElement('canvas');
  return !!canvas.getContext('webgl2');
}

export function getMaxTextureSize(gl: WebGLRenderingContext | WebGL2RenderingContext): number {
  return gl.getParameter(gl.MAX_TEXTURE_SIZE);
}

export function getMaxAnisotropy(gl: WebGLRenderingContext | WebGL2RenderingContext): number {
  const ext = gl.getExtension('EXT_texture_filter_anisotropic') ||
              gl.getExtension('WEBKIT_EXT_texture_filter_anisotropic') ||
              gl.getExtension('MOZ_EXT_texture_filter_anisotropic');
  return ext ? gl.getParameter(ext.MAX_TEXTURE_MAX_ANISOTROPY_EXT) : 0;
}