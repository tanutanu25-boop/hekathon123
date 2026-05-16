import React from 'react';
import ProfileCard from './components/ProfileCard';
import Counter from './components/Counter';
import LivePreview from './components/LivePreview';
import TaskManager from './components/TaskManager';

function App() {
  return (
    <div className="container">
      <h1> React Learning Dashboard</h1>
      
      <ProfileCard name="Tanu Thakur" age={19} status="Active Learner" />
      
      <Counter />
      <LivePreview />
      <TaskManager />
      
    </div>
  );
}

export default App;