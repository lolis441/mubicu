import React from 'react';
import Button from './Button';

function Hero() {
  return (
    <div style={{ textAlign: 'center', padding: '50px', backgroundColor: '#f4f4f4' }}>
      <h1>Welcome to Our Landing Page</h1>
      <p>This is a simple React landing page built with components and props.</p>
      <Button label="Login" />
      <Button label="Register" />
      <Button label="Learn More" />
    </div>
  );
}

export default Hero;