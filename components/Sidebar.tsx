import React from 'react';
import { Home, Mic, LayoutGrid, Music, Video, Hammer, Files, Users, ChevronDown, Sparkles, Settings as SettingsIcon } from 'lucide-react';
import { motion } from 'framer-motion';

interface SidebarProps {
  currentView: string;
  onNavigate: (view: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onNavigate }) => {
  const menuItems = [
    { id: 'dashboard', icon: Home, label: 'Home' },
    { id: 'library', icon: LayoutGrid, label: 'Voices' },
  ];

  const tools = [
    { id: 'tts', icon: Mic, label: 'Text to Speech' },
    { id: 'changer', icon: Users, label: 'Voice Changer' },
    { id: 'sfx', icon: Music, label: 'Sound Effects' },
    { id: 'isolator', icon: Hammer, label: 'Voice Isolator' },
    { id: 'img-video', icon: Video, label: 'Image & Video', isNew: true },
    { id: 'templates', icon: LayoutGrid, label: 'Templates' },
  ];

  return (
    <div className="w-[280px] border-r border-gray-100 h-screen flex flex-col bg-[#FDFDFD] overflow-y-auto shrink-0 z-30 font-medium">
      <div className="p-6">
        {/* Logo Area */}
        <h1 className="text-xl font-bold tracking-tight mb-8 flex items-center gap-2.5 text-gray-900">
           <div className="w-6 h-6 bg-gray-900 rounded-lg flex items-center justify-center">
              <span className="text-white text-[10px] font-bold">II</span>
           </div>
           ElevenLabs
        </h1>
        
        {/* Creative Platform Dropdown */}
        <div className="mb-8 relative z-50">
            <button className="w-full flex items-center justify-between px-3.5 py-2.5 border border-gray-200 rounded-xl hover:border-gray-300 hover:shadow-sm transition-all bg-white group">
                <div className="flex items-center gap-3">
                    <div className="p-1.5 bg-gradient-to-tr from-orange-50 to-red-50 rounded-lg border border-red-100 text-red-600">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <span className="text-[15px] font-semibold text-gray-800 group-hover:text-gray-900">Creative Platform</span>
                </div>
                <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
            </button>
        </div>

        {/* Main Nav */}
        <div className="space-y-1.5 mb-8">
          {menuItems.map((item) => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`group relative w-full flex items-center gap-3.5 px-3.5 py-2.5 rounded-xl text-[15px] transition-all duration-200 ${
                  isActive ? 'text-gray-900 font-semibold' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                {isActive && (
                  <motion.div 
                    layoutId="active-pill"
                    className="absolute inset-0 bg-white border border-gray-200 shadow-sm rounded-xl"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-3.5">
                  <item.icon className={`w-5 h-5 ${isActive ? 'text-gray-900' : 'text-gray-400 group-hover:text-gray-600'}`} />
                  {item.label}
                </span>
              </button>
            )
          })}
        </div>

        {/* Tools Divider */}
        <div className="mb-4 px-3.5 flex items-center justify-between">
           <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">Tools</div>
        </div>
        
        {/* Tools List */}
        <div className="space-y-1.5 mb-8">
          {tools.map((item) => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id === 'tts' ? 'tts' : 'dashboard')}
                className={`group relative w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[15px] transition-all duration-200 ${
                  isActive ? 'text-gray-900 font-semibold' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                 {isActive && (
                  <motion.div 
                    layoutId="active-pill"
                    className="absolute inset-0 bg-white border border-gray-200 shadow-sm rounded-xl"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <div className="relative z-10 flex items-center gap-3.5">
                  <item.icon className={`w-5 h-5 ${isActive ? 'text-gray-900' : 'text-gray-400 group-hover:text-gray-600'}`} />
                  {item.label}
                </div>
                {item.isNew && (
                    <span className="relative z-10 bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">New</span>
                )}
              </button>
            )
          })}
        </div>
      </div>
      
      {/* Bottom User Profile */}
      <div className="mt-auto p-4 border-t border-gray-100 bg-white/50 backdrop-blur-sm">
         <div className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white hover:shadow-sm cursor-pointer transition-all border border-transparent hover:border-gray-100 group">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-gray-800 to-black flex items-center justify-center text-white text-xs font-bold shadow-md ring-2 ring-white">
               JS
            </div>
            <div className="flex-1 overflow-hidden">
               <div className="text-sm font-bold text-gray-900 truncate">John Smith</div>
               <div className="text-xs text-gray-500 group-hover:text-gray-700">Free Plan • 10k Left</div>
            </div>
            <SettingsIcon className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
         </div>
      </div>
    </div>
  );
};