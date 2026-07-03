import './App.css';
import React from 'react';
import LoginSignUp from './Components/LoginSignUp/LoginSignUp';
import HospitalDashboard from './Components/HospitalDashboard/HospitalDashboard';

function App() {
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);

  return (
    <div className="app">
      {isLoggedIn ? (
        <HospitalDashboard onLogout={() => setIsLoggedIn(false)} />
      ) : (
        <LoginSignUp onLogin={() => setIsLoggedIn(true)} />
      )}
    </div>
  );
}

export default App;
