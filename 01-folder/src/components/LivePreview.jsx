import React, { useState } from 'react';

const LivePreview = () => {
  const [text, setText] = useState("");

  return (
    <div className="card">
      <h2> Live Preview</h2>
      <input 
        type="text" 
        className="full-input"
        placeholder="Start typing..." 
        onChange={(e) => setText(e.target.value)} 
      />
      {text && <div className="preview-text"><strong>Real-time:</strong> {text}</div>}
    </div>
  );
};

export default LivePreview;