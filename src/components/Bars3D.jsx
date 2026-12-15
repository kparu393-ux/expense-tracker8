import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Text, Html } from "@react-three/drei";

function Bar({ x, value, max, color, label, amount }) {
  const ref = useRef();
  const [hover, setHover] = useState(false);
  const target = Math.max((value / (max || 1)) * 4, 0.05);

  useFrame(() => {
    const cur = ref.current.scale.y;
    const next = cur + (target - cur) * 0.08;
    ref.current.scale.y = next;
    ref.current.position.y = next / 2;
  });

  return (
    <group position={[x, 0, 0]}>
      <mesh
        ref={ref}
        onPointerOver={() => setHover(true)}
        onPointerOut={() => setHover(false)}
      >
        <boxGeometry args={[0.9, 1, 0.9]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={hover ? 0.7 : 0.2}
          metalness={0.5}
          roughness={0.25}
        />
      </mesh>
      <Text position={[0, -0.35, 0.6]} fontSize={0.3} color="#e2e8f0" anchorX="center">
        {label}
      </Text>
      {hover && (
        <Html position={[0, target + 0.5, 0]} center>
          <div className="tip3d">{amount}</div>
        </Html>
      )}
    </group>
  );
}

export default function Bars3D({ data }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  const gap = 1.5;
  const offset = ((data.length - 1) * gap) / 2;
  return (
    <Canvas camera={{ position: [0, 3.5, 9], fov: 45 }} dpr={[1, 2]}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 8, 5]} intensity={1.6} />
      <pointLight position={[-6, 3, 4]} intensity={40} color="#a78bfa" />
      {data.map((d, i) => (
        <Bar key={d.label} x={i * gap - offset} max={max} {...d} />
      ))}
      <gridHelper args={[20, 20, "#4c1d95", "#1e1b4b"]} position={[0, -0.01, 0]} />
      <OrbitControls enablePan={false} maxPolarAngle={Math.PI / 2.1} minDistance={5} maxDistance={14} />
    </Canvas>
  );
}
