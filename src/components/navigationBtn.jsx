import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/navigationBtn.css';
const NavigationBtn = ({ to, children }) => {
  const navigate = useNavigate();
  return (
    <button className='NavBtn' onClick={() => navigate(to)}>
      {children}
    </button>
  );
};

export default NavigationBtn;
