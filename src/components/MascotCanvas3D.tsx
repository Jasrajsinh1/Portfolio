'use client';

import { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  Environment,
  Lightformer,
  OrbitControls,
  useAnimations,
  useGLTF,
} from '@react-three/drei';
import * as THREE from 'three';

interface MascotCanvas3DProps {
  modelUrl: string;
  scrollProgress: number;
}

function GlowingPlatform({ scrollProgress }: { scrollProgress: number }) {
  const outerHaloRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (outerHaloRef.current) {
      outerHaloRef.current.rotation.z = t * 0.65;
    }
    if (groupRef.current) {
      const fadeT = Math.min(1, Math.max(0, (scrollProgress - 0.56) / 0.34));
      const scale = 1 - fadeT * 0.35;
      groupRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <group ref={groupRef} position={[0, -1.22, 0]}>
      <mesh>
        <cylinderGeometry args={[1.38, 1.52, 0.16, 64]} />
        <meshStandardMaterial color="#0f172a" metalness={0.72} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.09, 0]}>
        <cylinderGeometry args={[1.24, 1.27, 0.04, 64]} />
        <meshStandardMaterial
          color="#0b1322"
          emissive="#0d4440"
          emissiveIntensity={0.85}
          metalness={0.55}
          roughness={0.28}
        />
      </mesh>
      <mesh position={[0, 0.06, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.39, 0.036, 16, 72]} />
        <meshBasicMaterial color="#5eead4" />
      </mesh>
      <mesh ref={outerHaloRef} position={[0, -0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.64, 0.02, 12, 72, Math.PI * 1.45]} />
        <meshBasicMaterial color="#a855f7" transparent opacity={0.72} />
      </mesh>
    </group>
  );
}

function RiggedGLBMascot({
  modelUrl,
  scrollProgress,
}: {
  modelUrl: string;
  scrollProgress: number;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const { scene, animations } = useGLTF(modelUrl);
  const { actions, names } = useAnimations(animations, groupRef);
  const activeClipRef = useRef<string>('');
  const waveXYUniformRef = useRef<{ value: number }>({ value: 0 });
  const beckonYZUniformRef = useRef<{ value: number }>({ value: 0 });
  const beckonMixRef = useRef<number>(0);
  const hasAnimations = names.length > 0;

  // Clone scene & inject GPU dual-axis hand shader + cleaned PBR materials before first WebGL frame
  const clonedScene = useMemo(() => {
    const cloned = scene.clone(true);
    const waveXYUniform = waveXYUniformRef.current;
    const beckonYZUniform = beckonYZUniformRef.current;

    cloned.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        const origMats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        const nextMats = origMats.map((origMat) => {
          if (!origMat) return origMat;
          const mat = origMat.clone();
          if ((mat as THREE.MeshStandardMaterial).isMeshStandardMaterial) {
            const std = mat as THREE.MeshStandardMaterial;
            if (std.map) {
              std.map.colorSpace = THREE.SRGBColorSpace;
              std.map.anisotropy = 16;
              std.map.minFilter = THREE.LinearMipmapLinearFilter;
              std.map.magFilter = THREE.LinearFilter;
              std.map.needsUpdate = true;
            }
            if (!hasAnimations) {
              std.metalnessMap = null;
              std.roughnessMap = null;
              std.metalness = 0.06;
              std.roughness = 0.62;
              std.envMapIntensity = 0.85;
              if (std.normalScale) {
                std.normalScale.set(0.42, 0.42);
              }
              std.customProgramCacheKey = () => 'tripo-hand-wave-v2';
              std.onBeforeCompile = (shader) => {
                shader.uniforms.uWaveXY = waveXYUniform;
                shader.uniforms.uBeckonYZ = beckonYZUniform;
                shader.vertexShader =
                  `uniform float uWaveXY;\nuniform float uBeckonYZ;\n` +
                  shader.vertexShader;

                shader.vertexShader = shader.vertexShader.replace(
                  '#include <beginnormal_vertex>',
                  `#include <beginnormal_vertex>
                  float wNx = smoothstep(-0.072, -0.085, position.x);
                  float wNy = smoothstep(0.615, 0.695, position.y);
                  float wNz = smoothstep(0.018, 0.052, position.z);
                  float waveWeightN = wNx * wNy * wNz;
                  if (waveWeightN > 0.001) {
                    float aNxy = uWaveXY * waveWeightN;
                    float cNxy = cos(aNxy), sNxy = sin(aNxy);
                    objectNormal.xy = vec2(
                      objectNormal.x * cNxy - objectNormal.y * sNxy,
                      objectNormal.x * sNxy + objectNormal.y * cNxy
                    );
                    float aNyz = uBeckonYZ * waveWeightN;
                    float cNyz = cos(aNyz), sNyz = sin(aNyz);
                    objectNormal.yz = vec2(
                      objectNormal.y * cNyz - objectNormal.z * sNyz,
                      objectNormal.y * sNyz + objectNormal.z * cNyz
                    );
                  }`
                );

                shader.vertexShader = shader.vertexShader.replace(
                  '#include <begin_vertex>',
                  `#include <begin_vertex>
                  float wx = smoothstep(-0.072, -0.085, position.x);
                  float wy = smoothstep(0.615, 0.695, position.y);
                  float wz = smoothstep(0.018, 0.052, position.z);
                  float waveWeight = wx * wy * wz;
                  if (waveWeight > 0.001) {
                    vec3 pivot = vec3(-0.145, 0.675, 0.075);
                    vec3 rel = transformed - pivot;

                    // 1. Hi side-to-side wave (XY plane)
                    float aXY = uWaveXY * waveWeight;
                    float cXY = cos(aXY), sXY = sin(aXY);
                    rel.xy = vec2(
                      rel.x * cXY - rel.y * sXY,
                      rel.x * sXY + rel.y * cXY
                    );

                    // 2. Follow-me back-and-forth beckon (YZ plane)
                    float aYZ = uBeckonYZ * waveWeight;
                    float cYZ = cos(aYZ), sYZ = sin(aYZ);
                    rel.yz = vec2(
                      rel.y * cYZ - rel.z * sYZ,
                      rel.y * sYZ + rel.z * cYZ
                    );

                    transformed = pivot + rel;
                  }`
                );
              };
            } else {
              std.envMapIntensity = 0.9;
            }
            std.needsUpdate = true;
          }
          return mat;
        });
        mesh.material = Array.isArray(mesh.material) ? nextMats : nextMats[0];
      }
    });
    return cloned;
  }, [scene, hasAnimations]);

  const { waveClip, walkClip, idleClip, modelScale, yBase, centerX, centerZ } = useMemo(() => {
    const findClip = (candidates: string[]) =>
      names.find((n) => candidates.some((c) => n.toLowerCase().includes(c))) ??
      names[0] ??
      '';

    const box = new THREE.Box3().setFromObject(clonedScene);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const targetHeight = 2.28;
    const scale = size.y > 0.01 ? targetHeight / size.y : 1;
    const minY = box.min.y * scale;

    return {
      waveClip: findClip(['wave', 'hello', 'greet']),
      walkClip: findClip(['walk', 'run']),
      idleClip: findClip(['idle', 'stand']),
      modelScale: scale,
      yBase: -1.11 - minY,
      centerX: -center.x * scale,
      centerZ: -center.z * scale,
    };
  }, [clonedScene, names]);

  useEffect(() => {
    if (!hasAnimations) return;
    const desired =
      scrollProgress < 0.14
        ? waveClip || idleClip
        : scrollProgress < 0.88
          ? walkClip || waveClip || idleClip
          : idleClip || walkClip;

    if (!desired || desired === activeClipRef.current) return;
    const prev = activeClipRef.current ? actions[activeClipRef.current] : null;
    const next = actions[desired];
    if (!next) return;

    next.reset().fadeIn(0.28).play();
    if (prev && prev !== next) {
      prev.fadeOut(0.28);
    }
    activeClipRef.current = desired;
  }, [actions, hasAnimations, idleClip, scrollProgress, walkClip, waveClip]);

  useFrame(({ clock, pointer }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    const turnT = THREE.MathUtils.smoothstep(scrollProgress, 0.12, 0.48);
    const fadeT = THREE.MathUtils.smoothstep(scrollProgress, 0.56, 0.92);

    // Switch between Hi wave (XY) at top and Follow-Me back-and-forth beckon (YZ) when "Follow me!" box shows (scrollProgress >= 0.16)
    if (!hasAnimations) {
      const targetBeckon = scrollProgress >= 0.16 ? 1 : 0;
      beckonMixRef.current = THREE.MathUtils.lerp(
        beckonMixRef.current,
        targetBeckon,
        0.14
      );
      const mixVal = beckonMixRef.current;
      waveXYUniformRef.current.value = Math.sin(t * 5.6) * 0.34 * (1 - mixVal);
      beckonYZUniformRef.current.value = (Math.sin(t * 6.2) * 0.46 - 0.18) * mixVal;
    }

    // Gentle life-like idle motion & pointer tracking when no skeletal clips exist
    const idleTilt = !hasAnimations ? Math.sin(t * 2.1) * 0.035 + pointer.x * 0.12 : 0;
    const stepBob =
      !hasAnimations && scrollProgress > 0.16
        ? Math.abs(Math.sin(t * 7.0)) * 0.055 * Math.min(1, (scrollProgress - 0.16) * 3)
        : Math.sin(t * 2.2) * 0.015;
    const walkSway =
      !hasAnimations && scrollProgress > 0.2
        ? Math.sin(t * 7.0) * 0.045
        : 0;

    groupRef.current.rotation.y = turnT * Math.PI + idleTilt;
    groupRef.current.rotation.z = walkSway;
    groupRef.current.rotation.x = !hasAnimations ? fadeT * 0.08 : 0;

    groupRef.current.position.x = centerX;
    groupRef.current.position.z = centerZ - fadeT * 1.35;
    const s = modelScale * (1 - fadeT * 0.42);
    groupRef.current.scale.set(s, s, s);
    groupRef.current.position.y = yBase + stepBob + fadeT * 0.12;
  });

  return (
    <group ref={groupRef} position={[centerX, yBase, centerZ]}>
      <primitive object={clonedScene} />
    </group>
  );
}

export default function MascotCanvas3D({
  modelUrl,
  scrollProgress,
}: MascotCanvas3DProps) {
  const fadeT = Math.min(1, Math.max(0, (scrollProgress - 0.56) / 0.34));
  const canvasOpacity = Math.max(0, 1 - fadeT * 1.15);

  return (
    <div
      className="pointer-events-auto h-full w-full cursor-grab transition-opacity duration-100 active:cursor-grabbing"
      style={{ opacity: canvasOpacity }}
    >
      <Canvas
        camera={{ position: [0, 0.45, 6.45], fov: 33 }}
        dpr={[1, 2]}
        gl={{
          alpha: true,
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.15,
        }}
      >
        {/* Studio IBL Environment for crisp PBR shading without external HDR downloads */}
        <Environment resolution={256}>
          <group rotation={[-Math.PI / 4, 0, 0]}>
            <Lightformer
              form="rect"
              intensity={2.2}
              color="#fff8f0"
              position={[0, 4, 5]}
              scale={[8, 5, 1]}
            />
            <Lightformer
              form="rect"
              intensity={1.6}
              color="#5eead4"
              position={[-5, 2, -2]}
              rotation={[0, Math.PI / 2, 0]}
              scale={[6, 4, 1]}
            />
            <Lightformer
              form="rect"
              intensity={1.4}
              color="#a855f7"
              position={[5, 2, -2]}
              rotation={[0, -Math.PI / 2, 0]}
              scale={[6, 4, 1]}
            />
          </group>
        </Environment>

        <ambientLight intensity={0.7} color="#f1f5f9" />
        <directionalLight position={[2.2, 4.5, 4.5]} intensity={1.6} color="#fffaf2" />
        <directionalLight position={[-2.5, 2.0, 3.2]} intensity={0.85} color="#dbeafe" />
        <pointLight position={[-2.2, 1.8, -1.6]} intensity={2.4} color="#5eead4" />
        <pointLight position={[2.2, 1.8, -1.6]} intensity={2.2} color="#a855f7" />

        <GlowingPlatform scrollProgress={scrollProgress} />

        <Suspense fallback={null}>
          <RiggedGLBMascot modelUrl={modelUrl} scrollProgress={scrollProgress} />
          <OrbitControls enableZoom={false} enablePan={false} />
        </Suspense>
      </Canvas>
    </div>
  );
}
