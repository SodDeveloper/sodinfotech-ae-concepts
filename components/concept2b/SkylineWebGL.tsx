"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { usePrefersReducedMotion, useScrollProgress } from "@/lib/motion";
import { publicPath } from "@/lib/paths";

const COLS = 96;

function fallbackHeights() {
  return Array.from({ length: COLS }, (_, i) => {
    const n = Math.abs(Math.sin(i * 0.33) * 0.35 + Math.sin(i * 0.11) * 0.2);
    const spike = i > 62 && i < 72 ? 0.55 : 0;
    return 0.18 + n + spike;
  });
}

function sampleSkyline(img: HTMLImageElement) {
  const c = document.createElement("canvas");
  c.width = COLS;
  c.height = 72;
  const ctx = c.getContext("2d", { willReadFrequently: true });
  if (!ctx) return fallbackHeights();
  ctx.drawImage(img, 0, 0, COLS, 72);
  const data = ctx.getImageData(0, 0, COLS, 72).data;
  const heights: number[] = [];
  for (let x = 0; x < COLS; x++) {
    let h = 0.08;
    for (let y = 0; y < 72; y++) {
      const i = (y * COLS + x) * 4;
      const l = data[i] * 0.3 + data[i + 1] * 0.5 + data[i + 2] * 0.2;
      if (l > 22) {
        h = 1 - y / 72;
        break;
      }
    }
    heights.push(Math.max(0.08, h));
  }
  return heights;
}

function DataSkyline({ heights, progress }: { heights: number[]; progress: number }) {
  const group = useRef<THREE.Group>(null);
  const packets = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const count = heights.length;
  const packetCount = count * 2;

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (group.current) {
      group.current.position.z = THREE.MathUtils.lerp(0.4, -1.6, progress);
      group.current.rotation.y = Math.sin(t * 0.05) * 0.04;
    }
    if (!packets.current) return;
    for (let i = 0; i < packetCount; i++) {
      const col = i % count;
      const lane = Math.floor(i / count);
      const h = Math.pow(heights[col], 1.35) * 3.6;
      const x = (col / (count - 1) - 0.5) * 13.5;
      const cycle = ((t * (0.35 + (col % 7) * 0.04) + lane * 0.5) % 1 + 1) % 1;
      dummy.position.set(x, cycle * h - 0.2, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      packets.current.setMatrixAt(i, dummy.matrix);
    }
    packets.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group ref={group} position={[0, -2.05, 0.8]}>
      {heights.map((h, i) => {
        const x = (i / (count - 1) - 0.5) * 13.5;
        const ht = Math.pow(h, 1.35) * 3.6;
        return (
          <mesh key={i} position={[x, ht / 2, 0]}>
            <boxGeometry args={[0.028, ht, 0.028]} />
            <meshBasicMaterial
              color="#e08a3c"
              transparent
              opacity={0.85}
              depthWrite={false}
            />
          </mesh>
        );
      })}
      <instancedMesh ref={packets} args={[undefined, undefined, packetCount]}>
        <boxGeometry args={[0.05, 0.08, 0.05]} />
        <meshBasicMaterial
          color="#7ec8e3"
          transparent
          opacity={0.55}
          depthWrite={false}
        />
      </instancedMesh>
      {Array.from({ length: 18 }, (_, z) => (
        <mesh
          key={`g-${z}`}
          position={[0, 0.01, -z * 0.55]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <planeGeometry args={[16, 0.012]} />
          <meshBasicMaterial
            color="#c47b3a"
            transparent
            opacity={0.18 - z * 0.008}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}

function EdgePlate() {
  const { viewport } = useThree();
  const mat = useRef<THREE.ShaderMaterial>(null);
  const map = useMemo(() => {
    const tex = new THREE.TextureLoader().load(
      publicPath("/media/dubai-downtown.jpg"),
    );
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    return tex;
  }, []);

  useFrame(({ clock }) => {
    if (mat.current) mat.current.uniforms.uTime.value = clock.getElapsedTime();
  });

  const uniforms = useMemo(
    () => ({
      tMap: { value: map },
      uTime: { value: 0 },
    }),
    [map],
  );

  return (
    <mesh scale={[viewport.width, viewport.height, 1]} position={[0, 0, -4]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        ref={mat}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        uniforms={uniforms}
        vertexShader={`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={`
          uniform sampler2D tMap;
          uniform float uTime;
          varying vec2 vUv;
          void main() {
            vec2 texel = vec2(1.0 / 960.0, 1.0 / 540.0);
            float tl = dot(texture2D(tMap, vUv + vec2(-texel.x,  texel.y)).rgb, vec3(0.3, 0.5, 0.2));
            float t  = dot(texture2D(tMap, vUv + vec2( 0.0,      texel.y)).rgb, vec3(0.3, 0.5, 0.2));
            float tr = dot(texture2D(tMap, vUv + vec2( texel.x,  texel.y)).rgb, vec3(0.3, 0.5, 0.2));
            float l  = dot(texture2D(tMap, vUv + vec2(-texel.x,  0.0)).rgb, vec3(0.3, 0.5, 0.2));
            float r  = dot(texture2D(tMap, vUv + vec2( texel.x,  0.0)).rgb, vec3(0.3, 0.5, 0.2));
            float bl = dot(texture2D(tMap, vUv + vec2(-texel.x, -texel.y)).rgb, vec3(0.3, 0.5, 0.2));
            float b  = dot(texture2D(tMap, vUv + vec2( 0.0,     -texel.y)).rgb, vec3(0.3, 0.5, 0.2));
            float br = dot(texture2D(tMap, vUv + vec2( texel.x, -texel.y)).rgb, vec3(0.3, 0.5, 0.2));
            float gx = -tl - 2.0*l - bl + tr + 2.0*r + br;
            float gy = -tl - 2.0*t - tr + bl + 2.0*b + br;
            float edge = clamp(length(vec2(gx, gy)) * 1.8, 0.0, 1.0);
            float scan = 0.55 + 0.45 * sin(vUv.y * 42.0 + uTime * 1.4);
            vec3 copper = vec3(0.88, 0.48, 0.18);
            vec3 cyan = vec3(0.45, 0.78, 0.9);
            vec3 col = mix(copper, cyan, step(0.72, edge)) * edge * scan;
            float sweep = smoothstep(0.0, 0.08, abs(fract(vUv.y + uTime * 0.04) - 0.5) * 2.0);
            col *= 0.35 + (1.0 - sweep) * 0.65;
            gl_FragColor = vec4(col, edge * 0.55);
          }
        `}
      />
    </mesh>
  );
}

function Scene({ heights, progress }: { heights: number[]; progress: number }) {
  return (
    <>
      <EdgePlate />
      <DataSkyline heights={heights} progress={progress} />
    </>
  );
}

export function SkylineWebGL() {
  const reduced = usePrefersReducedMotion();
  const progress = useScrollProgress(".c2b-hero-pin");
  const [heights, setHeights] = useState(fallbackHeights);

  useEffect(() => {
    const img = new Image();
    img.onload = () => setHeights(sampleSkyline(img));
    img.src = publicPath("/media/dubai-downtown.jpg");
  }, []);

  if (reduced) return null;

  return (
    <Canvas
      className="pointer-events-none !absolute inset-0 z-[1] h-full w-full mix-blend-screen"
      camera={{ position: [0, 0.4, 8.5], fov: 32 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <Scene heights={heights} progress={progress} />
    </Canvas>
  );
}
