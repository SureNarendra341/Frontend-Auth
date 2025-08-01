import React from 'react';
import { useNavigate } from 'react-router-dom';
import RegisterForm from '../components/registerform';

const RegisterPage = () => {
  const navigate = useNavigate();

  return (
    <div style={{ padding: '20px' }}>
      <RegisterForm switchToLogin={() => navigate('/login')} />
    </div>
  );
};

export default RegisterPage;
