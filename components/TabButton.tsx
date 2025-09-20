
import React from 'react';
import type { ActiveTab } from '../types';

interface TabButtonProps {
  icon: string;
  label: string;
  name: ActiveTab;
  activeTab: ActiveTab;
  onClick: (tab: ActiveTab) => void;
}

const TabButton: React.FC<TabButtonProps> = ({ icon, label, name, activeTab, onClick }) => (
  <button 
    onClick={() => onClick(name)}
    className={`flex items-center space-x-3 p-3 rounded-lg text-sm font-semibold transition-all duration-200 w-full text-left ${
      activeTab === name ? 'bg-cyan-500/20 text-cyan-300' : 'text-gray-400 hover:bg-gray-700/50 hover:text-white'
    }`}
  >
    <i className={`fas ${icon} w-5 text-center`}></i>
    <span>{label}</span>
  </button>
);

export default TabButton;
