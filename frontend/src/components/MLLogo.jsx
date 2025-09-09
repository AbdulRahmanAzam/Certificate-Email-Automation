import React from 'react';

const MLLogo = ({ size = 100 }) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 800 800">
      {/* Central Machine Learning Circle */}
      <circle cx="400" cy="400" r="150" fill="#FF9800" stroke="#000" strokeWidth="4" />
      <text x="400" y="450" textAnchor="middle" fontFamily="Arial" fontWeight="bold" fontSize="120" fill="#000">ML</text>
      
      
      
      {/* Deep Learning */}
      <circle cx="400" cy="180" r="90" fill="#FFF" stroke="#000" strokeWidth="3" />
      <text x="400" y="200" textAnchor="middle" fontFamily="Arial" fontWeight="bold" fontSize="80" fill="#000">DL</text>
      <line x1="400" y1="260" x2="400" y2="250" stroke="#000" strokeWidth="3" />
      
    
      
      
      {/* AI */}
      <circle cx="580" cy="550" r="90" fill="#FFF" stroke="#000" strokeWidth="3" />
      <text x="580" y="570" textAnchor="middle" fontFamily="Arial" fontWeight="bold" fontSize="80" fill="#000">AI</text>
      <line x1="520" y1="480" x2="480" y2="440" stroke="#000" strokeWidth="3" />
      <polygon points="475,445 485,435 480,450" fill="#000" />
      
      
      
      {/* Autonomous */}
      <circle cx="220" cy="550" r="90" fill="#FFF" stroke="#000" strokeWidth="3" />
      <text x="220" y="570" textAnchor="middle" fontFamily="Arial" fontWeight="bold" fontSize="75" fill="#000">KNN</text>
      <line x1="280" y1="480" x2="320" y2="440" stroke="#000" strokeWidth="3" />
      
      
      
      
      
      
      
      
    </svg>
  );
};

export default MLLogo;