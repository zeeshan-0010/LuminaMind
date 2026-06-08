
import React, { useState } from 'react';
import { ChevronLeft, Menu } from 'lucide-react';
import { NAV_ITEMS } from '../constants';
import { View } from '../types';

interface SidebarProps {
  currentView: View;
  setCurrentView: (view: View) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView }) => {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <nav className={`relative transition-all duration-300 ease-in-out h-full bg-brand-dark text-white flex flex-col ${isExpanded ? 'w-64' : 'w-20'}`}>
      <div className="p-4 pb-2 flex justify-between items-center">
        <h1 className={`overflow-hidden transition-all text-2xl font-bold text-brand-secondary ${isExpanded ? 'w-32' : 'w-0'}`}>Lumina</h1>
        <button onClick={() => setIsExpanded(!isExpanded)} className="p-1.5 rounded-lg bg-gray-500/20 hover:bg-gray-500/40">
           {isExpanded ? <ChevronLeft size={24} /> : <Menu size={24} />}
        </button>
      </div>

       <div className="flex items-center p-4 border-b border-gray-500/20">
            <img src="https://picsum.photos/seed/avatar/40/40" alt="User Avatar" className="rounded-full w-10 h-10 mr-3" />
            <div className={`overflow-hidden transition-all ${isExpanded ? 'w-32' : 'w-0'}`}>
                <div className="font-semibold text-sm">Student User</div>
                <div className="text-xs text-gray-400">Anonymous Mode</div>
            </div>
        </div>


      <ul className="flex-1 px-3 mt-4">
        {NAV_ITEMS.map((item) => (
          <li
            key={item.id}
            onClick={() => setCurrentView(item.id)}
            className={`
              flex items-center py-3 px-3 my-1 rounded-md cursor-pointer transition-colors
              ${currentView === item.id 
                ? 'bg-brand-primary text-white' 
                : 'text-gray-300 hover:bg-brand-primary/50 hover:text-white'}
            `}
          >
            <item.icon size={24} />
            <span className={`ml-4 overflow-hidden transition-all font-medium ${isExpanded ? 'w-32' : 'w-0'}`}>
              {item.label}
            </span>
          </li>
        ))}
      </ul>
      <div className="border-t border-gray-500/20 p-3">
          <div className="text-center text-xs text-gray-400">
             {isExpanded && 
                <div>
                  <p>LuminaMind v1.0.0</p>
                  <p className="mt-2">Your privacy is our priority.</p>
                </div>
              }
          </div>
      </div>
    </nav>
  );
};

export default Sidebar;
