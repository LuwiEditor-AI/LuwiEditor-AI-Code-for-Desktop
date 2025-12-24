import React, { useState } from 'react';

export default function App() {
  const [result, setResult] = useState<string>('');

  const handleInfer = async () => {
    // Example: call Electron main process for AI inference
    // @ts-ignore
    const res = await window.electronAPI?.aiInfer('video-data');
    setResult(res?.result || 'No result');
  };

  return (
    <div>
      <h1>AI Video Editor</h1>
      <button onClick={handleInfer}>Run AI Inference</button>
      <div>Result: {result}</div>
    </div>
  );
}
