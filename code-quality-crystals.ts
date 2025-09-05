import React, { useEffect, useState, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Html, Sparkles } from '@react-three/drei';

// Crystal geometry generator
function createCrystalGeometry(quality: number, size = 1) {
  const geometry = new THREE.ConeGeometry(size * 0.6, size * 2, 6, 1);
  const positions = geometry.attributes.position.array;
  const refinement = quality;
  for (let i = 0; i < positions.length; i += 3) {
    const noise = (1 - refinement) * 0.3;
    positions[i] += (Math.random() - 0.5) * noise;
    positions[i + 1] += (Math.random() - 0.5) * noise * 0.5;
    positions[i + 2] += (Math.random() - 0.5) * noise;
  }
  geometry.computeVertexNormals();
  return geometry;
}

// Main quality crystal component
function QualityCrystal({ score, size = 2, position = [0, 0, 0], label = "Overall Quality" }) {
  const meshRef = useRef<THREE.Mesh>();
  const glowRef = useRef<THREE.Group>();
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
      if (glowRef.current) {
        glowRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime) * 0.1);
      }
    }
  });

  const material = new THREE.MeshStandardMaterial({
    color: score > 0.9 ? '#4ecdc4' : score > 0.7 ? '#45b7d1' : '#ff6b6b',
    metalness: 0.5,
    roughness: 0.2,
    transparent: true,
    opacity: 0.9,
  });

  return (
    <group position={position}>
      <mesh ref={meshRef} geometry={createCrystalGeometry(score, size)} material={material}>
        <Sparkles count={20} scale={size * 2} size={score * 10} speed={0.4} />
      </mesh>
      <Text position={[0, size + 0.5, 0]} fontSize={0.3} color="white" anchorX="center" anchorY="middle">
        {label}: {(score * 100).toFixed(1)}%
      </Text>
      {hovered && (
        <Html>
          <div className="bg-gray-900 bg-opacity-70 text-white p-2 rounded">
            {label}: {(score * 100).toFixed(1)}%
          </div>
        </Html>
      )}
    </group>
  );
}

// Main component with real data fetching
function CodeQualityCrystalVisualization() {
  const [metrics, setMetrics] = useState(null);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/quality-metrics`)
      .then((res) => res.json())
      .then((data) => setMetrics(data))
      .catch((err) => console.error('Error fetching metrics:', err));
  }, []);

  if (!metrics) return <div className="flex items-center justify-center h-screen text-white">Loading...</div>;

  return (
    <div className="relative w-full h-screen bg-ymera-dark">
      <div className="absolute top-4 left-4 z-10 text-white">
        <h1 className="text-2xl font-bold mb-2">YMERA Code Quality Analysis</h1>
        <div className="space-y-1 text-sm">
          <div className="flex items-center">
            <span className="inline-block w-5 h-3 bg-ymera-accent mr-2"></span>
            <span>High Quality (&gt;90%)</span>
          </div>
          <div className="flex items-center">
            <span className="inline-block w-5 h-3 bg-ymera-medium mr-2"></span>
            <span>Medium Quality (70-90%)</span>
          </div>
          <div className="flex items-center">
            <span className="inline-block w-5 h-3 bg-ymera-low mr-2"></span>
            <span>Low Quality (&lt;70%)</span>
          </div>
        </div>
      </div>

      <Canvas
        camera={{ position: [8, 6, 8], fov: 75 }}
        className="bg-gradient-to-br from-ymera-dark via-ymera-dark to-ymera-bg"
      >
        <ambientLight intensity={0.3} />
        <directionalLight position={[10, 20, 5]} intensity={0.8} castShadow />
        <pointLight position={[0, 10, 0]} intensity={0.5} color="#4ecdc4" />
        <pointLight position={[-5, 5, -5]} intensity={0.3} color="#ff6b6b" />
        <pointLight position={[5, 5, 5]} intensity={0.3} color="#45b7d1" />

        <group>
          <QualityCrystal score={metrics.overallScore} size={2} position={[0, 0, 0]} label="Overall Quality" />
          <QualityCrystal score={metrics.maintainability} size={1.5} position={[-3, 0, -2]} label="Maintainability" />
          <QualityCrystal score={metrics.testCoverage} size={1.5} position={[3, 0, -2]} label="Test Coverage" />
          <QualityCrystal score={metrics.performance} size={1.5} position={[-3, 0, 2]} label="Performance" />
          <QualityCrystal score={metrics.security} size={1.5} position={[3, 0, 2]} label="Security" />
        </group>

        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={3}
          maxDistance={20}
          autoRotate={false}
          autoRotateSpeed={0.5}
        />

        <fog attach="fog" args={['#0a0a0a', 15, 30]} />
      </Canvas>

      <div className="absolute bottom-4 left-4 right-4 z-10 bg-ymera-dark bg-opacity-80 p-4 rounded-lg text-white">
        <p className="text-sm">
          <strong>Crystal Formation Analysis:</strong> Each crystal represents a code quality metric. Larger, brighter
          crystals indicate better quality scores.
        </p>
        <p className="text-xs text-gray-400">Navigate to explore different angles. Click crystals for details.</p>
      </div>
    </div>
  );
}

export default CodeQualityCrystalVisualization;