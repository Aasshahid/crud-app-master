import React, { useState, useEffect } from 'react';

import Signup from '../Signup';
import Login from '../Login';
import Dashboard from '../Dashboard';

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(null);
  const [showLogin, setShowLogin] = useState(false);

  useEffect(() => {
    const authenticated = JSON.parse(localStorage.getItem('is_authenticated'));

    if (authenticated) {
      setIsAuthenticated(true);
    }
  }, []);

  return (
    <>
      {isAuthenticated ? (
        <Dashboard setIsAuthenticated={setIsAuthenticated} />
      ) : showLogin ? (
        <Login setIsAuthenticated={setIsAuthenticated} />
      ) : (
        <Signup setShowLogin={setShowLogin} />
      )}
    </>
  );
};

export default App;
