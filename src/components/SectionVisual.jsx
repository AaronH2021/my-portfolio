// src/components/SectionVisual.jsx
import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";

function Robot() {
  return (
    <Float speed={2} rotationIntensity={0.7} floatIntensity={1.2}>
      <group>
        <mesh position={[0, 0.6, 0]}>
          <boxGeometry args={[1.3, 0.9, 0.5]} />
          <meshStandardMaterial color="#14b8a6" />
        </mesh>

        <mesh position={[-0.35, 0.7, 0.28]}>
          <sphereGeometry args={[0.09, 32, 32]} />
          <meshStandardMaterial color="white" />
        </mesh>

        <mesh position={[0.35, 0.7, 0.28]}>
          <sphereGeometry args={[0.09, 32, 32]} />
          <meshStandardMaterial color="white" />
        </mesh>

        <mesh position={[0, -0.15, 0]}>
          <boxGeometry args={[1.6, 1.1, 0.45]} />
          <meshStandardMaterial color="#1e293b" />
        </mesh>

        <mesh position={[0, 1.2, 0]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial color="#22d3ee" />
        </mesh>
      </group>
    </Float>
  );
}

function Phone() {
  return (
    <Float speed={2} rotationIntensity={0.8} floatIntensity={1.4}>
      <mesh rotation={[0.2, -0.5, 0.1]}>
        <boxGeometry args={[1.1, 2, 0.12]} />
        <meshStandardMaterial color="#0f172a" />
      </mesh>

      <mesh position={[0, 0, 0.08]} rotation={[0.2, -0.5, 0.1]}>
        <boxGeometry args={[0.9, 1.65, 0.04]} />
        <meshStandardMaterial color="#14b8a6" />
      </mesh>
    </Float>
  );
}

function Brain() {
  return (
    <Float speed={2} rotationIntensity={0.9} floatIntensity={1.2}>
      <group>
        {[[-0.4, 0.2], [0, 0.4], [0.4, 0.2], [-0.2, -0.2], [0.3, -0.25]].map(
          ([x, y], i) => (
            <mesh key={i} position={[x, y, 0]}>
              <sphereGeometry args={[0.32, 32, 32]} />
              <meshStandardMaterial color="#14b8a6" wireframe />
            </mesh>
          )
        )}
      </group>
    </Float>
  );
}

export default function SectionVisual({ type = "brain" }) {
  const Model = type === "robot" ? Robot : type === "phone" ? Phone : Brain;

  return (
    <div className="w-full h-56 bg-gray-900/70 border border-white/10 rounded-3xl shadow-xl">
      <Canvas camera={{ position: [0, 0, 4] }}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[3, 3, 3]} intensity={1.2} />
        <Model />
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
    </div>
  );
}
