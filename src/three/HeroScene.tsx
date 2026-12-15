import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useMousePosition } from "../hooks/useMousePosition";

/*
  Sphère « réseau » : des nœuds répartis sur une sphère, reliés à leurs voisins.
  Elle tourne doucement et s'oriente vers la souris.
  Ce fichier est chargé à part (lazy), seulement sur ordinateur.
*/

const N = 140;

function NetworkSphere({ color }: { color: string }) {
  const group = useRef<THREE.Group>(null);
  const mouse = useMousePosition();

  const { points, lines } = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    // Répartition régulière sur la sphère (spirale de Fibonacci)
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = Math.PI * (3 - Math.sqrt(5)) * i;
      pts.push(new THREE.Vector3(Math.cos(th) * r, y, Math.sin(th) * r).multiplyScalar(1.6));
    }
    const seg: number[] = [];
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (pts[i].distanceTo(pts[j]) < 0.48) seg.push(...pts[i].toArray(), ...pts[j].toArray());
    const pGeo = new THREE.BufferGeometry().setFromPoints(pts);
    const lGeo = new THREE.BufferGeometry();
    lGeo.setAttribute("position", new THREE.Float32BufferAttribute(seg, 3));
    return { points: pGeo, lines: lGeo };
  }, []);

  useFrame((_, dt) => {
    const g = group.current;
    if (!g) return;
    const nx = (mouse.x.get() / innerWidth) * 2 - 1;
    const ny = (mouse.y.get() / innerHeight) * 2 - 1;
    g.rotation.y += dt * 0.12;
    // Inclinaison douce vers la souris
    g.rotation.x += (ny * 0.35 - g.rotation.x) * 0.04;
    g.rotation.z += (-nx * 0.2 - g.rotation.z) * 0.04;
  });

  return (
    <group ref={group}>
      <lineSegments geometry={lines}>
        <lineBasicMaterial color={color} transparent opacity={0.22} />
      </lineSegments>
      <points geometry={points}>
        <pointsMaterial color={color} size={0.045} sizeAttenuation transparent opacity={0.9} />
      </points>
    </group>
  );
}

export default function HeroScene({ active, theme }: { active: boolean; theme: string }) {
  // Relu à chaque changement de thème (theme ne sert qu'à déclencher le rendu)
  void theme;
  const color = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#ff4d6d";
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 4.2], fov: 50 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      frameloop={active ? "always" : "never"}
      aria-hidden
    >
      <NetworkSphere color={color} />
    </Canvas>
  );
}
