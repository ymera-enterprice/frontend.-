// src/components/SmartProjectWorkspace.tsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Upload, Eye, Edit } from 'lucide-react';
import { YmeraLogo } from './YmeraLogo';

const SmartProjectWorkspace: React.FC<{ logoVariant: string }> = ({ logoVariant }) => {
  const [projects] = useState([
    { id: '1', name: 'YMERA Frontend' },
    { id: '2', name: 'AI Backend' },
  ]);
  const [editMode, setEditMode] = useState<{ [key: string]: boolean }>({});

  const handleDownload = (projectId: string) => {
    const data = { id: projectId, name: projects.find(p => p.id === projectId)?.name };
    const blob = new Blob([JSON.stringify(data)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `project_${projectId}.json`;
    a.click();
  };

  const handleUpload = (event: React.ChangeEvent<HTMLInputElement>, projectId: string) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const data = JSON.parse(e.target?.result as string);
        console.log(`Uploaded data for project ${projectId}:`, data);
        // Add API call here
      };
      reader.readAsText(file);
    }
  };

  return (
    <motion.div
      className="p-6 rounded-2xl"
      style={{ background: theme.background, border: `1px solid ${theme.accent}` }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <YmeraLogo variant={logoVariant} size="medium" animated={true} />
      <h1 className="text-3xl font-bold mb-4 text-neon-cyan">Project Workspace</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((project) => (
          <motion.div
            key={project.id}
            className="p-4 rounded-lg"
            style={{ background: '#2a2a2a', border: `1px solid ${theme.secondary}` }}
            whileHover={{ scale: 1.05 }}
          >
            <h2 className="text-xl text-white">{project.name}</h2>
            <div className="mt-4 space-x-2">
              <button onClick={() => handleDownload(project.id)} className="p-2 text-neon-purple hover:text-neon-cyan">
                <Download />
              </button>
              <label className="p-2 text-neon-purple hover:text-neon-cyan cursor-pointer">
                <Upload />
                <input type="file" className="hidden" onChange={(e) => handleUpload(e, project.id)} />
              </label>
              <button className="p-2 text-neon-purple hover:text-neon-cyan">
                <Eye />
              </button>
              <button
                onClick={() => setEditMode({ ...editMode, [project.id]: !editMode[project.id] })}
                className="p-2 text-neon-purple hover:text-neon-cyan"
              >
                <Edit />
              </button>
            </div>
            {editMode[project.id] && (
              <input
                type="text"
                defaultValue={project.name}
                onChange={(e) => console.log(`Editing ${project.id} to ${e.target.value}`)}
                className="mt-2 p-1 w-full bg-gray-800 text-white rounded-lg"
              />
            )}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default SmartProjectWorkspace;