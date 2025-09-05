// src/components/AgentTheater3D.tsx
import React, { useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { usePerformance } from '../context/PerformanceContext';

class ReplitAgent3D {
  mesh: THREE.Mesh;
  group: THREE.Group;
  type: string;
  lowPolyMode: boolean;

  constructor(type: string, lowPolyMode: boolean = false) {
    this.type = type;
    this.lowPolyMode = lowPolyMode;
    this.group = new THREE.Group();
    this.createOptimizedAgent();
  }

  createOptimizedAgent() {
    let geometry;
    const { isHighPerformance } = usePerformance();
    const detailLevel = isHighPerformance ? 2 : 0;

    switch (this.type) {
      case 'manager': geometry = new THREE.DodecahedronGeometry(1, detailLevel); break;
      case 'project': geometry = new THREE.BoxGeometry(1, 1, 1); break;
      case 'code_enhancement': geometry = new THREE.TorusGeometry(1, 0.4, 16, detailLevel); break;
      case 'validation': geometry = new THREE.SphereGeometry(1, 32, 32); break;
      case 'communication': geometry = new THREE.CylinderGeometry(0.5, 0.5, 2, 32); break;
      case 'monitoring': geometry = new THREE.ConeGeometry(1, 2, 32); break;
      case 'editing': geometry = new THREE.TetrahedronGeometry(1); break;
      case 'examination': geometry = new THREE.IcosahedronGeometry(1, 1); break;
      case 'orchestration': geometry = new THREE.OctahedronGeometry(1); break;
      case 'pattern_recognition': geometry = new THREE.TorusKnotGeometry(1, 0.4, 100, 16); break;
      case 'learning_engine': geometry = new THREE.IcosahedronGeometry(1, 2); break;
      case 'security': geometry = new THREE.DodecahedronGeometry(1, 1); break;
      default: geometry = new THREE.ConeGeometry(1 * 0.6, 1 * 2, 6, detailLevel);
    }

    if (!isHighPerformance || this.lowPolyMode) {
      geometry = new THREE.BufferGeometry().fromGeometry(geometry);
    }

    const material = new THREE.MeshPhongMaterial({
      color: 0x4ecdc4,
      shininess: isHighPerformance ? 100 : 50,
      emissive: 0x2a2a2a,
      emissiveIntensity: isHighPerformance ? 0.3 : 0.1,
      transparent: true,
      opacity: 0.95,
    });

    this.mesh = new THREE.Mesh(geometry, material);
    this.group.add(this.mesh);
  }
}

const AgentTheater3D: React.FC = () => {
  const groupRef = useRef<THREE.Group>(new THREE.Group());

  useFrame(() => {
    if (groupRef.current) groupRef.current.rotation.y += 0.01;
  });

  const agents = ['manager', 'project', 'code_enhancement', 'validation', 'communication', 'monitoring', 'editing', 'examination', 'orchestration', 'pattern_recognition', 'learning_engine', 'security'].map(type => new ReplitAgent3D(type));

  return (
    <Canvas>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} />
      <group ref={groupRef}>
        {agents.map((agent, index) => (
          <primitive key={index} object={agent.group} position={[index * 2 - 12, 0, 0]} />
        ))}
      </group>
    </Canvas>
  );
};

export default AgentTheater3D;