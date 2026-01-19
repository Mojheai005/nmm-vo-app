import React, { useState, useRef, useEffect } from 'react';
import { Search, Play, Check, ChevronDown, Star, Mic, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShaderAvatar, ShaderType } from './ShaderAvatar';

interface Voice {
  id: string;
  name: string;
  category: string;
  tags: string[];
  gradient: string; // Keep for legacy fallback
  shader: ShaderType;
}

interface VoiceDropdownProps {
  onSelect: (voice: Voice) => void;
  currentVoiceId: string;
  currentVoice: any; // Allow relaxed type for parent compatibility
}

const VOICES: Voice[] = [
  { id: 'rachel', name: 'Rachel', category: 'Narrative', tags: ['American', 'Calm'], gradient: 'from-pink-400 to-rose-500', shader: 'fluid' },
  { id: 'drew', name: 'Drew', category: 'News', tags: ['American', 'Deep'], gradient: 'from-blue-500 to-cyan-500', shader: 'neon' },
  { id: 'clyde', name: 'Clyde', category: 'Deep', tags: ['American', 'Gravelly'], gradient: 'from-amber-500 to-orange-600', shader: 'chrome' },
  { id: 'mimi', name: 'Mimi', category: 'Childish', tags: ['Australian', 'Cute'], gradient: 'from-purple-400 to-pink-400', shader: 'orb' },
  { id: 'fin', name: 'Fin', category: 'Gaming', tags: ['Irish', 'Energetic'], gradient: 'from-emerald-400 to-green-600', shader: 'waves' },
  { id: 'antoni', name: 'Antoni', category: 'Narration', tags: ['American', 'Well-rounded'], gradient: 'from-indigo-400 to-purple-500', shader: 'fluid' },
  { id: 'elli', name: 'Elli', category: 'Narration', tags: ['American', 'Emotional'], gradient: 'from-rose-400 to-red-500', shader: 'orb' },
];

export const VoiceDropdown: React.FC<VoiceDropdownProps> = ({ onSelect, currentVoiceId, currentVoice }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [coords, setCoords] = useState({ top: 0, left: 0, width: 360 });

  const toggleOpen = () => {
    if (buttonRef.current) {
        const rect = buttonRef.current.getBoundingClientRect();
        setCoords({
            top: rect.top,
            left: rect.left - 410, 
            width: 400
        });
    }
    setIsOpen(!isOpen);
  };

  useEffect(() => {
     const handleResize = () => setIsOpen(false);
     window.addEventListener('resize', handleResize);
     return () => window.removeEventListener('resize', handleResize);
  }, []);

  const filteredVoices = VOICES.filter(v => v.name.toLowerCase().includes(search.toLowerCase()));

  // Fallback for currentVoice display
  const displayVoice = VOICES.find(v => v.id === currentVoiceId) || VOICES[0];

  return (
    <>
      <button 
        ref={buttonRef}
        onClick={toggleOpen}
        className={`w-full flex items-center justify-between p-3.5 border rounded-2xl transition-all duration-200 bg-white group ${
          isOpen ? 'border-gray-900 ring-1 ring-gray-900/10 shadow-md' : 'border-gray-200 hover:border-gray-400 hover:shadow-sm'
        }`}
      >
         <div className="flex items-center gap-3.5">
           <div className="w-11 h-11 rounded-full overflow-hidden shadow-inner group-hover:scale-105 transition-transform ring-2 ring-white border border-gray-100">
               <ShaderAvatar type={displayVoice.shader} />
           </div>
           <div className="text-left">
              <div className="font-bold text-gray-900 leading-tight">{displayVoice.name}</div>
              <div className="text-xs text-gray-500 mt-0.5 flex items-center gap-1.5 font-medium">
                 {displayVoice.tags[0]} 
                 <span className="w-1 h-1 bg-gray-300 rounded-full"></span> 
                 {displayVoice.category}
              </div>
           </div>
         </div>
         <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180 text-black' : 'group-hover:text-gray-600'}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[100] flex items-start">
             {/* Backdrop */}
             <div className="absolute inset-0 bg-transparent" onClick={() => setIsOpen(false)}></div>
             
             {/* Dropdown Menu */}
             <motion.div 
                initial={{ opacity: 0, scale: 0.95, x: 20 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95, x: 20 }}
                transition={{ duration: 0.2, type: 'spring', stiffness: 300, damping: 25 }}
                style={{ 
                    top: coords.top - 20, 
                    left: coords.left,
                    width: coords.width 
                }}
                className="absolute bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden flex flex-col max-h-[600px]"
             >
                {/* Search Header */}
                <div className="p-4 border-b border-gray-100 bg-gray-50/50 backdrop-blur-sm sticky top-0 z-10">
                  <div className="flex items-center justify-between mb-3">
                     <h3 className="font-bold text-gray-900">Select Voice</h3>
                     <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-gray-200 rounded-full text-gray-500"><X className="w-4 h-4"/></button>
                  </div>
                  <div className="relative group">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-black transition-colors" />
                    <input 
                      type="text" 
                      placeholder="Search for a voice..." 
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900/10 transition-all placeholder:text-gray-400"
                      autoFocus
                    />
                  </div>
                </div>

                {/* Categories */}
                <div className="flex items-center gap-2 p-3 border-b border-gray-100 overflow-x-auto no-scrollbar bg-white">
                   {['All', 'Recently Used', 'Professional', 'Cloned', 'Generated'].map((tab, i) => (
                       <button key={tab} className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${i === 0 ? 'bg-black text-white' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'}`}>
                         {tab}
                       </button>
                   ))}
                </div>

                {/* Voice List */}
                <div className="flex-1 overflow-y-auto p-2 scroll-smooth">
                  {filteredVoices.length === 0 ? (
                    <div className="p-8 text-center text-gray-400 text-sm">No voices found</div>
                  ) : (
                    filteredVoices.map((voice) => (
                      <div 
                        key={voice.id}
                        onClick={() => { onSelect(voice); setIsOpen(false); }}
                        className={`group flex items-center gap-4 p-3 rounded-xl cursor-pointer transition-all border border-transparent ${
                          currentVoiceId === voice.id ? 'bg-gray-50 border-gray-200 shadow-sm' : 'hover:bg-gray-50 hover:border-gray-100'
                        }`}
                      >
                        <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 shadow-sm relative ring-2 ring-white border border-gray-100">
                           <ShaderAvatar type={voice.shader} />
                           {currentVoiceId === voice.id && (
                              <div className="absolute inset-0 bg-black/40 flex items-center justify-center backdrop-blur-[1px]">
                                 <Check className="w-4 h-4 text-white font-bold" strokeWidth={3} />
                              </div>
                           )}
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <span className={`text-[15px] font-bold truncate ${currentVoiceId === voice.id ? 'text-black' : 'text-gray-700'}`}>{voice.name}</span>
                            <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 hover:bg-white rounded-full text-gray-400 hover:text-yellow-500"><Star className="w-3.5 h-3.5" /></button>
                          </div>
                          <div className="flex items-center gap-2 mt-0.5 text-xs text-gray-500 font-medium">
                             <span className="bg-gray-100 px-2 py-0.5 rounded text-[10px] uppercase tracking-wide text-gray-600">{voice.category}</span>
                             <span className="truncate opacity-60">{voice.tags.join(' • ')}</span>
                          </div>
                        </div>
                        
                        <button 
                          onClick={(e) => { e.stopPropagation(); }}
                          className="w-9 h-9 flex items-center justify-center rounded-full bg-white border border-gray-100 text-gray-400 hover:text-black hover:border-gray-300 hover:shadow-md transition-all"
                        >
                          <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
                
                <div className="p-3 border-t border-gray-100 bg-gray-50/80 backdrop-blur">
                   <button className="w-full py-2.5 text-sm font-semibold text-center text-gray-600 hover:text-black transition-colors border-2 border-dashed border-gray-300 rounded-xl hover:bg-white hover:border-gray-400 flex items-center justify-center gap-2">
                     <div className="w-5 h-5 rounded-full bg-gray-200 flex items-center justify-center"><span className="text-lg leading-none mb-0.5">+</span></div>
                     Add a new voice
                   </button>
                </div>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};