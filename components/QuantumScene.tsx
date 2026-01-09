
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, Icosahedron, Line, Stars, Environment, Box } from '@react-three/drei';
import * as THREE from 'three';

const CodeNode = ({ position, color, scale = 1 }: { position: [number, number, number]; color: string; scale?: number }) => {
  const ref = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (ref.current) {
      const t = state.clock.getElapsedTime();
      // Gentle floating
      ref.current.position.y = position[1] + Math.sin(t + position[0]) * 0.1;
      ref.current.rotation.x = t * 0.2;
      ref.current.rotation.y = t * 0.2;
    }
  });

  return (
    <group position={position} scale={scale}>
        <Icosahedron ref={ref} args={[1, 0]}>
        <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.2}
            metalness={0.8}
            roughness={0.2}
            wireframe
        />
        </Icosahedron>
        <Sphere args={[0.5, 16, 16]}>
            <meshStandardMaterial color={color} opacity={0.8} transparent />
        </Sphere>
    </group>
  );
};

const ConnectionLine = ({ start, end }: { start: [number, number, number], end: [number, number, number] }) => {
    return (
        <Line points={[start, end]} color="#C5A059" lineWidth={1} transparent opacity={0.2} />
    )
}

export const HeroScene: React.FC = () => {
  return (
    <div className="absolute inset-0 z-0 opacity-60 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        
        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
            {/* Central Cluster */}
            <CodeNode position={[0, 0, 0]} color="#C5A059" scale={1.5} />
            <CodeNode position={[-2, 1, -1]} color="#4F46E5" scale={0.8} />
            <CodeNode position={[2, -1, -2]} color="#4F46E5" scale={0.8} />
            <CodeNode position={[0, 2.5, -1]} color="#333" scale={0.6} />
            <CodeNode position={[0, -2.5, 1]} color="#333" scale={0.6} />

            {/* Connections */}
            <ConnectionLine start={[0,0,0]} end={[-2,1,-1]} />
            <ConnectionLine start={[0,0,0]} end={[2,-1,-2]} />
            <ConnectionLine start={[0,0,0]} end={[0,2.5,-1]} />
            <ConnectionLine start={[0,0,0]} end={[0,-2.5,1]} />
        </Float>

        <Environment preset="city" />
        <Stars radius={100} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />
      </Canvas>
    </div>
  );
};

export const CodeServerScene: React.FC = () => {
  return (
    <div className="w-full h-full absolute inset-0">
      <Canvas camera={{ position: [4, 4, 4], fov: 45 }}>
        <ambientLight intensity={1} />
        <pointLight position={[5, 5, 5]} intensity={1} color="#C5A059" />
        <Environment preset="studio" />
        
        <Float rotationIntensity={0.2} floatIntensity={0.1} speed={1}>
          <group rotation={[0, -Math.PI/4, 0]}>
            {/* Abstract Server Racks / Data Blocks */}
            {[0, 1, 2].map((i) => (
                <group key={i} position={[0, (i-1)*1.2, 0]}>
                     <Box args={[2, 0.8, 2]}>
                        <meshStandardMaterial color="#E5E5E5" metalness={0.5} roughness={0.2} />
                    </Box>
                    {/* Lights */}
                    <Box args={[1.8, 0.1, 0.1]} position={[0, 0, 1.01]}>
                         <meshStandardMaterial color="#C5A059" emissive="#C5A059" emissiveIntensity={2} />
                    </Box>
                </group>
            ))}
            
            {/* Floating Particles around */}
            <CodeNode position={[1.5, 0, 1.5]} color="#C5A059" scale={0.2} />
            <CodeNode position={[-1.5, 1, 1.5]} color="#333" scale={0.2} />
          </group>
        </Float>
      </Canvas>
    </div>
  );
}
