import { type Finish } from "@/components/studio/types";

const FINISH = {
  polished: { roughness: 0.07, metalAdd: 0.08, transmission: 1 },
  satin: { roughness: 0.32, metalAdd: 0, transmission: 0.65 },
  matte: { roughness: 0.78, metalAdd: -0.12, transmission: 0.15 },
} as const;

function Gem({
  color,
  roughness,
  metalness,
  transmission,
  ior = 1.62,
  emissive = "#000000",
}: {
  color: string;
  roughness: number;
  metalness: number;
  transmission: number;
  ior?: number;
  emissive?: string;
}) {
  return (
    <meshPhysicalMaterial
      color={color}
      roughness={roughness}
      metalness={metalness}
      transmission={Math.min(0.35, transmission * 0.4)}
      thickness={0.8}
      ior={ior}
      emissive={emissive}
      emissiveIntensity={0.12}
      clearcoat={0.7}
      clearcoatRoughness={0.15}
      attenuationColor={color}
      attenuationDistance={2.4}
      envMapIntensity={1.1}
    />
  );
}

export function SpecimenModel({ id, finish }: { id: string; finish: Finish }) {
  const f = FINISH[finish];
  const r = f.roughness;
  const t = 0.82 * f.transmission;

  if (id === "fluorite") {
    return (
      <group position={[0, 0.55, 0]}>
        {[
          [0, 0, 0, 0.72],
          [0.38, 0.22, 0.12, 0.42],
          [-0.32, 0.18, -0.16, 0.36],
          [0.12, 0.46, -0.28, 0.28],
        ].map(([x, y, z, s], i) => (
          <mesh key={i} position={[x, y, z]} rotation={[0.2 * i, 0.4 * i, 0.1]} castShadow>
            <boxGeometry args={[s, s, s]} />
            <Gem color="#3d6fd6" roughness={r} metalness={0.05} transmission={t} ior={1.43} />
          </mesh>
        ))}
      </group>
    );
  }

  if (id === "gold") {
    const metal = Math.min(1, 0.95 + f.metalAdd);
    return (
      <group position={[0, 0.45, 0]}>
        {[
          [0, 0.2, 0, 0.55],
          [0.28, 0.05, 0.18, 0.32],
          [-0.22, 0.12, -0.2, 0.28],
          [0.08, 0.42, -0.12, 0.22],
          [-0.3, -0.05, 0.16, 0.2],
        ].map(([x, y, z, s], i) => (
          <mesh key={i} position={[x, y, z]} rotation={[0.3 * i, 0.7 * i, 0.2]} castShadow>
            <octahedronGeometry args={[s, 0]} />
            <meshStandardMaterial color="#e8cc7a" metalness={metal} roughness={Math.max(0.16, r - 0.05)} />
          </mesh>
        ))}
      </group>
    );
  }

  if (id === "emerald") {
    return (
      <group position={[0, 0.35, 0]}>
        <mesh position={[0, 0, 0]} rotation={[0.08, 0.4, 0]} receiveShadow castShadow>
          <boxGeometry args={[1.35, 0.42, 0.95]} />
          <meshStandardMaterial color="#e8e4da" roughness={0.82} metalness={0.02} />
        </mesh>
        {[
          [-0.22, 0.55, 0.08, 0.18, 0.9],
          [0.2, 0.62, -0.1, 0.14, 1.05],
          [0.02, 0.48, 0.22, 0.11, 0.7],
        ].map(([x, y, z, rad, h], i) => (
          <mesh key={i} position={[x, y, z]} rotation={[0.05 * i, 0.3 * i, 0.04]} castShadow>
            <cylinderGeometry args={[rad * 0.85, rad, h, 6]} />
            <Gem color="#1f8a4d" roughness={r} metalness={0.04} transmission={t} ior={1.58} />
          </mesh>
        ))}
      </group>
    );
  }

  if (id === "rhodochrosite") {
    return (
      <group position={[0, 0.15, 0]}>
        <mesh position={[0, 0.85, 0]} rotation={[0.04, 0, 0.03]} castShadow>
          <cylinderGeometry args={[0.12, 0.42, 1.7, 8]} />
          <Gem color="#c43b4a" roughness={r} metalness={0.08} transmission={t * 0.45} ior={1.6} emissive="#4a1018" />
        </mesh>
        <mesh position={[0, 0.2, 0]} castShadow>
          <cylinderGeometry args={[0.38, 0.5, 0.22, 8]} />
          <meshStandardMaterial color="#8a2a34" roughness={0.55} />
        </mesh>
      </group>
    );
  }

  if (id === "tanzanite") {
    return (
      <group position={[0, 0.7, 0]}>
        <mesh rotation={[0.12, 0.35, 0.08]} castShadow>
          <cylinderGeometry args={[0.28, 0.42, 1.55, 6]} />
          <Gem color="#4b3cb8" roughness={r} metalness={0.06} transmission={t} ior={1.69} emissive="#1a1450" />
        </mesh>
        <mesh position={[0, 0.82, 0]} rotation={[0.12, 0.35, 0.08]} castShadow>
          <coneGeometry args={[0.28, 0.28, 6]} />
          <Gem color="#6a58d4" roughness={r} metalness={0.06} transmission={t} ior={1.69} />
        </mesh>
      </group>
    );
  }

  return (
    <group position={[0, 0.55, 0]}>
      <mesh rotation={[0.08, 0.2, 0.04]} castShadow>
        <cylinderGeometry args={[0.22, 0.3, 0.95, 6]} />
        <Gem color="#2f8a5a" roughness={r} metalness={0.05} transmission={t} ior={1.64} />
      </mesh>
      <mesh position={[0, -0.72, 0]} rotation={[0.08, 0.2, 0.04]} castShadow>
        <cylinderGeometry args={[0.3, 0.26, 0.55, 6]} />
        <Gem color="#d46a8a" roughness={r} metalness={0.05} transmission={t} ior={1.64} />
      </mesh>
      <mesh position={[0.22, 0.1, 0.12]} rotation={[0.3, -0.4, 0.2]} castShadow>
        <cylinderGeometry args={[0.1, 0.13, 0.7, 6]} />
        <Gem color="#3a9a66" roughness={r} metalness={0.05} transmission={t} ior={1.64} />
      </mesh>
    </group>
  );
}
