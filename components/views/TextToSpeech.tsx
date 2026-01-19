import React, { useState, useRef, useEffect } from 'react';
import { Play, Download, Settings, ChevronRight, RefreshCw, AlertCircle, Loader2, Maximize2, RotateCcw, Share2, MoreHorizontal, Pause, History, Globe, Trash2, Volume2, RotateCw, ChevronDown, SkipBack, SkipForward } from 'lucide-react';
import { Slider } from '../ui/Slider';
import { Toggle } from '../ui/Toggle';
import { VoiceDropdown } from '../ui/VoiceDropdown';
import { motion, AnimatePresence } from 'framer-motion';
import { ShaderAvatar } from '../ui/ShaderAvatar';

interface HistoryItem {
  id: string;
  text: string;
  voiceName: string;
  duration: string;
  timestamp: string;
}

export const TextToSpeech: React.FC = () => {
  const [text, setText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  
  // Right Sidebar Tabs
  const [activeTab, setActiveTab] = useState<'settings' | 'history'>('settings');

  // History State
  const [history, setHistory] = useState<HistoryItem[]>([
    { id: '1', text: "Agar aap interested ho apni financial condition thik karne me to...", voiceName: "Rudy", duration: "0:04", timestamp: "4 days ago" },
    { id: '2', text: "Ye same money making trick mai aapke saath share karne vaala hu...", voiceName: "Rudy", duration: "0:08", timestamp: "4 days ago" }
  ]);
  
  // Settings State
  const [currentVoice, setCurrentVoice] = useState({ 
    id: 'rudy', 
    name: 'Rudy', 
    category: 'Conversational',
    tags: ['American', 'Deep'],
    gradient: 'from-purple-400 to-indigo-500', // Legacy fallback
    shader: 'midnight'
  });
  const [speed, setSpeed] = useState(1.0);
  const [stability, setStability] = useState(50);
  const [similarity, setSimilarity] = useState(75);
  const [style, setStyle] = useState(0);
  const [speakerBoost, setSpeakerBoost] = useState(true);
  
  // Language Override
  const [langOverride, setLangOverride] = useState(false);
  const [selectedLang, setSelectedLang] = useState('Auto (Recommended)');

  // Player State
  const [currentTrack, setCurrentTrack] = useState<HistoryItem | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0); // 0 to 100
  const [volume, setVolume] = useState(80); // 0 to 100

  const handleGenerate = () => {
    if (!text.trim()) return;
    setIsGenerating(true);
    
    setTimeout(() => {
      setIsGenerating(false);
      const newItem: HistoryItem = {
        id: Date.now().toString(),
        text: text.length > 80 ? text.substring(0, 80) + "..." : text,
        voiceName: currentVoice.name,
        duration: "0:05", 
        timestamp: "Just now"
      };
      setHistory([newItem, ...history]);
      // Auto play result
      setCurrentTrack(newItem);
      setIsPlaying(true);
      setProgress(0);
    }, 1500);
  };

  const handleReset = () => {
    setSpeed(1.0);
    setStability(50);
    setSimilarity(75);
    setStyle(0);
    setSpeakerBoost(true);
    setLangOverride(false);
  };

  // Fake progress interval
  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress(p => {
            if(p >= 100) {
                setIsPlaying(false);
                return 0;
            }
            return p + 0.5;
        });
      }, 50);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="flex h-full bg-white overflow-hidden relative">
      
      {/* 
          Main Layout: Flex Container
          This splits the screen into Editor (Left) and Sidebar (Right).
          The Media Player sits OUTSIDE this structure to span the full width.
      */}
      <div className="flex-1 flex w-full h-full">
        
        {/* LEFT: Main Content Area (Editor) */}
        <div className="flex-1 flex flex-col relative min-w-0 bg-[#F9FAFB]">
            
            {/* Scrollable Canvas */}
            <div className="flex-1 overflow-y-auto relative scroll-smooth p-6 pb-48">
                <div className="max-w-6xl mx-auto flex flex-col h-full">
                     {/* Paper Editor Card */}
                     <div 
                        className="bg-white rounded-3xl shadow-[0_2px_20px_rgba(0,0,0,0.02)] border border-gray-100 p-10 flex-1 min-h-[500px] relative group focus-within:ring-1 focus-within:ring-black/5 focus-within:border-gray-300 transition-all cursor-text flex flex-col"
                        onClick={() => textareaRef.current?.focus()}
                     >
                        <textarea
                            ref={textareaRef}
                            className="w-full flex-1 text-2xl leading-relaxed resize-none focus:outline-none font-light placeholder:text-gray-300 bg-transparent text-gray-900 selection:bg-gray-100"
                            placeholder="Start typing here or paste any text..."
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            spellCheck={false}
                        />
                        <div className="flex justify-end mt-4">
                            <div className="text-xs font-semibold text-gray-300 group-focus-within:text-gray-400 transition-colors bg-gray-50 px-3 py-1 rounded-full border border-transparent group-focus-within:border-gray-100">
                                {text.length} / 5,000
                            </div>
                        </div>
                     </div>
                </div>
            </div>
            
            {/* Floating Generate Button */}
            <div className={`absolute left-1/2 -translate-x-1/2 z-30 pointer-events-auto transition-all duration-500 ${currentTrack ? 'bottom-32' : 'bottom-12'}`}>
               <div className="bg-white/90 backdrop-blur-xl p-1 rounded-full border border-gray-200/60 shadow-[0_8px_30px_rgb(0,0,0,0.08)] flex items-center gap-1 transition-transform hover:scale-[1.01]">
                  <div className="hidden sm:flex items-center px-4 gap-2 text-xs font-bold text-gray-400 border-r border-gray-100">
                     <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                     49,980
                  </div>
                  <button 
                    onClick={handleGenerate}
                    disabled={!text.trim() || isGenerating}
                    className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-bold text-sm transition-all duration-300 ${
                      !text.trim() 
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                        : 'bg-black text-white hover:bg-gray-800 shadow-md active:scale-95'
                    }`}
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <span>Generate</span>
                        <span className="hidden sm:inline opacity-50 text-[10px] ml-1">⌘⏎</span>
                      </>
                    )}
                  </button>
               </div>
            </div>

        </div>

        {/* RIGHT: Settings/History Sidebar */}
        <div className="w-[440px] bg-white border-l border-gray-100 flex flex-col shrink-0 z-20 shadow-[-4px_0_20px_rgba(0,0,0,0.01)] pb-24">
            
            {/* Sidebar Tabs */}
            <div className="flex items-center border-b border-gray-100 px-8 pt-6 bg-white sticky top-0 z-10">
                <button 
                    onClick={() => setActiveTab('settings')}
                    className={`pb-4 text-sm font-bold mr-8 transition-colors border-b-2 ${activeTab === 'settings' ? 'text-black border-black' : 'text-gray-400 border-transparent hover:text-gray-600'}`}
                >
                    Settings
                </button>
                <button 
                    onClick={() => setActiveTab('history')}
                    className={`pb-4 text-sm font-bold transition-colors border-b-2 ${activeTab === 'history' ? 'text-black border-black' : 'text-gray-400 border-transparent hover:text-gray-600'}`}
                >
                    History
                </button>
            </div>

            {/* CONTENT AREA */}
            <div className="flex-1 overflow-y-auto custom-scrollbar bg-white">
              
              {/* TAB: SETTINGS */}
              {activeTab === 'settings' && (
                  <div className="p-8 space-y-8 animate-in slide-in-from-right-4 duration-300">
                    
                    {/* Voice Selector */}
                    <div className="space-y-3">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Voice</label>
                        <VoiceDropdown 
                            currentVoiceId={currentVoice.id}
                            currentVoice={currentVoice}
                            onSelect={setCurrentVoice}
                        />
                    </div>

                     {/* Model Selector (Static) */}
                     <div className="space-y-3">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Model</label>
                        <div className="w-full p-3.5 border border-gray-200 rounded-2xl flex items-center justify-between hover:border-gray-300 hover:shadow-sm cursor-pointer transition-all bg-white group">
                             <div className="flex items-center gap-3">
                                 <div className="px-2 py-1 rounded bg-gray-100 border border-gray-200 text-[10px] font-bold group-hover:bg-gray-200 transition-colors">V2</div>
                                 <span className="text-sm font-semibold text-gray-900">Eleven Multilingual v2</span>
                             </div>
                             <ChevronRight className="w-4 h-4 text-gray-400" />
                        </div>
                    </div>

                    {/* Settings Sliders - Consistent Spacing Container */}
                    <div className="space-y-8 pt-2">
                        <Slider 
                            label="Speed" 
                            value={speed * 100} 
                            onChange={(val) => setSpeed(val / 100)} 
                            min={50} max={200} 
                            leftLabel="Slower" 
                            rightLabel="Faster" 
                        />

                        <div className="space-y-3">
                             <div className="flex items-center justify-between">
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Stability</label>
                                <span className="text-[10px] font-medium text-orange-500 bg-orange-50 px-2 py-0.5 rounded-full border border-orange-100">Low values: more emotion</span>
                             </div>
                             <input
                                type="range"
                                min="0"
                                max="100"
                                value={stability}
                                onChange={(e) => setStability(Number(e.target.value))}
                                className="w-full h-1.5 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-black hover:accent-gray-800"
                            />
                             <div className="flex justify-between">
                                <span className="text-[10px] font-medium text-gray-400">Variable</span>
                                <span className="text-[10px] font-medium text-gray-400">Stable</span>
                            </div>
                        </div>

                        <Slider 
                            label="Similarity" 
                            value={similarity} 
                            onChange={setSimilarity} 
                            min={0} max={100} 
                            leftLabel="Low" 
                            rightLabel="High" 
                        />

                        <div className="space-y-3">
                             <div className="flex items-center justify-between">
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Style Exaggeration</label>
                                <span className="text-[10px] font-medium text-gray-400">High values: less stable</span>
                             </div>
                             <input
                                type="range"
                                min="0"
                                max="100"
                                value={style}
                                onChange={(e) => setStyle(Number(e.target.value))}
                                className="w-full h-1.5 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-black hover:accent-gray-800"
                            />
                             <div className="flex justify-between">
                                <span className="text-[10px] font-medium text-gray-400">None</span>
                                <span className="text-[10px] font-medium text-gray-400">Exaggerated</span>
                            </div>
                        </div>
                    </div>

                    {/* Language Override Section */}
                    <div className="pt-6 border-t border-gray-100">
                        <Toggle 
                            label="Language Override" 
                            checked={langOverride} 
                            onChange={setLangOverride} 
                        />
                        
                        <AnimatePresence>
                            {langOverride && (
                                <motion.div 
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    className="overflow-hidden"
                                >
                                    <div className="relative mt-3">
                                        <Globe className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                        <select 
                                            value={selectedLang}
                                            onChange={(e) => setSelectedLang(e.target.value)}
                                            className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl appearance-none focus:outline-none focus:ring-1 focus:ring-black/20 text-sm font-medium text-gray-700 hover:border-gray-300 transition-colors"
                                        >
                                            <option>Auto (Recommended)</option>
                                            <option>English</option>
                                            <option>Hindi</option>
                                            <option>Spanish</option>
                                            <option>French</option>
                                            <option>German</option>
                                        </select>
                                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    <div className="pt-6 border-t border-gray-100 pb-12">
                         <Toggle 
                            label="Speaker boost" 
                            checked={speakerBoost} 
                            onChange={setSpeakerBoost} 
                        />
                        <div className="flex justify-center mt-8">
                             <button 
                                onClick={handleReset}
                                className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold text-gray-500 hover:text-black hover:bg-gray-50 transition-all"
                            >
                                <RotateCcw className="w-3.5 h-3.5" />
                                Reset to defaults
                            </button>
                        </div>
                    </div>

                  </div>
              )}

              {/* TAB: HISTORY */}
              {activeTab === 'history' && (
                  <div className="flex flex-col h-full animate-in slide-in-from-right-4 duration-300">
                     <div className="p-4 border-b border-gray-100 sticky top-0 bg-white z-10">
                        <div className="relative">
                            <input 
                                type="text" 
                                placeholder="Search history..." 
                                className="w-full pl-3 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-gray-400 transition-colors"
                            />
                        </div>
                     </div>

                     <div className="flex-1 overflow-y-auto p-4 space-y-3">
                        {history.map((item) => (
                            <div 
                                key={item.id} 
                                className={`group flex flex-col gap-2 p-3 rounded-xl cursor-pointer transition-all border ${
                                    currentTrack?.id === item.id ? 'bg-gray-50 border-gray-200 shadow-sm' : 'bg-transparent border-transparent hover:bg-gray-50/50'
                                }`}
                                onClick={() => { setCurrentTrack(item); setIsPlaying(true); setProgress(0); }}
                            >
                                <div className="text-sm text-gray-800 leading-relaxed font-medium line-clamp-2">
                                    {item.text}
                                </div>
                                <div className="flex items-center justify-between mt-1">
                                    <div className="flex items-center gap-2 text-xs text-gray-400">
                                        <span className="font-semibold text-gray-600">{item.voiceName}</span>
                                        <span className="text-gray-300">•</span>
                                        <span>{item.timestamp}</span>
                                        <span className="text-gray-300">•</span>
                                        <span className="font-mono bg-gray-100 px-1.5 py-0.5 rounded text-[10px] text-gray-500">{item.duration}</span>
                                    </div>
                                    <button className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-white hover:shadow-sm rounded-md text-gray-400 hover:text-red-500 transition-all border border-transparent hover:border-gray-100">
                                        <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>
                        ))}
                     </div>
                  </div>
              )}

            </div>
        </div>

      </div>

      {/* 
          FULL WIDTH STICKY MEDIA PLAYER
          Positioned absolute at the bottom to overlay both the Editor and Sidebar
      */}
      <AnimatePresence>
          {currentTrack && (
              <motion.div 
                  initial={{ y: 100 }}
                  animate={{ y: 0 }}
                  exit={{ y: 100 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  className="absolute bottom-0 left-0 right-0 h-[84px] bg-white border-t border-gray-200 z-50 flex items-center shadow-[0_-8px_30px_rgba(0,0,0,0.06)]"
              >
                  <div className="w-full max-w-[1920px] mx-auto px-8 flex items-center justify-between gap-8">
                      
                      {/* 1. Track Info (Left) */}
                      <div className="flex items-center gap-4 w-[280px] min-w-0">
                          <div className="w-11 h-11 rounded-full overflow-hidden shrink-0 border border-gray-100 shadow-sm ring-2 ring-white">
                              {/* Use the new shader logic */}
                              <ShaderAvatar type="midnight" /> 
                          </div>
                          <div className="min-w-0 flex flex-col justify-center">
                              <div className="font-bold text-sm text-gray-900 truncate">{currentTrack.text}</div>
                              <div className="text-xs text-gray-500 truncate flex items-center gap-1.5 mt-0.5">
                                  {currentTrack.voiceName} 
                                  <span className="w-1 h-1 bg-gray-300 rounded-full"></span> 
                                  Just now
                              </div>
                          </div>
                      </div>

                      {/* 2. Controls & Scrubber (Center) - Stretches */}
                      <div className="flex-1 max-w-2xl flex flex-col items-center justify-center gap-1.5">
                          {/* Playback Controls Row */}
                          <div className="flex items-center gap-6">
                              <button 
                                  className="text-gray-400 hover:text-black transition-colors"
                                  onClick={() => setProgress(p => Math.max(0, p - 10))}
                                  title="-10s"
                              >
                                  <div className="relative group">
                                     <RotateCcw className="w-5 h-5 group-hover:scale-110 transition-transform" strokeWidth={1.5} />
                                     <span className="absolute -top-1 -right-2 text-[8px] font-bold">10</span>
                                  </div>
                              </button>

                              <button 
                                  onClick={() => setIsPlaying(!isPlaying)}
                                  className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-lg shadow-black/20"
                              >
                                  {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
                              </button>

                              <button 
                                  className="text-gray-400 hover:text-black transition-colors"
                                  onClick={() => setProgress(p => Math.min(100, p + 10))}
                                  title="+10s"
                              >
                                  <div className="relative group">
                                     <RotateCw className="w-5 h-5 group-hover:scale-110 transition-transform" strokeWidth={1.5} />
                                     <span className="absolute -top-1 -right-2 text-[8px] font-bold">10</span>
                                  </div>
                              </button>
                          </div>

                          {/* Scrubber Bar Row */}
                          <div className="w-full flex items-center gap-3">
                              <span className="text-[10px] font-bold text-gray-400 w-8 text-right font-mono">0:00</span>
                              <div className="flex-1 relative h-4 flex items-center group cursor-pointer">
                                  <input 
                                      type="range" 
                                      min="0" 
                                      max="100" 
                                      value={progress}
                                      onChange={(e) => setProgress(Number(e.target.value))}
                                      className="absolute w-full h-full opacity-0 z-20 cursor-pointer"
                                  />
                                  {/* Track Background */}
                                  <div className="w-full h-1 bg-gray-100 rounded-full overflow-hidden relative">
                                      <motion.div 
                                          className="h-full bg-gray-900 rounded-full"
                                          style={{ width: `${progress}%` }}
                                      />
                                  </div>
                                  {/* Handle */}
                                  <motion.div 
                                      className="absolute w-3 h-3 bg-black rounded-full shadow-md pointer-events-none z-10 opacity-0 group-hover:opacity-100 transition-opacity"
                                      style={{ left: `${progress}%`, marginLeft: '-6px' }}
                                  />
                              </div>
                              <span className="text-[10px] font-bold text-gray-400 w-8 font-mono">{currentTrack.duration}</span>
                          </div>
                      </div>

                      {/* 3. Actions (Right) */}
                      <div className="flex items-center justify-end gap-1 w-[280px]">
                          {/* Volume Control */}
                          <div className="flex items-center gap-3 pr-6 border-r border-gray-100 mr-4 group">
                             <Volume2 className="w-4 h-4 text-gray-400 group-hover:text-gray-600 transition-colors" />
                             <div className="w-20 h-4 relative flex items-center cursor-pointer">
                                <input 
                                    type="range" 
                                    min="0"
                                    max="100"
                                    value={volume}
                                    onChange={(e) => setVolume(Number(e.target.value))}
                                    className="absolute w-full h-full opacity-0 z-10 cursor-pointer"
                                />
                                <div className="w-full h-1 bg-gray-100 rounded-full overflow-hidden">
                                    <div className="h-full bg-gray-300 group-hover:bg-gray-500 transition-colors rounded-full" style={{ width: `${volume}%` }}></div>
                                </div>
                             </div>
                          </div>
                          
                          <button className="p-2 text-gray-400 hover:text-black hover:bg-gray-50 rounded-lg transition-all" title="Share">
                              <Share2 className="w-4.5 h-4.5" />
                          </button>
                          <button className="p-2 text-gray-400 hover:text-black hover:bg-gray-50 rounded-lg transition-all" title="Download">
                              <Download className="w-4.5 h-4.5" />
                          </button>
                          <button 
                              className="p-2 text-gray-400 hover:text-black hover:bg-gray-50 rounded-lg transition-all ml-2"
                              onClick={() => setCurrentTrack(null)}
                              title="Close Player"
                          >
                              <ChevronDown className="w-5 h-5" />
                          </button>
                      </div>
                  </div>
              </motion.div>
          )}
      </AnimatePresence>

    </div>
  );
};
