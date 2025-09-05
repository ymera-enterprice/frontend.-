```typescript
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { apiAdapter } from '../services/adapters/enhanced_api_adapter';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sphere } from '@react-three/drei';

interface ProjectNode {
  id: string;
  name: string;
  health: number;
  dependencies: string[];
}

const ProjectHealthEcosystem: React.FC = () => {
  const { data: projects, isLoading, error } = useQuery<ProjectNode[]>({
    queryKey: ['projectEcosystem'],
    queryFn: async () => {
      const response = await apiAdapter.apiCallWithCache('/projects/ecosystem');
      return response.data;
    },
  });

  if (isLoading) return <div className="text-center text-cyan-400">Loading project ecosystem...</div>;
  if (error) return <div className="text-center text-red-400">Failed to load project ecosystem</div>;

  return (
    <div className="bg-surface p-6 rounded-xl h-[80vh]">
      <h1 className="text-2xl font-bold text-text-primary mb-4">Project Ecosystem Visualization</h1>
      <Canvas camera={{ position: [0, 0, 15], fov: 60 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />
        <OrbitControls />
        {projects?.map((project, index) => (
          <Sphere
            key={project.id}
            position={[index * 3 - (projects.length - 1) * 1.5, project.health / 10, 0]}
            args={[0.5, 32, 32]}
          >
            <meshStandardMaterial color={`hsl(${project.health * 3.6}, 70%, 50%)`} />
          </Sphere>
        ))}
      </Canvas>
    </div>
  );
};

export default ProjectHealthEcosystem;
```