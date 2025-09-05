```typescript
import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiAdapter } from '../services/adapters/enhanced_api_adapter';

const AgentControlPanel: React.FC = () => {
  const [agentId, setAgentId] = useState('');
  const queryClient = useQueryClient();

  const startMutation = useMutation({
    mutationFn: (id: string) => apiAdapter.apiCallWithCache(`/agents/${id}/start`, { method: 'POST' }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['agents'] }),
  });

  const stopMutation = useMutation({
    mutationFn: (id: string) => apiAdapter.apiCallWithCache(`/agents/${id}/stop`, { method: 'POST' }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['agents'] }),
  });

  const handleStart = () => {
    if (agentId) startMutation.mutate(agentId);
  };

  const handleStop = () => {
    if (agentId) stopMutation.mutate(agentId);
  };

  return (
    <div className="bg-surface p-6 rounded-xl">
      <h1 className="text-2xl font-bold text-text-primary mb-4">Agent Control Panel</h1>
      <input
        type="text"
        value={agentId}
        onChange={(e) => setAgentId(e.target.value)}
        placeholder="Enter Agent ID"
        className="w-full bg-gray-700 text-white p-2 rounded border border-gray-600 mb-4"
      />
      <div className="flex space-x-4">
        <button 
          onClick={handleStart} 
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          disabled={startMutation.isPending}
        >
          Start Agent
        </button>
        <button 
          onClick={handleStop} 
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          disabled={stopMutation.isPending}
        >
          Stop Agent
        </button>
      </div>
      {startMutation.error && <p className="text-red-400 mt-2">Error starting agent</p>}
      {stopMutation.error && <p className="text-red-400 mt-2">Error stopping agent</p>}
    </div>
  );
};

export default AgentControlPanel;
```