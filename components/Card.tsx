
import React from 'react';

interface CardProps {
  title: string;
  children: React.ReactNode;
  icon: string;
  className?: string;
}

const Card: React.FC<CardProps> = ({ title, children, icon, className }) => (
  <div className={`bg-gray-800/50 backdrop-blur-sm border border-cyan-500/20 rounded-lg shadow-lg p-6 ${className}`}>
    <h2 className="text-xl font-bold text-cyan-300 mb-4 flex items-center font-orbitron">
      <i className={`fas ${icon} mr-3 w-6 text-center`}></i>
      {title}
    </h2>
    <div className="text-gray-300 text-sm space-y-4">{children}</div>
  </div>
);

export default Card;
