// RunScriptButton.tsx
import React from 'react';
'use client';

export const RunScriptButton = () => {
  const handleButtonClick = async () => {
    try {
      const response = await fetch('/api/runScript', { method: 'POST' });
      const data = await response.json();
      console.log(data);
    } catch (error) {
      console.error('Failed to run script:', error);
    }
  };

  return <button onClick={handleButtonClick}>Run Script</button>;
};

export default RunScriptButton;