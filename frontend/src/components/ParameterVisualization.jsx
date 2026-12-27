import { Canvas } from "@react-three/fiber";
import { OrbitControls, Html } from "@react-three/drei";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { gsap } from "gsap";

const Cylinder = ({ parameters }) => {
  const cylinderRef = useRef();
  // Scale up dimensions for better visibility
  const diameter = ((parameters?.pile_spacing || 1000) / 1000) * 25;
  const height = (parameters?.pile_diameter || 1) * 5;
  
  // Original input values for labels
  const originalDiameter = parameters?.pile_spacing || 1000;
  const originalHeight = parameters?.pile_diameter || 1;
  const angle1 = parameters?.pile_angle1 || 0;
  const angle2 = parameters?.pile_angle2 || 0;

  // Convert angles to radians
  const rad1 = (angle1 * Math.PI) / 180;
  const rad2 = (angle2 * Math.PI) / 180;

  useEffect(() => {
    gsap.from(cylinderRef.current.position, {
      y: -10,
      duration: 2,
      ease: "power2.out",
    });
  }, []);

  return (
    <group rotation={[rad2, 0, rad1]}>
      <mesh ref={cylinderRef}>
        <cylinderGeometry args={[diameter / 2, diameter / 2, height, 32]} />
        <meshPhysicalMaterial
          color="#d69696"
          metalness={0.8}
          roughness={0.3}
          clearcoat={0.5}
          clearcoatRoughness={0.2}
          envMapIntensity={0.5}
        />

        {/* Labels with reduced size and repositioned */}
        <Html position={[diameter / 2 + 0.5, -2, 0]}>
          <div className="bg-gray-800 bg-opacity-90 text-white px-3 py-1 rounded-md shadow-lg border border-green-400 backdrop-blur-sm scale-75">
            <div className="font-semibold text-green-400 text-sm">Length</div>
            <div className="text-base">{originalHeight}m</div>
          </div>
        </Html>

        <Html position={[diameter + 2, -2, diameter / 2]}>
          <div className="bg-gray-800 bg-opacity-90 text-white px-3 py-1 rounded-md shadow-lg border border-green-400 backdrop-blur-sm scale-75">
            <div className="font-semibold text-green-400 text-sm">Diameter</div>
            <div className="text-base">{originalDiameter}mm</div>
          </div>
        </Html>

        {/* Angle Labels with reduced size */}
        <Html position={[diameter + 2, -2, -diameter / 2]}>
          <div className="bg-gray-800 bg-opacity-90 text-white px-3 py-1 rounded-md shadow-lg border border-green-400 backdrop-blur-sm scale-75">
            <div className="font-semibold text-green-400 text-sm">Angle 1</div>
            <div className="text-base">{angle1}° <span className="text-xs text-gray-400">XZ</span></div>
          </div>
        </Html>

        <Html position={[-diameter / 2, -2, -diameter - 1]}>
          <div className="bg-gray-800 bg-opacity-90 text-white px-3 py-1 rounded-md shadow-lg border border-green-400 backdrop-blur-sm scale-75">
            <div className="font-semibold text-green-400 text-sm">Angle 2</div>
            <div className="text-base">{angle2}° <span className="text-xs text-gray-400">YZ</span></div>
          </div>
        </Html>
      </mesh>
    </group>
  );
};

const ParameterVisualization = ({ parameters }) => {
  return (
    <div className="w-full h-[400px] rounded-lg overflow-hidden">
      <Canvas camera={{ position: [20, 20, 20] }}>
        {" "}
        {/* Adjusted camera position */}
        <ambientLight intensity={0.7} />
        <pointLight position={[20, 20, 20]} intensity={1} />
        <Cylinder parameters={parameters} />
        <gridHelper args={[40, 40, "#4ade80", "#1f2937"]} />{" "}
        {/* Increased grid size */}
        <OrbitControls />
      </Canvas>
    </div>
  );
};

export default ParameterVisualization;
