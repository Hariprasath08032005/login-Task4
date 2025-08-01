import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginForm from './components/LoginForm';
import WelcomePage from './components/welcomepage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginForm />} />
        <Route path="/welcome/:email" element={<WelcomePage />} />
      </Routes>
    </Router>
  );
}

export default App;