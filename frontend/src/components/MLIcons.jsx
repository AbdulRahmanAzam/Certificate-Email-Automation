import React from 'react';

// Neural Network Icon
export const NeuralNetworkIcon = ({ size = 60, color = '#00ffff' }) => {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      {/* Input Layer */}
      <circle cx="15" cy="20" r="6" fill={color} opacity="0.8" />
      <circle cx="15" cy="40" r="6" fill={color} opacity="0.8" />
      <circle cx="15" cy="60" r="6" fill={color} opacity="0.8" />
      <circle cx="15" cy="80" r="6" fill={color} opacity="0.8" />
      
      {/* Hidden Layer */}
      <circle cx="50" cy="15" r="6" fill={color} opacity="0.8" />
      <circle cx="50" cy="35" r="6" fill={color} opacity="0.8" />
      <circle cx="50" cy="55" r="6" fill={color} opacity="0.8" />
      <circle cx="50" cy="75" r="6" fill={color} opacity="0.8" />
      <circle cx="50" cy="85" r="6" fill={color} opacity="0.8" />
      
      {/* Output Layer */}
      <circle cx="85" cy="30" r="6" fill={color} opacity="0.8" />
      <circle cx="85" cy="50" r="6" fill={color} opacity="0.8" />
      <circle cx="85" cy="70" r="6" fill={color} opacity="0.8" />
      
      {/* Connections */}
      <g stroke={color} strokeWidth="1" opacity="0.4">
        {/* Input to Hidden */}
        <line x1="21" y1="20" x2="44" y2="15" />
        <line x1="21" y1="20" x2="44" y2="35" />
        <line x1="21" y1="40" x2="44" y2="35" />
        <line x1="21" y1="40" x2="44" y2="55" />
        <line x1="21" y1="60" x2="44" y2="55" />
        <line x1="21" y1="60" x2="44" y2="75" />
        <line x1="21" y1="80" x2="44" y2="75" />
        <line x1="21" y1="80" x2="44" y2="85" />
        
        {/* Hidden to Output */}
        <line x1="56" y1="15" x2="79" y2="30" />
        <line x1="56" y1="35" x2="79" y2="30" />
        <line x1="56" y1="35" x2="79" y2="50" />
        <line x1="56" y1="55" x2="79" y2="50" />
        <line x1="56" y1="55" x2="79" y2="70" />
        <line x1="56" y1="75" x2="79" y2="70" />
      </g>
    </svg>
  );
};

// Data Analysis Chart Icon
export const DataChartIcon = ({ size = 60, color = '#ff00ff' }) => {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      {/* Axes */}
      <line x1="15" y1="85" x2="85" y2="85" stroke={color} strokeWidth="2" />
      <line x1="15" y1="85" x2="15" y2="15" stroke={color} strokeWidth="2" />
      
      {/* Bar Chart */}
      <rect x="25" y="65" width="8" height="20" fill={color} opacity="0.7" />
      <rect x="37" y="45" width="8" height="40" fill={color} opacity="0.7" />
      <rect x="49" y="35" width="8" height="50" fill={color} opacity="0.7" />
      <rect x="61" y="55" width="8" height="30" fill={color} opacity="0.7" />
      <rect x="73" y="25" width="8" height="60" fill={color} opacity="0.7" />
      
      {/* Trend Line */}
      <path d="M 25 70 Q 45 40 65 30 Q 75 25 81 22" 
            stroke={color} 
            strokeWidth="2" 
            fill="none" 
            opacity="0.8" />
      
      {/* Data Points */}
      <circle cx="29" cy="70" r="2" fill={color} />
      <circle cx="41" cy="45" r="2" fill={color} />
      <circle cx="53" cy="35" r="2" fill={color} />
      <circle cx="65" cy="55" r="2" fill={color} />
      <circle cx="77" cy="25" r="2" fill={color} />
    </svg>
  );
};

// Algorithm/Decision Tree Icon
export const AlgorithmIcon = ({ size = 60, color = '#ffff00' }) => {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      {/* Root Node */}
      <rect x="40" y="10" width="20" height="15" rx="3" fill={color} opacity="0.8" />
      <text x="50" y="20" textAnchor="middle" fontSize="8" fill="#000">Root</text>
      
      {/* Level 1 Nodes */}
      <rect x="20" y="40" width="15" height="12" rx="2" fill={color} opacity="0.7" />
      <text x="27.5" y="48" textAnchor="middle" fontSize="6" fill="#000">A</text>
      
      <rect x="65" y="40" width="15" height="12" rx="2" fill={color} opacity="0.7" />
      <text x="72.5" y="48" textAnchor="middle" fontSize="6" fill="#000">B</text>
      
      {/* Level 2 Nodes */}
      <circle cx="15" cy="70" r="6" fill={color} opacity="0.6" />
      <text x="15" y="73" textAnchor="middle" fontSize="5" fill="#000">1</text>
      
      <circle cx="35" cy="70" r="6" fill={color} opacity="0.6" />
      <text x="35" y="73" textAnchor="middle" fontSize="5" fill="#000">2</text>
      
      <circle cx="65" cy="70" r="6" fill={color} opacity="0.6" />
      <text x="65" y="73" textAnchor="middle" fontSize="5" fill="#000">3</text>
      
      <circle cx="85" cy="70" r="6" fill={color} opacity="0.6" />
      <text x="85" y="73" textAnchor="middle" fontSize="5" fill="#000">4</text>
      
      {/* Connections */}
      <g stroke={color} strokeWidth="1.5" opacity="0.6">
        <line x1="45" y1="25" x2="30" y2="40" />
        <line x1="55" y1="25" x2="70" y2="40" />
        <line x1="25" y1="52" x2="18" y2="64" />
        <line x1="30" y1="52" x2="37" y2="64" />
        <line x1="70" y1="52" x2="63" y2="64" />
        <line x1="75" y1="52" x2="82" y2="64" />
      </g>
    </svg>
  );
};