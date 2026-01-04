import { useEffect, useState } from 'react';
import './App.css';
import Homepage from './components/Homepage';
import Login from './components/Login';
import { Route, Routes, Link, useNavigate } from 'react-router-dom';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const navigate = useNavigate();

  useEffect(() => {

  }, [ navigate ]);

  const logout = () => {
  }

  return (
    <>
      <nav>
        <Link to="/">Home</Link>
      </nav>

      <Routes>
        <Route path='/' element={<Homepage />} />
        <Route path ='*' element={<p>Page not found.</p>} />
      </Routes>
    </>
  );
}

export default App;
