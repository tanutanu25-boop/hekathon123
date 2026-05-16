import React, { useState } from 'react';

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="card">
      <h2> Study Counter</h2>
      <h1 className="counter-display">{count}</h1>
      <div className="btn-group">
        <button className="btn btn-primary" onClick={() => setCount(count + 1)}>+</button>
        <button className="btn btn-primary" onClick={() => setCount(count - 1)}>-</button>
        <button className="btn btn-danger" onClick={() => setCount(0)}>Reset</button>
      </div>
    </div>
  );
};

export default Counter;