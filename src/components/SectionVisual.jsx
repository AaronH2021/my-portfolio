import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";

function Laptop() {
  return (
    <Float speed={2} rotationIntensity={0.6} floatIntensity={1.2}>
      <group rotation={[0.15, -0.45, 0]}>
        {/* screen frame */}
        <mesh position={[0, 0.45, 0]}>
          <boxGeometry args={[2.2, 1.35, 0.12]} />
          <meshStandardMaterial color="#475569" />
        </mesh>

        {/* glowing screen */}
        <mesh position={[0, 0.45, 0.08]}>
          <boxGeometry args={[1.9, 1.05, 0.04]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={0.65}
          />
        </mesh>

        {/* code lines */}
        {[-0.15, 0.1, 0.35].map((y, i) => (
          <mesh key={i} position={[-0.25, y + 0.45, 0.12]}>
            <boxGeometry args={[1.1 - i * 0.2, 0.045, 0.03]} />
            <meshStandardMaterial
              color="#ffffff"
              emissive="#ffffff"
              emissiveIntensity={0.6}
            />
          </mesh>
        ))}

        {/* keyboard base */}
        <mesh position={[0, -0.55, 0.45]} rotation={[-0.65, 0, 0]}>
          <boxGeometry args={[2.4, 1.25, 0.12]} />
          <meshStandardMaterial color="#64748b" />
        </mesh>

        {/* trackpad */}
        <mesh position={[0, -0.47, 0.75]} rotation={[-0.65, 0, 0]}>
          <boxGeometry args={[0.55, 0.32, 0.03]} />
          <meshStandardMaterial color="#94a3b8" />
        </mesh>
      </group>
    </Float>
  );
}

function Phone() {
  return (
    <Float speed={2} rotationIntensity={0.8} floatIntensity={1.4}>
      <group rotation={[0.3, -0.6, 0]}>
        {/* phone body */}
        <mesh>
          <boxGeometry args={[1.2, 2.3, 0.12]} />
          <meshStandardMaterial color="#475569" />
        </mesh>

        {/* screen */}
        <mesh position={[0, 0, 0.08]}>
          <boxGeometry args={[1, 2, 0.04]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={0.7}
          />
        </mesh>

        {/* message lines */}
        {[0.45, 0.15, -0.15].map((y, i) => (
          <mesh key={i} position={[0, y, 0.13]}>
            <boxGeometry args={[0.65 - i * 0.08, 0.06, 0.03]} />
            <meshStandardMaterial
              color="#ffffff"
              emissive="#ffffff"
              emissiveIntensity={0.7}
            />
          </mesh>
        ))}

        {/* camera dot */}
        <mesh position={[0, 0.95, 0.13]}>
          <sphereGeometry args={[0.035, 16, 16]} />
          <meshStandardMaterial color="white" />
        </mesh>
      </group>
    </Float>
  );
}

function Lightbulb() {
  return (
    <Float speed={2} rotationIntensity={0.6} floatIntensity={1.5}>
      <group>
        {/* bulb */}
        <mesh position={[0, 0.4, 0]}>
          <sphereGeometry args={[0.65, 32, 32]} />
          <meshStandardMaterial
            color="#fde047"
            emissive="#facc15"
            emissiveIntensity={0.9}
          />
        </mesh>

        {/* bulb base */}
        <mesh position={[0, -0.45, 0]}>
          <cylinderGeometry args={[0.3, 0.38, 0.45, 32]} />
          <meshStandardMaterial color="#94a3b8" />
        </mesh>

        {/* bottom cap */}
        <mesh position={[0, -0.78, 0]}>
          <cylinderGeometry args={[0.24, 0.28, 0.18, 32]} />
          <meshStandardMaterial color="#64748b" />
        </mesh>

        {/* glow ring */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.1, 0.045, 16, 100]} />
          <meshStandardMaterial
            color="#facc15"
            emissive="#facc15"
            emissiveIntensity={1}
          />
        </mesh>
      </group>
    </Float>
  );
}

export default function SectionVisual({ type = "lightbulb" }) {
  const Model =
    type === "laptop" ? Laptop : type === "phone" ? Phone : Lightbulb;

  return (
    <div className="w-full h-56 bg-gray-900/70 border border-white/10 rounded-3xl shadow-xl">
      <Canvas camera={{ position: [0, 0, 4] }}>
        <ambientLight intensity={0.9} />
        <directionalLight position={[3, 3, 3]} intensity={1.4} />
        <pointLight position={[-2, 2, 2]} intensity={1.2} color="#22d3ee" />
        <Model />
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
    </div>
  );
}
