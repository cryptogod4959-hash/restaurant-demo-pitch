import type { Material, ShaderMaterial, MeshStandardMaterial, MeshPhysicalMaterial, MeshBasicMaterial } from 'three';

export interface MaterialOptions {
  color?: number | string;
  roughness?: number;
  metalness?: number;
  opacity?: number;
  transparent?: boolean;
  side?: number;
  depthWrite?: boolean;
  depthTest?: boolean;
}

export function createStandardMaterial(options: MaterialOptions = {}): MeshStandardMaterial {
  const { MeshStandardMaterial, Color } = require('three');
  return new MeshStandardMaterial({
    color: new Color(options.color ?? 0xffffff),
    roughness: options.roughness ?? 0.5,
    metalness: options.metalness ?? 0.0,
    transparent: options.transparent ?? false,
    opacity: options.opacity ?? 1.0,
    side: options.side ?? 0,
    depthWrite: options.depthWrite ?? true,
    depthTest: options.depthTest ?? true,
  });
}

export function createPhysicalMaterial(options: MaterialOptions & {
  clearcoat?: number;
  clearcoatRoughness?: number;
  transmission?: number;
  thickness?: number;
  ior?: number;
  specularIntensity?: number;
  specularColor?: number | string;
} = {}): MeshPhysicalMaterial {
  const { MeshPhysicalMaterial, Color } = require('three');
  return new MeshPhysicalMaterial({
    color: new Color(options.color ?? 0xffffff),
    roughness: options.roughness ?? 0.5,
    metalness: options.metalness ?? 0.0,
    clearcoat: options.clearcoat ?? 0.0,
    clearcoatRoughness: options.clearcoatRoughness ?? 0.0,
    transmission: options.transmission ?? 0.0,
    thickness: options.thickness ?? 0.0,
    ior: options.ior ?? 1.5,
    specularIntensity: options.specularIntensity ?? 1.0,
    specularColor: options.specularColor ? new Color(options.specularColor) : undefined,
    transparent: options.transparent ?? false,
    opacity: options.opacity ?? 1.0,
    side: options.side ?? 0,
    depthWrite: options.depthWrite ?? true,
    depthTest: options.depthTest ?? true,
  });
}

export function createBasicMaterial(options: MaterialOptions = {}): MeshBasicMaterial {
  const { MeshBasicMaterial, Color } = require('three');
  return new MeshBasicMaterial({
    color: new Color(options.color ?? 0xffffff),
    transparent: options.transparent ?? false,
    opacity: options.opacity ?? 1.0,
    side: options.side ?? 0,
    depthWrite: options.depthWrite ?? true,
    depthTest: options.depthTest ?? true,
  });
}

export function createShaderMaterial(
  vertexShader: string,
  fragmentShader: string,
  uniforms: Record<string, { value: any }> = {},
  options: {
    transparent?: boolean;
    side?: number;
    depthWrite?: boolean;
    depthTest?: boolean;
    blending?: number;
  } = {}
): ShaderMaterial {
  const { ShaderMaterial, AdditiveBlending, NormalBlending } = require('three');
  return new ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms,
    transparent: options.transparent ?? false,
    side: options.side ?? 0,
    depthWrite: options.depthWrite ?? true,
    depthTest: options.depthTest ?? true,
    blending: options.blending ?? NormalBlending,
  });
}

export function createGoldMaterial(): MeshPhysicalMaterial {
  const { MeshPhysicalMaterial, Color } = require('three');
  return new MeshPhysicalMaterial({
    color: new Color(0xD4A843),
    roughness: 0.3,
    metalness: 0.8,
    clearcoat: 0.5,
    clearcoatRoughness: 0.1,
    reflectivity: 1.0,
  });
}

export function createGlassMaterial(): MeshPhysicalMaterial {
  const { MeshPhysicalMaterial, Color } = require('three');
  return new MeshPhysicalMaterial({
    color: new Color(0xffffff),
    roughness: 0.0,
    metalness: 0.0,
    transmission: 0.95,
    thickness: 0.5,
    ior: 1.5,
    transparent: true,
    opacity: 1.0,
  });
}

export function createChromeMaterial(): MeshStandardMaterial {
  const { MeshStandardMaterial, Color } = require('three');
  return new MeshStandardMaterial({
    color: new Color(0xffffff),
    roughness: 0.0,
    metalness: 1.0,
    envMapIntensity: 1.0,
  });
}

export function createMatteMaterial(color: number | string = 0xffffff): MeshStandardMaterial {
  const { MeshStandardMaterial, Color } = require('three');
  return new MeshStandardMaterial({
    color: new Color(color),
    roughness: 1.0,
    metalness: 0.0,
  });
}

export function createVelvetMaterial(color: number | string = 0xffffff): MeshPhysicalMaterial {
  const { MeshPhysicalMaterial, Color } = require('three');
  return new MeshPhysicalMaterial({
    color: new Color(color),
    roughness: 0.9,
    metalness: 0.0,
    clearcoat: 0.1,
    clearcoatRoughness: 0.8,
    sheen: 1.0,
    sheenColor: new Color(color),
    sheenRoughness: 0.3,
  });
}

export function createSubsurfaceMaterial(
  color: number | string = 0xffffff,
  thickness = 0.1
): MeshPhysicalMaterial {
  const { MeshPhysicalMaterial, Color } = require('three');
  return new MeshPhysicalMaterial({
    color: new Color(color),
    roughness: 0.4,
    metalness: 0.0,
    transmission: 0.5,
    thickness,
    ior: 1.3,
    transparent: true,
    opacity: 1.0,
  });
}

export function createEmissiveMaterial(
  color: number | string = 0xffffff,
  intensity = 1.0
): MeshStandardMaterial {
  const { MeshStandardMaterial, Color } = require('three');
  return new MeshStandardMaterial({
    color: new Color(0x000000),
    emissive: new Color(color),
    emissiveIntensity: intensity,
    transparent: true,
    opacity: 1.0,
  });
}

export function createWireframeMaterial(
  color: number | string = 0xffffff,
  linewidth = 1
): MeshBasicMaterial {
  const { MeshBasicMaterial, Color } = require('three');
  return new MeshBasicMaterial({
    color: new Color(color),
    wireframe: true,
    wireframeLinewidth: linewidth,
    transparent: true,
    opacity: 0.5,
  });
}

export function createPointsMaterial(
  color: number | string = 0xffffff,
  size = 1,
  sizeAttenuation = true
): any {
  const { PointsMaterial, Color } = require('three');
  return new PointsMaterial({
    color: new Color(color),
    size,
    sizeAttenuation,
    transparent: true,
    opacity: 0.8,
    depthWrite: false,
  });
}

export function createLineMaterial(
  color: number | string = 0xffffff,
  linewidth = 1,
  dashed = false,
  dashSize = 0.1,
  gapSize = 0.05
): any {
  const { LineBasicMaterial, LineDashedMaterial, Color } = require('three');
  if (dashed) {
    return new LineDashedMaterial({
      color: new Color(color),
      linewidth,
      dashSize,
      gapSize,
    });
  }
  return new LineBasicMaterial({
    color: new Color(color),
    linewidth,
  });
}

export function createSpriteMaterial(
  color: number | string = 0xffffff,
  map?: any,
  rotation = 0
): any {
  const { SpriteMaterial, Color } = require('three');
  return new SpriteMaterial({
    color: new Color(color),
    map,
    rotation,
    transparent: true,
    depthWrite: false,
  });
}