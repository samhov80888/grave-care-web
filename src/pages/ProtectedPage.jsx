import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ProtectedPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');

    if (!token) {
      // Եթե token չկա՝ գնա login էջ
      navigate('/login');
    }
  }, [navigate]);

  return (
    <div style={styles.container}>
      <h2>🔐 Welcome to the Protected Page</h2>
      <p>Only logged-in users can see this.</p>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '600px',
    margin: '50px auto',
    padding: '20px',
    textAlign: 'center',
    border: '1px solid #ccc',
    borderRadius: '8px',
  },
};

export default ProtectedPage;
