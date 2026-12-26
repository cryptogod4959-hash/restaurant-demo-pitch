'use client';

import { useEffect, useRef } from 'react';
import { Canvas, useThree, useFrame } from '@react-three/fiber';
import { SpotLight, primitive } from '@react-three/drei';
import { EffectComposer, Bloom, DepthOfField } from '@react-three/postprocessing';
import { ParticleField } from './ParticleField';
import { createStudioLights, LightConfig } from '@/lib/three/lights';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useScroll } from '@/hooks/useScroll';
import { useLenis } from '@/hooks/useLenis';
import * as THREE from 'three';

// ============================================
// LIGHT FACTORY
// ============================================
function createLightFromConfig(light: LightConfig) {
  switch (light.type) {
    case 'ambientLight':
      return new THREE.AmbientLight(light.color, light.intensity);
    case 'directionalLight': {
      const l = new THREE.DirectionalLight(light.color, light.intensity);
      if (light.position) l.position.set(...light.position);
      if (light.castShadow) l.castShadow = true;
      if (light.shadow) {
        if (light.shadow.mapSize) {
          l.shadow.mapSize.set(light.shadow.mapSize.width, light.shadow.mapSize.height);
        }
        if (light.shadow.camera) {
          l.shadow.camera.near = light.shadow.camera.near ?? 0.5;
          l.shadow.camera.far = light.shadow.camera.far ?? 50;
          l.shadow.camera.left = light.shadow.camera.left ?? -15;
          l.shadow.camera.right = light.shadow.camera.right ?? 15;
          l.shadow.camera.top = light.shadow.camera.top ?? 15;
          l.shadow.camera.bottom = light.shadow.camera.bottom ?? -15;
          l.shadow.camera.updateProjectionMatrix();
        }
        if (light.shadow.bias !== undefined) l.shadow.bias = light.shadow.bias;
        if (light.shadow.normalBias !== undefined) l.shadow.normalBias = light.shadow.normalBias;
      }
      return l;
    }
    case 'pointLight': {
      const l = new THREE.PointLight(light.color, light.intensity, light.distance ?? 20, light.decay ?? 2);
      if (light.position) l.position.set(...light.position);
      return l;
    }
    case 'SpotLight': {
      const l = new THREE.SpotLight(light.color, light.intensity, light.distance ?? 30, light.angle ?? Math.PI / 6, light.penumbra ?? 0.5, light.decay ?? 1.5);
      if (light.position) l.position.set(...light.position);
      if (light.target) l.target.position.set(...light.target);
      return l;
    }
    case 'hemisphereLight': {
      const l = new THREE.HemisphereLight(light.color, light.groundColor, light.intensity);
      if (light.position) l.position.set(...light.position);
      return l;
    }
    default:
      return new THREE.AmbientLight(0xffffff, 0.5);
  }
}

// ============================================
// CENTERPIECE - Floating sculptural element
// ============================================
function Centerpiece({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const { progress } = useScroll();

  useFrame((state) => {
    if (!groupRef.current || reducedMotion) return;

    const time = state.clock.getElapsedTime();
    const scrollFactor = progress * 2;

    // Subtle floating animation
    groupRef.current.position.y = Math.sin(time * 0.5) * 0.3 + scrollFactor * -1.5;
    groupRef.current.rotation.y = time * 0.05;
    groupRef.current.rotation.x = Math.sin(time * 0.3) * 0.05;

    // Scale based on scroll
    const scale = 1 - scrollFactor * 0.15;
    groupRef.current.scale.setScalar(Math.max(scale, 0.5));
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Outer ring - brass/gold */}
      <mesh
        castShadow
        receiveShadow
        position={[0, 0, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <torusGeometry args={[2.8, 0.15, 16, 100]} />
        <meshPhysicalMaterial
          color="#C89B54"
          metalness={0.9}
          roughness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.1}
          side={2}
        />
      </mesh>

      {/* Middle ring - darker gold */}
      <mesh
        castShadow
        receiveShadow
        position={[0, 0.2, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <torusGeometry args={[2.2, 0.12, 16, 100]} />
        <meshPhysicalMaterial
          color="#A68042"
          metalness={0.8}
          roughness={0.2}
          clearcoat={0.8}
          clearcoatRoughness={0.2}
          side={2}
        />
      </mesh>

      {/* Inner sphere - warm glow */}
      <mesh
        castShadow
        receiveShadow
        position={[0, 0.4, 0]}
        scale={0.6}
      >
        <sphereGeometry args={[1, 64, 64]} />
        <meshPhysicalMaterial
          color="#FFD48A"
          metalness={0.3}
          roughness={0.4}
          transmission={0.3}
          thickness={0.5}
          ior={1.5}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* Floating particles around centerpiece */}
      <CenterpieceParticles />
    </group>
  );
}

function CenterpieceParticles() {
  const pointsRef = useRef<THREE.Points>(null);

  useEffect(() => {
    if (!pointsRef.current) return;
    const geometry = new THREE.BufferGeometry();
    const count = 200;
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const colors = new Float32Array(count * 3);
    const phases = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const radius = 3 + Math.random() * 2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.cos(phi) * 0.5;
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);

      sizes[i] = 0.02 + Math.random() * 0.05;
      phases[i] = Math.random() * Math.PI * 2;

      const hue = 45 + Math.random() * 15; // Gold to amber
      const color = new THREE.Color().setHSL(hue / 360, 0.8, 0.6 + Math.random() * 0.3);
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('phase', new THREE.BufferAttribute(phases, 1));

    pointsRef.current.geometry = geometry;
  }, []);

  return (
    <points ref={pointsRef}>
      <shaderMaterial
        vertexShader={centerpieceParticleVertex}
        fragmentShader={centerpieceParticleFragment}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        uniforms={{
          uTime: { value: 0 },
          uSize: { value: 1 },
        }}
      />
    </points>
  );
}

const centerpieceParticleVertex = `
  attribute float size;
  attribute vec3 color;
  attribute float phase;
  varying vec3 vColor;
  varying float vPhase;
  uniform float uTime;
  uniform float uSize;
  void main() {
    vColor = color;
    vPhase = phase;
    vec3 pos = position;
    pos += normalize(position) * sin(uTime * 0.5 + phase) * 0.15;
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = size * uSize * (300.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const centerpieceParticleFragment = `
  varying vec3 vColor;
  varying float vPhase;
  uniform float uTime;
  void main() {
    float dist = length(gl_PointCoord - 0.5);
    float alpha = smoothstep(0.5, 0.0, dist);
    float pulse = sin(uTime * 3.0 + vPhase * 6.28) * 0.3 + 0.7;
    alpha *= pulse;
    gl_FragColor = vec4(vColor, alpha);
  }
`;

// ============================================
// VOLUMETRIC LIGHT SHAFTS
// ============================================
function VolumetricLights() {
  return (
    <>
      {/* Main god ray */}
      <mesh position={[0, 8, -5]} rotation={[-Math.PI / 3, 0, 0]} scale={[4, 15, 4]}>
        <coneGeometry args={[1, 0, 1, 32, 1, true]} />
        <meshBasicMaterial
          color="#C89B54"
          transparent
          opacity={0.03}
          side={2}
          depthWrite={false}
        />
      </mesh>

      {/* Secondary light shafts */}
      <mesh position={[-6, 6, 3]} rotation={[-Math.PI / 4, 0.5, 0]} scale={[2, 12, 2]}>
        <coneGeometry args={[1, 0, 1, 16, 1, true]} />
        <meshBasicMaterial color="#FFD48A" transparent opacity={0.02} side={2} depthWrite={false} />
      </mesh>

      <mesh position={[6, 6, 3]} rotation={[-Math.PI / 4, -0.5, 0]} scale={[2, 12, 2]}>
        <coneGeometry args={[1, 0, 1, 16, 1, true]} />
        <meshBasicMaterial color="#FFD48A" transparent opacity={0.02} side={2} depthWrite={false} />
      </mesh>
    </>
  );
}

// ============================================
// FLOATING AMBIENT PARTICLES (background)
// ============================================
function AmbientParticles({ progress }: { progress: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  useEffect(() => {
    if (!pointsRef.current) return;
    const geometry = new THREE.BufferGeometry();
    const count = 800;
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const colors = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 60;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 40;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 60;

      sizes[i] = 0.01 + Math.random() * 0.04;

      const hue = 35 + Math.random() * 30;
      const color = new THREE.Color().setHSL(hue / 360, 0.6, 0.5 + Math.random() * 0.4);
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;

      velocities[i * 3] = (Math.random() - 0.5) * 0.001;
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.001;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.001;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('velocity', new THREE.BufferAttribute(velocities, 3));

    pointsRef.current.geometry = geometry;
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const positions = pointsRef.current.geometry.attributes.position.array;
    const velocities = pointsRef.current.geometry.attributes.velocity.array;

    for (let i = 0; i < positions.length; i += 3) {
      positions[i] += velocities[i];
      positions[i + 1] += velocities[i + 1];
      positions[i + 2] += velocities[i + 2];

      if (Math.abs(positions[i]) > 30) positions[i] *= -0.9;
      if (Math.abs(positions[i + 1]) > 20) positions[i + 1] *= -0.9;
      if (Math.abs(positions[i + 2]) > 30) positions[i + 2] *= -0.9;
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <shaderMaterial
        vertexShader={ambientParticleVertex}
        fragmentShader={ambientParticleFragment}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        uniforms={{
          uTime: { value: 0 },
          uProgress: { value: progress },
        }}
      />
    </points>
  );
}

const ambientParticleVertex = `
  attribute float size;
  attribute vec3 color;
  attribute vec3 velocity;
  varying vec3 vColor;
  uniform float uTime;
  uniform float uProgress;
  void main() {
    vColor = color;
    vec3 pos = position;
    pos += velocity * uTime * 100.0;
    pos.y += sin(uTime * 0.2 + position.x * 0.1) * 0.5;
    pos.x += sin(uTime * 0.15 + position.z * 0.1) * 0.3;
    pos.z += cos(uTime * 0.1 + position.x * 0.1) * 0.3;
    pos.y -= uProgress * 15.0;
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = size * (300.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const ambientParticleFragment = `
  varying vec3 vColor;
  uniform float uTime;
  void main() {
    float dist = length(gl_PointCoord - 0.5);
    float alpha = smoothstep(0.5, 0.0, dist) * 0.6;
    float pulse = sin(uTime * 1.0 + gl_PointCoord.x * 10.0) * 0.2 + 0.8;
    gl_FragColor = vec4(vColor, alpha * pulse);
  }
`;

// ============================================
// MAIN SCENE CONTENT
// ============================================
export function SceneContent({
  reducedMotion,
  scrollProgress,
  cameraPosition
}: {
  reducedMotion: boolean;
  scrollProgress: number;
  cameraPosition: { x: number; y: number; z: number };
}) {
  const { camera } = useThree();
  const { progress } = useScroll();

  // Camera follow with lerp
  useFrame(() => {
    if (reducedMotion) return;

    const targetX = cameraPosition.x;
    const targetY = cameraPosition.y;
    const targetZ = cameraPosition.z;

    camera.position.lerp(new THREE.Vector3(targetX, targetY, targetZ), 0.05);
    camera.lookAt(0, Math.sin(progress * Math.PI) * 2, 0);

    // Dynamic FOV based on scroll
    if ('fov' in camera) {
      camera.fov = THREE.MathUtils.lerp(50, 35, progress * 0.5);
      camera.updateProjectionMatrix();
    }
  });

  // Initialize camera
  useEffect(() => {
    camera.position.set(cameraPosition.x, cameraPosition.y, cameraPosition.z);
    camera.lookAt(0, 0, 0);
    if ('fov' in camera) {
      camera.fov = 50;
      camera.updateProjectionMatrix();
    }
  }, []);

  const lights = createStudioLights();

  if (reducedMotion) {
    return (
      <>
        {lights.map((light: LightConfig, i) => (
          <primitive key={`light-${i}`} object={createLightFromConfig(light)} />
        ))}
        <mesh position={[0, 0, 0]} scale={12}>
          <sphereGeometry args={[1, 64, 64]} />
          <meshBasicMaterial color="#0D0C0B" transparent opacity={0.1} side={2} />
        </mesh>
      </>
    );
  }

  return (
    <>
      {/* Studio Lights */}
      {lights.map((light: LightConfig, i) => (
        <primitive key={`light-${i}`} object={createLightFromConfig(light)} />
      ))}

      {/* Volumetric Light Shafts */}
      <VolumetricLights />

      {/* Centerpiece */}
      <Centerpiece reducedMotion={reducedMotion} />

      {/* Background Particle Field */}
      <ParticleField progress={progress} />

      {/* Ambient Floating Particles */}
      <AmbientParticles progress={progress} />

      {/* Subtle ground plane for shadows */}
      <mesh position={[0, -5, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow scale={100}>
        <planeGeometry />
        <meshPhysicalMaterial
          color="#0D0C0B"
          roughness={0.9}
          metalness={0.1}
          opacity={0.3}
          transparent
          depthWrite={false}
        />
      </mesh>
    </>
  );
}

// ============================================
// EXPORTS
// ============================================
interface SceneProps {
  reducedMotion?: boolean;
  scrollProgress?: number;
  cameraPosition?: { x: number; y: number; z: number };
}

export function Scene({
  reducedMotion = false,
  scrollProgress = 0,
  cameraPosition = { x: 0, y: 0, z: 18 }
}: SceneProps) {
  return (
    <Canvas
      camera={{ position: [cameraPosition.x, cameraPosition.y, cameraPosition.z], fov: 50 }}
      gl={{
        antialias: true,
        alpha: true,
        preserveDrawingBuffer: false,
        powerPreference: 'high-performance',
        logarithmicDepthBuffer: true,
      }}
      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
    >
      <SceneContent
        reducedMotion={reducedMotion}
        scrollProgress={scrollProgress}
        cameraPosition={cameraPosition}
      />
    </Canvas>
  );
}

// With post-processing for production
export function SceneWithPostProcessing({
  reducedMotion = false,
  scrollProgress = 0,
  cameraPosition = { x: 0, y: 0, z: 18 }
}: SceneProps) {
  return (
    <Canvas
      camera={{ position: [cameraPosition.x, cameraPosition.y, cameraPosition.z], fov: 50 }}
      gl={{
        antialias: true,
        alpha: true,
        preserveDrawingBuffer: false,
        powerPreference: 'high-performance',
        logarithmicDepthBuffer: true,
      }}
      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
    >
      <SceneContent
        reducedMotion={reducedMotion}
        scrollProgress={scrollProgress}
        cameraPosition={cameraPosition}
      />
      <EffectComposer multisampling={8}>
        <Bloom
          luminanceThreshold={0.7}
          luminanceSmoothing={0.025}
          radius={0.6}
        />
        <DepthOfField
          worldFocusDistance={15}
          worldFocusRange={8}
          focalLength={50}
          bokehScale={2}
        />
      </EffectComposer>
    </Canvas>
  );
}