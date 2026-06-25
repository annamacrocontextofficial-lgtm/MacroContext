"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";

// ─── constants ────────────────────────────────────────────────────────────────

const DESKTOP_COUNT = 900;
const MOBILE_COUNT  = 320;

const HUB_POSITIONS: [number, number, number][] = [
  [-2.1,  0.9,  0.0],  // 0 VIX         red
  [-2.4,  0.1,  0.2],  // 1 MOVE         red
  [-1.9, -0.7,  0.0],  // 2 HY_SPREAD    red
  [ 1.7,  1.1,  0.1],  // 3 YIELD_10Y    green
  [ 1.4,  0.4, -0.1],  // 4 YIELD_2Y     green
  [ 0.2, -1.8,  0.3],  // 5 DXY          green
  [ 2.0, -0.4, -0.2],  // 6 SPX_MOM      green
  [ 0.5,  0.5,  1.0],  // 7 FED_FUTURES  amber
];
const HUB_COLORS = [
  "#FF4444","#FF4444","#FF4444",
  "#00FF88","#00FF88","#00FF88","#00FF88",
  "#FFB347",
];
const CONN_PAIRS = [
  [0,1],[1,2],[0,2],          // risk cluster
  [3,4],[4,5],[5,6],[3,6],    // safe cluster
  [7,3],[7,0],                // macro bridges
];

// ─── helpers ──────────────────────────────────────────────────────────────────

function ease(t: number) {
  const c = Math.min(1, Math.max(0, t));
  return c < 0.5 ? 4*c*c*c : 1 - Math.pow(-2*c+2,3)/2;
}
function lerp(a: number, b: number, t: number) { return a + (b-a)*t; }

// ─── Particles ────────────────────────────────────────────────────────────────

interface Props {
  scrollRef: React.RefObject<number>;
  mouseRef:  React.RefObject<{ x: number; y: number }>;
}

function Particles({ scrollRef, mouseRef }: Props) {
  const meshRef = useRef<THREE.Points>(null!);
  const clock   = useRef(0);

  const data = useMemo(() => {
    const COUNT = typeof window === "undefined" ? DESKTOP_COUNT
      : window.innerWidth < 768 ? MOBILE_COUNT : DESKTOP_COUNT;

    // chaos positions — random sphere
    const chaos = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi   = Math.acos(2 * Math.random() - 1);
      const r     = 0.8 + Math.random() * 3.2;
      chaos[i*3  ] = r * Math.sin(phi) * Math.cos(theta);
      chaos[i*3+1] = r * Math.sin(phi) * Math.sin(theta) * 0.62;
      chaos[i*3+2] = r * Math.cos(phi) * 0.34;
    }

    // order positions — fibonacci sphere
    const order = new Float32Array(COUNT * 3);
    const PHI   = Math.PI * (3 - Math.sqrt(5));
    const R     = 2.7;
    for (let i = 0; i < COUNT; i++) {
      const y    = 1 - (i / (COUNT-1)) * 2;
      const r    = Math.sqrt(1 - y*y);
      const th   = PHI * i;
      order[i*3  ] = Math.cos(th) * r * R;
      order[i*3+1] = y * R * 0.62;
      order[i*3+2] = Math.sin(th) * r * R * 0.34;
    }

    // target colors for order state (green / red / neutral based on sphere position)
    const tCol = new Float32Array(COUNT * 3);
    const PHI2 = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < COUNT; i++) {
      const y  = 1 - (i / (COUNT-1)) * 2;
      const r  = Math.sqrt(1 - y*y);
      const x  = Math.cos(PHI2 * i) * r;
      if (x < -0.38) {
        tCol[i*3]=1; tCol[i*3+1]=0.267; tCol[i*3+2]=0.267; // red
      } else if (y > 0.28 || (y > -0.15 && x > 0.28)) {
        tCol[i*3]=0; tCol[i*3+1]=1; tCol[i*3+2]=0.533;     // green
      } else {
        tCol[i*3]=0.32; tCol[i*3+1]=0.32; tCol[i*3+2]=0.32; // neutral
      }
    }

    // geometry (init gray)
    const initPos = chaos.slice();
    const initCol = new Float32Array(COUNT * 3).fill(0.36);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(initPos, 3));
    geo.setAttribute("color",    new THREE.BufferAttribute(initCol, 3));

    return { COUNT, chaos, order, tCol, geo };
  }, []);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    clock.current += delta * 0.5;
    const time = clock.current;

    const scroll   = scrollRef.current ?? 0;
    const progress = ease(scroll * 2.8);
    const chaos01  = 1 - progress;

    const mx = (mouseRef.current?.x ?? 0) * 3.0;
    const my = (mouseRef.current?.y ?? 0) * 2.0;

    const posAttr = meshRef.current.geometry.attributes.position as THREE.BufferAttribute;
    const colAttr = meshRef.current.geometry.attributes.color    as THREE.BufferAttribute;
    const { COUNT, chaos, order, tCol } = data;

    for (let i = 0; i < COUNT; i++) {
      const c = i * 3;
      const cx = chaos[c], cy = chaos[c+1], cz = chaos[c+2];
      const ox = order[c], oy = order[c+1], oz = order[c+2];

      // per-particle brownian noise (no allocations, pure math)
      const seed = i * 0.14159;
      const nx = Math.sin(seed        + time*0.38) * Math.cos(seed*0.7 + time*0.25) * 0.07 * chaos01;
      const ny = Math.cos(seed*1.3    + time*0.44) * Math.sin(seed*0.5 + time*0.31) * 0.06 * chaos01;

      let x = lerp(cx, ox, progress) + nx;
      let y = lerp(cy, oy, progress) + ny;
      const z = lerp(cz, oz, progress);

      // mouse repulsion in XY
      const dx = x - mx, dy = y - my;
      const dSq = dx*dx + dy*dy;
      if (dSq < 0.9 && dSq > 1e-5) {
        const d   = Math.sqrt(dSq);
        const rep = (0.9 - dSq) * 0.11 / d;
        x += dx * rep;
        y += dy * rep;
      }

      posAttr.setXYZ(i, x, y, z);

      // color: flickery gray → assigned hue
      const gray = 0.30 + 0.09 * Math.sin(time*1.1 + seed);
      colAttr.setXYZ(
        i,
        lerp(gray, tCol[c],   progress),
        lerp(gray, tCol[c+1], progress),
        lerp(gray, tCol[c+2], progress),
      );
    }

    posAttr.needsUpdate = true;
    colAttr.needsUpdate = true;
  });

  return (
    <points ref={meshRef} geometry={data.geo}>
      <pointsMaterial
        size={0.033}
        vertexColors
        transparent
        opacity={0.82}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

// ─── Hub network ──────────────────────────────────────────────────────────────

function HubNetwork({ scrollRef }: { scrollRef: React.RefObject<number> }) {
  const linesRef = useRef<THREE.LineSegments>(null!);
  const hubGrpRef = useRef<THREE.Group>(null!);

  const lineGeo = useMemo(() => {
    const n    = CONN_PAIRS.length;
    const pos  = new Float32Array(n * 6);
    const cols = new Float32Array(n * 6);

    CONN_PAIRS.forEach(([a, b], idx) => {
      const ha = HUB_POSITIONS[a], hb = HUB_POSITIONS[b];
      const ca = new THREE.Color(HUB_COLORS[a]);
      const cb = new THREE.Color(HUB_COLORS[b]);
      const base = idx * 6;
      pos.set( [...ha, ...hb], base);
      cols.set([ca.r, ca.g, ca.b, cb.r, cb.g, cb.b], base);
    });

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos,  3));
    geo.setAttribute("color",    new THREE.BufferAttribute(cols, 3));
    return geo;
  }, []);

  useFrame(() => {
    const progress = ease((scrollRef.current ?? 0) * 2.8);
    const opacity  = Math.max(0, (progress - 0.5) / 0.5);

    if (linesRef.current) {
      (linesRef.current.material as THREE.LineBasicMaterial).opacity = opacity * 0.5;
    }
    if (hubGrpRef.current) {
      hubGrpRef.current.children.forEach((ch) => {
        const mat = (ch as THREE.Mesh).material as THREE.MeshBasicMaterial;
        mat.opacity = opacity;
      });
    }
  });

  return (
    <>
      <lineSegments ref={linesRef} geometry={lineGeo}>
        <lineBasicMaterial vertexColors transparent opacity={0} />
      </lineSegments>

      <group ref={hubGrpRef}>
        {HUB_POSITIONS.map((pos, i) => (
          <mesh key={i} position={pos}>
            <sphereGeometry args={[0.065, 10, 10]} />
            <meshBasicMaterial color={HUB_COLORS[i]} transparent opacity={0} />
          </mesh>
        ))}
      </group>
    </>
  );
}

// ─── Canvas export ────────────────────────────────────────────────────────────

export default function HeroCanvas({ scrollRef, mouseRef }: Props) {
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

  return (
    <Canvas
      camera={{ position: [0, 0, 5.8], fov: 56 }}
      dpr={[1, isMobile ? 1 : 1.5]}
      gl={{ antialias: false, alpha: true }}
      style={{ background: "transparent" }}
    >
      <Particles   scrollRef={scrollRef} mouseRef={mouseRef} />
      <HubNetwork  scrollRef={scrollRef} />
      {!isMobile && (
        <EffectComposer>
          <Bloom intensity={0.55} luminanceThreshold={0.12} luminanceSmoothing={0.85} />
        </EffectComposer>
      )}
    </Canvas>
  );
}
