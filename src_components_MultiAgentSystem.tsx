// src/components/MultiAgentSystem.tsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Upload, Eye, MessageCircle } from 'lucide-react';
import { YmeraLogo } from './YmeraLogo';

const MultiAgentSystem: React.FC<{ logoVariant: string }> = ({ logoVariant }) => {
  const [agents] = useState([
    { id: '1', name: 'Manager', type: 'manager' },
    { id: '2', name: 'Optimizer', type: 'code_enhancement' },
    // Add more agents as needed
  ]);
  const [chatOpen, setChatOpen] = useState<string | null>(null);
  const [chatMessages, setChatMessages] = useState<{ [key: string]: string[] }>({});

  const handleDownload = (agentId: string) => {
    const data = { id: agentId, name: agents.find(a => a.id === agentId)?.name };
    const blob = new Blob([JSON.stringify(data)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `agent_${agentId}.json`;
    a.click();
  };

  const handleUpload = (event: React.ChangeEvent<HTMLInputElement>, agentId: string) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const data = JSON.parse(e.target?.result as string);
        console.log(`Uploaded data for agent ${agentId}:`, data);
        // Add API call here
      };
      reader.readAsText(file);
    }
  };

  const handleChat = (agentId: string) => {
    setChatOpen(chatOpen === agentId ? null : agentId);
    if (!chatMessages[agentId]) setChatMessages((prev) => ({ ...prev, [agentId]: ['Hello! How can I assist?'] }));
  };

  const sendMessage = (agentId: string, message: string) => {
    setChatMessages((prev) => ({
      ...prev,
      [agentId]: [...(prev[agentId] || []), `You: ${message}`, 'Agent: Processing...'],
    }));
    // Simulate API response
    setTimeout(() => setChatMessages((prev) => ({
      ...prev,
      [agentId]: [...(prev[agentId] || []), `Agent: Response to ${message}`],
    })), 1000);
  };

  return (
    <motion.div
      className="p-6 rounded-2xl"
      style={{ background: theme.background, border: `1px solid ${theme.neonGlow}` }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <YmeraLogo variant={logoVariant} size="medium" animated={true} />
      <h1 className="text-3xl font-bold mb-4 text-neon-purple">Agent System</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {agents.map((agent) => (
          <motion.div
            key={agent.id}
            className="p-4 rounded-lg"
            style={{ background: '#2a2a2a', border: `1px solid ${theme.primary}` }}
            whileHover={{ scale: 1.05 }}
          >
            <h2 className="text-xl text-white">{agent.name}</h2>
            <div className="mt-4 space-x-2">
              <button onClick={() => handleDownload(agent.id)} className="p-2 text-neon-purple hover:text-neon-cyan">
                <Download />
              </button>
              <label className="p-2 text-neon-purple hover:text-neon-cyan cursor-pointer">
                <Upload />
                <input type="file" className="hidden" onChange={(e) => handleUpload(e, agent.id)} />
              </label>
              <button className="p-2 text-neon-purple hover:text-neon-cyan">
                <Eye />
              </button>
              <button onClick={() => handleChat(agent.id)} className="p-2 text-neon-purple hover:text-neon-cyan">
                <MessageCircle />
              </button>
            </div>
            {chatOpen === agent.id && (
              <div className="mt-4 p-2 rounded-lg" style={{ background: '#2a2a2a', border: `1px solid ${theme.accent}` }}>
                {chatMessages[agent.id]?.map((msg, idx) => (
                  <p key={idx} className="text-sm text-white mb-1">{msg}</p>
                ))}
                <input
                  type="text"
                  className="w-full p-1 mt-2 bg-gray-800 text-white rounded-lg"
                  onKeyPress={(e) => e.key === 'Enter' && sendMessage(agent.id, e.currentTarget.value)}
                  placeholder="Type a message..."
                />
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default MultiAgentSystem;