```typescript
import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { apiAdapter } from '../services/adapters/enhanced_api_adapter';

interface Agent {
  id: string;
  name: string;
  status: 'active' | 'idle' | 'error';
  tasks: number;
}

const MultiAgentSystem: React.FC = () => {
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);

  const { data: agents, isLoading, error } = useQuery<Agent[]>({
    queryKey: ['agents'],
    queryFn: async () => {
      const response = await apiAdapter.apiCallWithCache('/agents');
      return response.data;
    },
  });

  if (isLoading) return <div className="text-center text-cyan-400">Loading agents...</div>;
  if (error) return <div className="text-center text-red-400">Failed to load agents</div>;

  return (
    <div className="bg-surface p-6 rounded-xl">
      <h1 className="text-2xl font-bold text-text-primary mb-6">Multi-Agent System</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {agents?.map((agent) => (
          <div 
            key={agent.id} 
            className={`p-4 rounded cursor-pointer ${selectedAgent?.id === agent.id ? 'bg-accent/20' : 'bg-gray-800'}`}
            onClick={() => setSelectedAgent(agent)}
          >
            <h2 className="font-medium text-text-primary">{agent.name}</h2>
            <p className="text-sm text-text-secondary">Status: {agent.status}</p>
            <p className="text-sm text-gray-400">Tasks: {agent.tasks}</p>
          </div>
        ))}
      </div>
      {selectedAgent && (
        <div className="mt-6">
          <h2 className="text-xl font-semibold text-text-primary">Agent Details: {selectedAgent.name}</h2>
          {/* Add more agent details, controls, etc. */}
        </div>
      )}
    </div>
  );
};

export default MultiAgentSystem;
```