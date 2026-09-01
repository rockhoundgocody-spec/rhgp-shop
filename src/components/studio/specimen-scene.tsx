import { Suspense, useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, OrbitControls } from "@react-three/drei";
import { SpecimenModel } from "@/components/studio/specimen-model";

const CAM: [number, number, number] = [0, 1.35, 4.6];

export function SpecimenScene({
  specimenId,
  autoRotate,
}: {
  specimenId: string;
  autoRotate: boolean;
}) {
  const reduceRef = useRef(false);
  useEffect(() => {
    reduceRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  return (
    <Canvas
      className="touch-none"
      style={{ width: "100%", height: "100%", display: "block" }}
      shadows
      dpr={[1, 2]}
      camera={{ position: CAM, fov: 38, near: 0.1, far: 40 }}
      gl={{ antialias: true, alpha: false }}
    >
      <color attach="background" args={["#080808"]} />
      <Suspense fallback={null}>
        <ambientLight intensity={0.22} />
        <hemisphereLight args={["#f3efe6", "#101011", 0.4]} />
        <directionalLight position={[3.2, 4.4, 2.4]} intensity={1.45} castShadow shadow-mapSize={[1024, 1024]} />
        <directionalLight position={[-3.4, 1.6, -1.8]} intensity={0.55} color="#c9c0ab" />
        <pointLight position={[0.4, 2.8, 1.2]} intensity={1.1} color="#f3efe6" />
        <SpecimenModel id={specimenId} finish="polished" />
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <circleGeometry args={[2.4, 48]} />
          <meshStandardMaterial color="#101011" roughness={0.92} metalness={0.04} />
        </mesh>
        <ContactShadows position={[0, 0.01, 0]} opacity={0.5} scale={6} blur={2.2} far={3} />
        <OrbitControls
          makeDefault
          enableDamping
          dampingFactor={0.08}
          autoRotate={autoRotate && !reduceRef.current}
          autoRotateSpeed={0.4}
          enablePan={false}
          minDistance={2.2}
          maxDistance={8}
          minPolarAngle={0.35}
          maxPolarAngle={1.45}
          target={[0, 0.45, 0]}
        />
      </Suspense>
    </Canvas>
  );
}
