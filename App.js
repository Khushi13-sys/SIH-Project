
import React from 'react';
import MediPredictDashboard from './MediPredictDashboard';



function App() {
  const openSignupApp = () => {
    window.open("http://localhost:3001", "_blank"); // open signup frontend
  };

  return (
    <div>
      <h1>Main App: SIH2025</h1>
      <button onClick={openSignupApp}>Open Signup</button>
    </div>
  );
}

export default App;
