import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Stars, MeshDistortMaterial, Torus } from "@react-three/drei";

function Coin({ position, color, speed = 1 }) {
  const ref = useRef();
  useFrame((_, dt) => {
    ref.current.rotation.y += dt * speed;
  });
  return (
    <Float speed={2} rotationIntensity={0.6} floatIntensity={1.5}>
      <mesh ref={ref} position={position} rotation={[Math.PI / 2.4, 0, 0]}>
        <cylinderGeometry args={[0.6, 0.6, 0.12, 48]} />
        <meshStandardMaterial color={color} metalness={0.9} roughness={0.2} />
      </mesh>
    </Float>
  );
}

function Core() {
  const ref = useRef();
  useFrame((_, dt) => {
    ref.current.rotation.x += dt * 0.2;
    ref.current.rotation.y += dt * 0.3;
  });
  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[1.5, 4]} />
      <MeshDistortMaterial
        color="#7c3aed"
        emissive="#3b0a8c"
        distort={0.45}
        speed={2.2}
        roughness={0.15}
        metalness={0.6}
      />
    </mesh>
  );
}

function Rig({ children }) {
  const ref = useRef();
  useFrame((state) => {
    const { x, y } = state.pointer;
    ref.current.rotation.y += (x * 0.5 - ref.current.rotation.y) * 0.05;
    ref.current.rotation.x += (-y * 0.3 - ref.current.rotation.x) * 0.05;
  });
  return <group ref={ref}>{children}</group>;
}

export default function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 50 }} dpr={[1, 2]}>
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 5, 5]} intensity={60} color="#22d3ee" />
      <pointLight position={[-5, -3, 3]} intensity={50} color="#f472b6" />
      <Stars radius={60} depth={40} count={1800} factor={3} fade speed={1} />
      <Rig>
        <Core />
        <Torus args={[2.4, 0.025, 16, 120]} rotation={[Math.PI / 2.5, 0, 0]}>
          <meshBasicMaterial color="#22d3ee" />
        </Torus>
        <Torus args={[3, 0.02, 16, 120]} rotation={[Math.PI / 3, 0.6, 0]}>
          <meshBasicMaterial color="#f472b6" />
        </Torus>
        <Coin position={[2.6, 1.2, 0]} color="#ffd166" speed={1.4} />
        <Coin position={[-2.8, -0.8, 0.5]} color="#4ecdc4" speed={1} />
        <Coin position={[1.2, -2, 1]} color="#f472b6" speed={1.8} />
        <Coin position={[-1.6, 2, -0.5]} color="#a78bfa" speed={1.2} />
      </Rig>
    </Canvas>
  );
}
