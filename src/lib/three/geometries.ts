import type { BufferGeometry, Float32BufferAttribute } from 'three';

export interface GeometryOptions {
  radius?: number;
  width?: number;
  height?: number;
  depth?: number;
  segments?: number;
  detail?: number;
}

export function createPlaneGeometry(
  width = 1,
  height = 1,
  widthSegments = 1,
  heightSegments = 1
): BufferGeometry {
  const { PlaneGeometry } = require('three');
  return new PlaneGeometry(width, height, widthSegments, heightSegments);
}

export function createSphereGeometry(
  radius = 1,
  widthSegments = 32,
  heightSegments = 16,
  phiStart = 0,
  phiLength = Math.PI * 2,
  thetaStart = 0,
  thetaLength = Math.PI
): BufferGeometry {
  const { SphereGeometry } = require('three');
  return new SphereGeometry(radius, widthSegments, heightSegments, phiStart, phiLength, thetaStart, thetaLength);
}

export function createBoxGeometry(
  width = 1,
  height = 1,
  depth = 1,
  widthSegments = 1,
  heightSegments = 1,
  depthSegments = 1
): BufferGeometry {
  const { BoxGeometry } = require('three');
  return new BoxGeometry(width, height, depth, widthSegments, heightSegments, depthSegments);
}

export function createCylinderGeometry(
  radiusTop = 1,
  radiusBottom = 1,
  height = 1,
  radialSegments = 32,
  heightSegments = 1,
  openEnded = false,
  thetaStart = 0,
  thetaLength = Math.PI * 2
): BufferGeometry {
  const { CylinderGeometry } = require('three');
  return new CylinderGeometry(radiusTop, radiusBottom, height, radialSegments, heightSegments, openEnded, thetaStart, thetaLength);
}

export function createConeGeometry(
  radius = 1,
  height = 1,
  radialSegments = 32,
  heightSegments = 1,
  openEnded = false,
  thetaStart = 0,
  thetaLength = Math.PI * 2
): BufferGeometry {
  const { ConeGeometry } = require('three');
  return new ConeGeometry(radius, height, radialSegments, heightSegments, openEnded, thetaStart, thetaLength);
}

export function createTorusGeometry(
  radius = 1,
  tube = 0.4,
  radialSegments = 16,
  tubularSegments = 100,
  arc = Math.PI * 2
): BufferGeometry {
  const { TorusGeometry } = require('three');
  return new TorusGeometry(radius, tube, radialSegments, tubularSegments, arc);
}

export function createTorusKnotGeometry(
  radius = 1,
  tube = 0.4,
  tubularSegments = 64,
  radialSegments = 8,
  p = 2,
  q = 3
): BufferGeometry {
  const { TorusKnotGeometry } = require('three');
  return new TorusKnotGeometry(radius, tube, tubularSegments, radialSegments, p, q);
}

export function createIcosahedronGeometry(
  radius = 1,
  detail = 0
): BufferGeometry {
  const { IcosahedronGeometry } = require('three');
  return new IcosahedronGeometry(radius, detail);
}

export function createDodecahedronGeometry(
  radius = 1,
  detail = 0
): BufferGeometry {
  const { DodecahedronGeometry } = require('three');
  return new DodecahedronGeometry(radius, detail);
}

export function createOctahedronGeometry(
  radius = 1,
  detail = 0
): BufferGeometry {
  const { OctahedronGeometry } = require('three');
  return new OctahedronGeometry(radius, detail);
}

export function createTetrahedronGeometry(
  radius = 1,
  detail = 0
): BufferGeometry {
  const { TetrahedronGeometry } = require('three');
  return new TetrahedronGeometry(radius, detail);
}

export function createRingGeometry(
  innerRadius = 0.5,
  outerRadius = 1,
  thetaSegments = 32,
  phiSegments = 1,
  thetaStart = 0,
  thetaLength = Math.PI * 2
): BufferGeometry {
  const { RingGeometry } = require('three');
  return new RingGeometry(innerRadius, outerRadius, thetaSegments, phiSegments, thetaStart, thetaLength);
}

export function createShapeGeometry(
  shape: any,
  options?: { curveSegments?: number }
): BufferGeometry {
  const { ShapeGeometry } = require('three');
  return new ShapeGeometry(shape, options);
}

export function createExtrudeGeometry(
  shapes: any[],
  options?: {
    curveSegments?: number;
    steps?: number;
    depth?: number;
    bevelEnabled?: boolean;
    bevelThickness?: number;
    bevelSize?: number;
    bevelOffset?: number;
    bevelSegments?: number;
  }
): BufferGeometry {
  const { ExtrudeGeometry } = require('three');
  return new ExtrudeGeometry(shapes, options);
}

export function createLatheGeometry(
  points: any[],
  segments = 12,
  phiStart = 0,
  phiLength = Math.PI * 2
): BufferGeometry {
  const { LatheGeometry } = require('three');
  return new LatheGeometry(points, segments, phiStart, phiLength);
}

export function createTextGeometry(
  text: string,
  options: {
    font: any;
    size?: number;
    height?: number;
    curveSegments?: number;
    bevelEnabled?: boolean;
    bevelThickness?: number;
    bevelSize?: number;
    bevelOffset?: number;
    bevelSegments?: number;
  }
): BufferGeometry {
  const { TextGeometry } = require('three/examples/jsm/geometries/TextGeometry.js');
  return new TextGeometry(text, options);
}

export function createRoundedBoxGeometry(
  width = 1,
  height = 1,
  depth = 1,
  radius = 0.1,
  radiusSegments = 8
): BufferGeometry {
  const { RoundedBoxGeometry } = require('three/examples/jsm/geometries/RoundedBoxGeometry.js');
  return new RoundedBoxGeometry(width, height, depth, radius, radiusSegments);
}

export function createCapsuleGeometry(
  radius = 1,
  length = 1,
  capSegments = 16,
  radialSegments = 32
): BufferGeometry {
  const { CapsuleGeometry } = require('three/examples/jsm/geometries/CapsuleGeometry.js');
  return new CapsuleGeometry(radius, length, capSegments, radialSegments);
}

export function mergeGeometries(geometries: BufferGeometry[]): BufferGeometry {
  const { BufferGeometryUtils } = require('three/examples/jsm/utils/BufferGeometryUtils.js');
  return BufferGeometryUtils.mergeGeometries(geometries);
}

export function computeTangents(geometry: BufferGeometry): BufferGeometry {
  const { BufferGeometryUtils } = require('three/examples/jsm/utils/BufferGeometryUtils.js');
  return BufferGeometryUtils.computeTangents(geometry);
}

export function centerGeometry(geometry: BufferGeometry): BufferGeometry {
  const { BufferGeometryUtils } = require('three/examples/jsm/utils/BufferGeometryUtils.js');
  geometry.center();
  return geometry;
}