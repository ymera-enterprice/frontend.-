```typescript
import React from 'react';
import YmeraLogo from './YmeraLogo';

const FuturisticUIDemo: React.FC = () => {
  return (
    <div className="bg-surface p-6 rounded-xl">
      <h1 className="text-2xl font-bold text-text-primary mb-4">Futuristic UI Demo</h1>
      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 bg-gray-800 rounded">
          <YmeraLogo variant="color" size="large" className="mb-4" />
          <p className="text-text-secondary">Interactive Logo Component</p>
        </div>
        <div className="p-4 bg-gray-800 rounded">
          <button className="bg-gradient-to-r from-cyan-500 to-purple-500 text-white px-4 py-2 rounded hover:from-cyan-400 hover:to-purple-400 animate-pulse-slow">
            Animated Button
          </button>
        </div>
      </div>
    </div>
  );
};

export default FuturisticUIDemo;
```