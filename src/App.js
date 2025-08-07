
import React from 'react';
import Signup from './Signup';
import Login from './Login';
import StaticPage from './StaticPage';
import './App.css';
import TechQuizGame from './TechQuizGame';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AuthCard />} />
        <Route path="/home" element={<ProtectedPage><StaticPage /></ProtectedPage>} />
      </Routes>
    </BrowserRouter>
  );
}

function AuthCard() {
  const [showLogin, setShowLogin] = React.useState(true);
  const navigate = useNavigate();

  return (
    <div className="App">
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
        </div>
        <div>
          {showLogin
            ? <Login setShowLogin={setShowLogin} onLoginSuccess={() => {
                localStorage.setItem('loggedIn', 'yes');
                navigate("/home");
              }}
              />
            : <Signup setShowLogin={setShowLogin} />}
        </div>
      </div>
    </div>
  );
}

function ProtectedPage({ children }) {
  const navigate = useNavigate();
  React.useEffect(() => {
    if (localStorage.getItem('loggedIn') !== 'yes') {
      navigate('/');
    }
  }, [navigate]);
  return children;
}

export default App;
