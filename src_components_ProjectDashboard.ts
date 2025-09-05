```typescript
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { apiAdapter } from '../services/adapters/enhanced_api_adapter';

interface ProjectDashboardProps {
  projectId: string;
}

const ProjectDashboard: React.FC<ProjectDashboardProps> = ({ projectId }) => {
  const { data: projectData, isLoading, error } = useQuery({
    queryKey: ['project', projectId],
    queryFn: async () => {
      const response = await apiAdapter.apiCallWithCache(`/projects/${projectId}`);
      return response.data;
    },
  });

  if (isLoading) return <div>Loading project dashboard...</div>;
  if (error) return <div>Failed to load project dashboard</div>;

  return (
    <div className="bg-surface p-6 rounded-xl">
      <h1 className="text-2xl font-bold text-text-primary mb-4">Project Dashboard: {projectData.name}</h1>
      <p className="text-text-secondary mb-4">{projectData.description}</p>
      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 bg-gray-800 rounded">
          <h2 className="font-semibold">Status</h2>
          <p>{projectData.status}</p>
        </div>
        <div className="p-4 bg-gray-800 rounded">
          <h2 className="font-semibold">Tasks Completed</h2>
          <p>{projectData.tasksCompleted}</p>
        </div>
        <div className="p-4 bg-gray-800 rounded">
          <h2 className="font-semibold">Analysis Results</h2>
          <p>Quality Score: {projectData.qualityScore}%</p>
        </div>
      </div>
    </div>
  );
};

export default ProjectDashboard;
```