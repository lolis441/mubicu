import React from 'react';

function Button({ label }) {
  return <button style={{ padding: '10px 20px', margin: '5px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>{label}</button>;
}

export default Button;