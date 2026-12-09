"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  useGLTF,
  useTexture,
} from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { usePrefersReducedMotion, useScrollProgress } from "@/lib/motion";
import { publicPath } from "@/lib/paths";

function seeded(i: number) {
  const x = Math.sin(i * 127.1) * 43758.5453;
  return x - Math.floor(x);
}

function CoreAssembly({ progress }: { progress: number }) {
  const group = useRef<THREE.Group>(null);
  const board = useGLTF(publicPath("/models/circuit_board/circuit_board_1k.gltf"));
  const rack = useGLTF(publicPath("/models/worn_metal_rack/worn_metal_rack_1k.gltf"));
  const boardClone = useMemo(() => board.scene.clone(true), [board]);
  const rackClone = useMemo(() => rack.scene.clone(true), [rack]);
  const textures = useTexture(
    {
      map: publicPath("/textures/metal_plate_diff_1k.jpg"),
      normalMap: publicPath("/textures/metal_plate_nor_gl_1k.jpg"),
      roughnessMap: publicPath("/textures/metal_plate_rough_1k.jpg"),
    },
    (loaded) => {
      const maps = Array.isArray(loaded) ? loaded : Object.values(loaded);
      maps.forEach((tex) => {
        tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      });
      const map = Array.isArray(loaded) ? loaded[0] : loaded.map;
      map.colorSpace = THREE.SRGBColorSpace;
    },
  );

  const material = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      map: textures.map,
      normalMap: textures.normalMap,
      roughnessMap: textures.roughnessMap,
      metalness: 0.58,
      roughness: 0.42,
      color: new THREE.Color("#c3ced6"),
    });
  }, [textures]);

  const blocks = useMemo(() => {
    const items: {
      key: number;
      from: THREE.Vector3;
      to: THREE.Vector3;
      rot: THREE.Euler;
      scale: THREE.Vector3;
    }[] = [];
    let k = 0;
    for (let x = -2; x <= 2; x++) {
      for (let y = -2; y <= 2; y++) {
        for (let z = -2; z <= 2; z++) {
          if (x === 0 && y === 0 && z === 0) continue;
          if (seeded(k + 3) < 0.38) {
            k++;
            continue;
          }
          const to = new THREE.Vector3(x * 0.72, y * 0.46, z * 0.72);
          const from = to
            .clone()
            .multiplyScalar(2.8)
            .add(
              new THREE.Vector3(
                (seeded(k) - 0.5) * 4,
                (seeded(k + 1) - 0.5) * 3,
                (seeded(k + 2) - 0.5) * 4,
              ),
            );
          items.push({
            key: k,
            from,
            to,
            rot: new THREE.Euler(
              seeded(k + 9) * 0.4,
              seeded(k + 11) * Math.PI,
              seeded(k + 13) * 0.2,
            ),
            scale: new THREE.Vector3(
              0.55 + seeded(k + 4) * 0.25,
              0.18 + seeded(k + 5) * 0.12,
              0.4 + seeded(k + 6) * 0.3,
            ),
          });
          k++;
        }
      }
    }
    return items;
  }, []);

  const lines = useMemo(() => {
    const pos: number[] = [];
    blocks.forEach((b, i) => {
      if (i % 4 !== 0) return;
      pos.push(0, 0, 0, b.to.x, b.to.y, b.to.z);
    });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    return geo;
  }, [blocks]);

  useFrame((_, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.08;
    const t = THREE.MathUtils.smootherstep(progress, 0, 0.85);
    group.current.rotation.x = THREE.MathUtils.lerp(0.18, -0.12, t);
  });

  const t = 0.4 + 0.6 * THREE.MathUtils.smootherstep(progress, 0, 0.85);

  return (
    <group ref={group}>
      <primitive
        object={boardClone}
        scale={4.4}
        position={[0, 0.04, 0]}
        rotation={[Math.PI / 2, 0, t * 0.25]}
      />
      <primitive
        object={rackClone}
        scale={1.55}
        position={[1.45, -1.05, -0.55]}
        rotation={[0, -0.35, 0]}
      />
      {blocks.map((b) => {
        const p = new THREE.Vector3().lerpVectors(b.from, b.to, t);
        return (
          <mesh
            key={b.key}
            position={p}
            rotation={b.rot}
            scale={b.scale}
            material={material}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[1, 1, 1]} />
          </mesh>
        );
      })}
      <lineSegments geometry={lines}>
        <lineBasicMaterial
          color="#00adef"
          transparent
          opacity={0.22 + t * 0.25}
        />
      </lineSegments>
    </group>
  );
}

useGLTF.preload(publicPath("/models/circuit_board/circuit_board_1k.gltf"));
useGLTF.preload(publicPath("/models/worn_metal_rack/worn_metal_rack_1k.gltf"));

export function LatticeScene() {
  const reduced = usePrefersReducedMotion();
  const progress = useScrollProgress();

  if (reduced) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={publicPath("/media/server-room.jpg")}
        alt="Server room"
        className="h-full w-full object-cover"
      />
    );
  }

  return (
    <Canvas
      camera={{ position: [2.6, 1.35, 4.6], fov: 36 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
    >
      <color attach="background" args={["#07090b"]} />
      <hemisphereLight args={["#d5e2ec", "#12100c", 0.85]} />
      <ambientLight intensity={0.28} />
      <directionalLight position={[4, 6, 3]} intensity={2.1} color="#fff4e8" />
      <directionalLight position={[-4, 2, -2]} intensity={0.55} color="#7ad4f0" />
      <spotLight position={[1.5, 4, 2]} intensity={1.6} angle={0.45} penumbra={0.7} color="#ffffff" />
      <CoreAssembly progress={progress} />
      <ContactShadows
        position={[0, -1.6, 0]}
        opacity={0.45}
        scale={12}
        blur={2.2}
        far={4}
      />
      <Environment files={publicPath("/hdr/empty_warehouse_01_1k.hdr")} />
    </Canvas>
  );
}
