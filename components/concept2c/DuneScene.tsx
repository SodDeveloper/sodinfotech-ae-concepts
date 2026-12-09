"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, useTexture } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { usePrefersReducedMotion, useScrollProgress } from "@/lib/motion";
import { publicPath } from "@/lib/paths";

function DuneMesh({ progress }: { progress: number }) {
  const mesh = useRef<THREE.Mesh>(null);
  const textures = useTexture(
    {
      map: publicPath("/textures/sand_01_diff_1k.jpg"),
      normalMap: publicPath("/textures/sand_01_nor_gl_1k.jpg"),
      roughnessMap: publicPath("/textures/sand_01_rough_1k.jpg"),
    },
    (loaded) => {
      const maps = Array.isArray(loaded) ? loaded : Object.values(loaded);
      maps.forEach((tex) => {
        tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(3, 3);
      });
      const map = Array.isArray(loaded) ? loaded[0] : loaded.map;
      map.colorSpace = THREE.SRGBColorSpace;
    },
  );

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
    }),
    [],
  );

  const material = useMemo(() => {
    const mat = new THREE.MeshStandardMaterial({
      map: textures.map,
      normalMap: textures.normalMap,
      roughnessMap: textures.roughnessMap,
      roughness: 0.92,
      metalness: 0.04,
      color: new THREE.Color("#d9b48a"),
    });
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = uniforms.uTime;
      shader.uniforms.uScroll = uniforms.uScroll;
      shader.vertexShader = shader.vertexShader.replace(
        "#include <common>",
        `#include <common>
         uniform float uTime;
         uniform float uScroll;`,
      );
      shader.vertexShader = shader.vertexShader.replace(
        "#include <begin_vertex>",
        `
        float dx = position.x;
        float dz = position.z;
        float d = sin(dx * 0.32 + uTime * 0.07) * 0.42;
        d += sin(dz * 0.18 + dx * 0.08) * 0.78;
        d += sin(dx * 1.15 + dz * 0.9 + uTime * 0.04) * 0.14;
        d += sin(dz * 2.4) * 0.06;
        d *= mix(1.15, 1.85, uScroll);
        vec3 transformed = vec3(position.x, position.y + d, position.z);
        `,
      );
    };
    mat.customProgramCacheKey = () => "dune-displace-v1";
    return mat;
  }, [textures, uniforms]);

  useFrame(({ clock }) => {
    uniforms.uTime.value = clock.getElapsedTime();
    uniforms.uScroll.value = progress;
    if (mesh.current) {
      mesh.current.rotation.y = progress * 0.12 - 0.08;
      mesh.current.position.z = THREE.MathUtils.lerp(0, -1.4, progress);
    }
  });

  return (
    <mesh
      ref={mesh}
      rotation={[-Math.PI / 2.35, 0, 0]}
      position={[0, -1.15, 0]}
      material={material}
    >
      <planeGeometry args={[28, 18, 192, 128]} />
    </mesh>
  );
}

function Dunes({ progress }: { progress: number }) {
  return (
    <>
      <color attach="background" args={["#c9b396"]} />
      <fog attach="fog" args={["#c9b396", 8, 28]} />
      <hemisphereLight args={["#f3d7b0", "#6a4a32", 0.7]} />
      <ambientLight intensity={0.22} />
      <directionalLight
        position={[-8, 2.4, 4]}
        intensity={2.4}
        color="#ffc08a"
        castShadow={false}
      />
      <directionalLight position={[4, 1.2, -3]} intensity={0.35} color="#7a8aa0" />
      <DuneMesh progress={progress} />
      <Environment files={publicPath("/hdr/qwantani_noon_1k.hdr")} environmentIntensity={0.35} />
    </>
  );
}

export function DuneScene() {
  const reduced = usePrefersReducedMotion();
  const progress = useScrollProgress(".c2c-hero-pin");

  if (reduced) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={publicPath("/media/dunes.jpg")}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
    );
  }

  return (
    <Canvas
      className="!absolute inset-0 z-0 h-full w-full"
      camera={{ position: [0, 1.6, 7.2], fov: 38 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true }}
    >
      <Dunes progress={progress} />
    </Canvas>
  );
}
