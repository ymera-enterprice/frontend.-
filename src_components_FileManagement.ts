```typescript
import React, { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { apiAdapter } from '../services/adapters/enhanced_api_adapter';

const FileManagement: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState('');

  const uploadMutation = useMutation({
    mutationFn: (formData: FormData) => apiAdapter.apiCallWithCache('/files/upload', {
      method: 'POST',
      body: formData,
    }),
  });

  const downloadMutation = useMutation({
    mutationFn: (name: string) => apiAdapter.apiCallWithCache(`/files/download/${name}`, { method: 'GET' }),
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) setFile(e.target.files[0]);
  };

  const handleUpload = () => {
    if (file) {
      const formData = new FormData();
      formData.append('file', file);
      uploadMutation.mutate(formData);
    }
  };

  const handleDownload = () => {
    if (fileName) downloadMutation.mutate(fileName);
  };

  return (
    <div className="bg-surface p-6 rounded-xl">
      <h1 className="text-2xl font-bold text-text-primary mb-4">File Management</h1>
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Upload File</h2>
        <input type="file" onChange={handleFileChange} className="mb-2" />
        <button 
          onClick={handleUpload} 
          className="bg-cyan-500 text-white px-4 py-2 rounded hover:bg-cyan-400"
          disabled={uploadMutation.isPending}
        >
          Upload
        </button>
      </div>
      <div>
        <h2 className="text-xl font-semibold mb-2">Download File</h2>
        <input
          type="text"
          value={fileName}
          onChange={(e) => setFileName(e.target.value)}
          placeholder="Enter file name"
          className="w-full bg-gray-700 text-white p-2 rounded border border-gray-600 mb-2"
        />
        <button 
          onClick={handleDownload} 
          className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-400"
          disabled={downloadMutation.isPending}
        >
          Download
        </button>
      </div>
    </div>
  );
};

export default FileManagement;
```