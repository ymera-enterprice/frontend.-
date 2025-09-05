```typescript
import React, { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import YmeraLogo from './YmeraLogo';
import { apiAdapter } from '../services/adapters/enhanced_api_adapter';

interface Project {
  id: string;
  name: string;
  description: string;
  status: string;
  createdAt: Date;
}

const SmartProjectWorkspace: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const { data: projects, isLoading, error } = useQuery<Project[]>({
    queryKey: ['projects'],
    queryFn: async () => {
      const response = await apiAdapter.apiCallWithCache('/projects');
      return response.data.map((p: any) => ({
        ...p,
        createdAt: new Date(p.createdAt),
      }));
    },
  });

  if (isLoading) return <div className="text-center text-cyan-400">Loading projects...</div>;
  if (error) return <div className="text-center text-red-400">Failed to load projects</div>;

  return (
    <div className="bg-surface p-6 rounded-xl">
      <div className="flex items-center mb-6">
        <YmeraLogo variant="color" size="medium" className="mr-4" />
        <h1 className="text-2xl font-bold text-text-primary">Smart Project Workspace</h1>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="col-span-1">
          <h2 className="text-xl font-semibold mb-4 text-text-primary">Projects</h2>
          <ul className="space-y-2">
            {projects?.map((project) => (
              <li 
                key={project.id} 
                className={`p-3 rounded cursor-pointer ${selectedProject?.id === project.id ? 'bg-accent/20' : 'bg-gray-800'}`}
                onClick={() => setSelectedProject(project)}
              >
                <h3 className="font-medium text-text-primary">{project.name}</h3>
                <p className="text-sm text-text-secondary">{project.status}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="col-span-2">
          {selectedProject ? (
            <div>
              <h2 className="text-xl font-semibold mb-4 text-text-primary">{selectedProject.name}</h2>
              <p className="text-text-secondary mb-4">{selectedProject.description}</p>
              <p className="text-sm text-gray-400">Created: {selectedProject.createdAt.toLocaleDateString()}</p>
              {/* Add more project details, tasks, etc. */}
            </div>
          ) : (
            <div className="text-center text-gray-400">Select a project to view details</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SmartProjectWorkspace;
```