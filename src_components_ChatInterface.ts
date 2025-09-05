```typescript
import React, { useState, useEffect, useRef } from 'react';
import { useMutation } from '@tanstack/react-query';
import { marked } from 'marked';
import { wsGateway } from '../services/gateways/WebSocketGateway';
import { apiAdapter } from '../services/adapters/enhanced_api_adapter';
import { config } from '../config/environment';

const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<{ id: string; text: string; sender: 'user' | 'ai' }[]>([]);
  const [input, setInput] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const sendMessageMutation = useMutation({
    mutationFn: (message: string) => apiAdapter.apiCallWithCache('/chat', {
      method: 'POST',
      body: JSON.stringify({ message }),
    }),
    onSuccess: (response) => {
      setMessages((prev) => [...prev, { id: crypto.randomUUID(), text: response.data.reply, sender: 'ai' }]);
    },
  });

  useEffect(() => {
    const connectionId = wsGateway.connect(
      `${config.get('WS_BASE_URL')}/ws/chat`,
      (data) => {
        if (data.type === 'suggestion') {
          setSuggestions(data.payload.suggestions);
        }
      },
      (status, message) => {
        if (status === 'error') {
          console.error('WebSocket error:', message);
        }
      }
    );

    return () => wsGateway.disconnect(connectionId);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (input.trim()) {
      const userMessage = { id: crypto.randomUUID(), text: input, sender: 'user' };
      setMessages((prev) => [...prev, userMessage]);
      sendMessageMutation.mutate(input);
      setInput('');
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInput(suggestion);
    handleSend();
  };

  return (
    <div className="bg-surface p-6 rounded-xl h-[80vh] flex flex-col">
      <h1 className="text-2xl font-bold text-text-primary mb-4">Interactive Chat</h1>
      <div className="flex-1 overflow-y-auto mb-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`mb-4 p-3 rounded-lg ${msg.sender === 'user' ? 'bg-cyan-500/20 ml-auto' : 'bg-purple-500/20'}`}
          >
            <div dangerouslySetInnerHTML={{ __html: marked(msg.text) }} className="prose text-text-primary" />
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <div className="flex space-x-2 mb-2">
        {suggestions.map((suggestion, index) => (
          <button
            key={index}
            onClick={() => handleSuggestionClick(suggestion)}
            className="bg-gray-700 text-white px-3 py-1 rounded hover:bg-gray-600"
          >
            {suggestion}
          </button>
        ))}
      </div>
      <div className="flex">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 bg-gray-700 text-white p-2 rounded-l border border-gray-600 focus:border-cyan-400"
          placeholder="Type your message..."
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
        />
        <button
          onClick={handleSend}
          className="bg-gradient-to-r from-cyan-500 to-purple-500 text-white px-4 py-2 rounded-r hover:from-cyan-400 hover:to-purple-400"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatInterface;
```