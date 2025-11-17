import React, { Suspense, useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Environment, useGLTF, Html, useProgress, useTexture } from "@react-three/drei";
import { motion as motion3d } from "framer-motion-3d";

function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div style={{
        padding: 12,
        borderRadius: 10,
        background: "rgba(10,14,24,0.8)",
        color: "#fff",
        fontSize: 13,
        minWidth: 120,
        textAlign: "center"
      }}>
        Loading {Math.round(progress)}%
      </div>
    </Html>
  );
}

function ModelContent({ hovered }) {
  const ref = useRef();
  try {
    const gltf = useGLTF("/js_icon.glb");
    useFrame((_, dt) => {
      if (!ref.current) return;
      ref.current.rotation.y += dt * (hovered ? 0.9 : 0.25);
    });
    return <primitive ref={ref} object={gltf.scene} position={[0, -0.6, 0]} scale={1.1} />;
  } catch {
    const texture = useTexture("/js_icon.png");
    useFrame((_, dt) => {
      if (ref.current) ref.current.rotation.y += dt * (hovered ? 0.9 : 0.15);
    });
    return (
      <mesh ref={ref} position={[0, 0, 0]} rotation={[0, 0, 0]}>
        <planeGeometry args={[1.4, 1.4]} />
        <meshStandardMaterial map={texture} transparent />
      </mesh>
    );
  }
}

export default function ModelViewer() {
  const [hovered, setHovered] = useState(false);

  useEffect(() => console.log("ModelViewer mounted — attempting /js_icon.glb or fallback"), []);

  return (
    <div
      className="canvas-frame"
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      style={{ height: 420 }}
    >
      <Canvas camera={{ position: [2.2, 1.2, 3], fov: 45 }} dpr={[1, 2]}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[4, 6, 3]} intensity={1.2} />
        <Environment preset="studio" />

        <Suspense fallback={<Loader />}>
          <motion3d.group initial={{ scale: 0.7, y: -0.5 }} animate={{ scale: 1, y: 0 }} transition={{ type: "spring", stiffness: 50, damping: 14 }}>
            <ModelContent hovered={hovered} />
          </motion3d.group>
        </Suspense>

        <mesh rotation-x={-Math.PI / 2} position={[0, -1.2, 0]} receiveShadow>
          <circleGeometry args={[20, 64]} />
          <shadowMaterial opacity={0.18} />
        </mesh>

        <OrbitControls enablePan={false} enableZoom />
      </Canvas>
    </div>
  );
}