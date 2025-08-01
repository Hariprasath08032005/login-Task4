import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function WelcomePage() {
  const { email } = useParams();
  const navigate = useNavigate();

  // Get name before @ and capitalize
  const rawName = email.split('@')[0];
  const capitalizedName = rawName.charAt(0).toUpperCase() + rawName.slice(1);

  const handleLogout = () => {
    navigate('/');
  };

  return (
    <div style={{
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      fontSize: '2rem',
      fontWeight: 'bold',
      gap: '20px',
    }}>
      <div>Hello {capitalizedName}</div>
      <button onClick={handleLogout} style={{
        padding: '10px 20px',
        fontSize: '1rem',
        cursor: 'pointer',
        backgroundColor: '#007bff',
        color: 'white',
        border: 'none',
        borderRadius: '8px'
      }}>
        Logout
      </button>
    </div>
  );
}

export default WelcomePage;