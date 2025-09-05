```typescript
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { apiAdapter } from '../services/adapters/enhanced_api_adapter';

interface LearningMetrics {
  accuracy: number;
  precision: number;
  recall: number;
  f1: number;
  timestamp: Date;
}

const LearningInsights: React.FC = () => {
  const { data: metrics, isLoading, error } = useQuery<LearningMetrics[]>({
    queryKey: ['learningMetrics'],
    queryFn: async () => {
      const response = await apiAdapter.apiCallWithCache('/learning/metrics');
      return response.data.map((m: any) => ({
        ...m,
        timestamp: new Date(m.timestamp),
      }));
    },
  });

  if (isLoading) return <div>Loading learning insights...</div>;
  if (error) return <div>Failed to load learning insights</div>;

  return (
    <div className="bg-surface p-6 rounded-xl">
      <h1 className="text-2xl font-bold text-text-primary mb-4">Learning Insights</h1>
      <div className="grid grid-cols-2 gap-4">
        {metrics?.map((metric, index) => (
          <div key={index} className="p-4 bg-gray-800 rounded">
            <p className="text-sm text-gray-400">{metric.timestamp.toLocaleString()}</p>
            <p>Accuracy: {metric.accuracy}%</p>
            <p>Precision: {metric.precision}%</p>
            <p>Recall: {metric.recall}%</p>
            <p>F1 Score: {metric.f1}%</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LearningInsights;
```