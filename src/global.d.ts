// Three.js JSX intrinsic elements for React Three Fiber
import type { JSX } from 'react';
import type {
  AmbientLight,
  DirectionalLight,
  HemisphereLight,
  PointLight,
  SpotLight,
  Mesh,
  SphereGeometry,
  MeshBasicMaterial,
  Points,
  BufferGeometry,
  ShaderMaterial,
  Vector3,
  Color,
} from 'three';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      // Lights
      ambientLight: React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        color?: Color | string | number;
        intensity?: number;
        groundColor?: Color | string | number;
      };
      directionalLight: React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        color?: Color | string | number;
        intensity?: number;
        position?: [number, number, number] | Vector3;
        castShadow?: boolean;
        shadow?: {
          mapSize?: { width: number; height: number };
          camera?: { near: number; far: number; left: number; right: number; top: number; bottom: number };
          bias?: number;
          normalBias?: number;
        };
      };
      hemisphereLight: React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        color?: Color | string | number;
        groundColor?: Color | string | number;
        intensity?: number;
        position?: [number, number, number] | Vector3;
      };
      pointLight: React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        color?: Color | string | number;
        intensity?: number;
        position?: [number, number, number] | Vector3;
        distance?: number;
        decay?: number;
      };
      spotLight: React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        color?: Color | string | number;
        intensity?: number;
        position?: [number, number, number] | Vector3;
        angle?: number;
        penumbra?: number;
        decay?: number;
        distance?: number;
        target?: [number, number, number] | Vector3;
      };

      // Objects
      mesh: React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        position?: [number, number, number] | Vector3;
        scale?: [number, number, number] | number | Vector3;
        geometry?: any;
        material?: any;
      };
      sphereGeometry: React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        args?: [number, number?, number?, number?, number?];
      };
      meshBasicMaterial: React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        color?: Color | string | number;
        transparent?: boolean;
        opacity?: number;
        side?: number;
      };
      points: React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        geometry?: BufferGeometry;
        material?: ShaderMaterial;
      };
      bufferGeometry: React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {};
      shaderMaterial: React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        vertexShader?: string;
        fragmentShader?: string;
        transparent?: boolean;
        depthWrite?: boolean;
        blending?: number;
        uniforms?: Record<string, { value: any }>;
      };
    }
  }
}