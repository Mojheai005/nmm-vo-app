import React, { useState } from 'react';
import { Search, Filter, Play, CheckCircle2, Share2, Plus, X } from 'lucide-react';
import { VoiceFilters } from '../modals/VoiceFilters';
import { ShaderAvatar, ShaderType } from '../ui/ShaderAvatar';

interface VoiceCardProps {
  name: string;
  category: string;
  tags: string[];
  usage: string;
  time: string;
  avatarType: ShaderType;
}

const VoiceCard: React.FC<VoiceCardProps> = ({ name, category, tags, usage, time, avatarType }) => (
  <div className="bg-white rounded-2xl p-5 border border-gray-100 hover:border-gray-300 hover:shadow-lg transition-all cursor-pointer group flex flex-col h-full">
    <div className="flex justify-between items-start mb-4">
      <div className="w-16 h-16 relative">
          <div className="w-full h-full rounded-full ring-4 ring-white shadow-lg overflow-hidden relative z-10">
            <ShaderAvatar type={avatarType} />
          </div>
         <div className="absolute -bottom-1 -right-1 bg-black text-white rounded-full p-1 border-2 border-white z-20">
            <CheckCircle2 className="w-3 h-3" />
         </div>
      </div>
      <button className="p-2.5 bg-white border border-gray-100 hover:border-gray-300 rounded-full transition-all shadow-sm hover:shadow-md group-hover:scale-105">
        <Play className="w-4 h-4 text-gray-900 fill-current ml-0.5" />
      </button>
    </div>
    
    <h3 className="font-bold text-gray-900 text-lg mb-1 leading-tight">{name}</h3>
    <p className="text-gray-500 text-sm mb-4">{category}</p>
    
    <div className="flex flex-wrap gap-2 mb-6">
      {tags.map((tag, i) => (
        <span key={i} className="px-2 py-1 bg-gray-50 border border-gray-100 rounded-md text-[11px] font-semibold text-gray-600 flex items-center gap-1 uppercase tracking-wide">
           {tag}
        </span>
      ))}
    </div>

    <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
      <div className="text-xs text-gray-400 font-medium">
        <span className="text-gray-900 font-bold">{usage}</span> • {time}
      </div>
      <button className="px-4 py-1.5 rounded-lg border border-gray-200 text-xs font-bold hover:bg-black hover:text-white transition-all bg-white shadow-sm">
        Add to Lab
      </button>
    </div>
  </div>
);

const ALL_VOICES: VoiceCardProps[] = [
  { name: "Bunty - Punchy, Crisp", category: "Social Media", tags: ['Hindi', 'Energetic'], avatarType: 'neon', usage: "212.1K", time: "2y" },
  { name: "Raju - Clear, Natural", category: "Conversational", tags: ['Hindi', 'Male'], avatarType: 'fluid', usage: "156K", time: "1y" },
  { name: "Ranbir - Calm, Steady", category: "Conversational", tags: ['Hindi', 'Deep'], avatarType: 'chrome', usage: "89K", time: "3mo" },
  { name: "Viraj - Rich and Soft", category: "Narrative & Story", tags: ['Hindi', 'Soft'], avatarType: 'orb', usage: "45K", time: "1y" },
  { name: "Ruhaan - Clear", category: "Social Media", tags: ['Hindi', 'Young'], avatarType: 'waves', usage: "32K", time: "2y" },
  { name: "Shardul K - Horror", category: "Narrative & Story", tags: ['Hindi', 'Scary'], avatarType: 'chrome', usage: "12K", time: "6mo" },
  { name: "Alice - News Anchor", category: "News", tags: ['English', 'Formal'], avatarType: 'neon', usage: "500K", time: "3y" },
  { name: "Marcus - Epic Trailer", category: "Entertainment", tags: ['English', 'Deep'], avatarType: 'fluid', usage: "1M+", time: "4y" },
];

export const VoiceLibrary: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Explore');

  const filteredVoices = ALL_VOICES.filter(voice => 
    voice.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    voice.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="h-full bg-white">
        
      {/* Filter Modal */}
      <VoiceFilters 
        isOpen={isFilterOpen} 
        onClose={() => setIsFilterOpen(false)}
        onApply={() => setIsFilterOpen(false)}
      />

      <div className="p-8 max-w-[1400px] mx-auto pb-20">
      {/* Header Tabs */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-6">
          <div className="bg-gray-100/80 p-1 rounded-xl flex gap-1">
             {['Explore', 'My Voices', 'Default Voices'].map(tab => (
                 <button 
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === tab ? 'bg-white text-black shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
                 >
                    {tab}
                 </button>
             ))}
          </div>
        </div>
        <div className="text-sm font-semibold text-gray-500 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            3 / 3 slots used
        </div>
      </div>

      {/* Search and Filters Bar */}
      <div className="flex flex-col md:flex-row gap-4 mb-10">
        <div className="flex-1 relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-black transition-colors" />
          <input 
            type="text" 
            placeholder="Search for a voice by name, tag, or language..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-12 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:border-black/20 focus:ring-4 focus:ring-gray-100 transition-all font-medium placeholder:text-gray-400 bg-white shadow-sm"
          />
          {searchTerm && (
              <button onClick={() => setSearchTerm('')} className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-100 rounded-full text-gray-400">
                  <XIcon className="w-4 h-4" />
              </button>
          )}
        </div>
        
        <div className="flex gap-3">
            <button className="flex items-center gap-2 px-5 py-3.5 border border-gray-200 rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all font-bold text-gray-700 bg-white shadow-sm whitespace-nowrap">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
            Trending
            </button>
            <button 
                onClick={() => setIsFilterOpen(true)}
                className="flex items-center gap-2 px-5 py-3.5 border border-gray-200 rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all font-bold text-gray-700 bg-white shadow-sm"
            >
            <Filter className="w-5 h-5" />
            Filters
            </button>
            <button className="flex items-center gap-2 px-6 py-3.5 bg-black text-white rounded-xl hover:bg-gray-800 transition-all font-bold shadow-lg hover:shadow-xl active:scale-95 whitespace-nowrap">
            <Plus className="w-5 h-5" />
            Clone Voice
            </button>
        </div>
      </div>

      {/* Hero Banner in Library */}
      <div className="bg-gradient-to-r from-gray-50 to-white border border-gray-200 rounded-2xl p-8 mb-12 flex items-center justify-between shadow-sm relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-400/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>
        <div className="max-w-lg relative z-10">
           <div className="inline-block px-3 py-1 bg-yellow-100 text-yellow-800 text-xs font-bold rounded-full mb-3 uppercase tracking-wider">Featured</div>
           <h2 className="text-2xl font-bold mb-3 text-gray-900">Legendary voices for your creative projects</h2>
           <p className="text-gray-500 font-medium">Discover voices from professional narrators to famous characters.</p>
        </div>
        <div className="flex items-center gap-6 relative z-10">
           <div className="flex -space-x-4">
              {[1,2,3].map(i => (
                 <div key={i} className="w-14 h-14 rounded-full border-4 border-white shadow-md bg-cover bg-center overflow-hidden">
                    <ShaderAvatar type={i === 1 ? 'neon' : i === 2 ? 'fluid' : 'orb'} />
                 </div>
              ))}
               <div className="w-14 h-14 rounded-full border-4 border-white shadow-md bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-500">+400</div>
           </div>
           <button className="bg-white border border-gray-200 text-black px-6 py-3 rounded-xl text-sm font-bold hover:bg-gray-50 shadow-sm transition-all">View Collection</button>
        </div>
      </div>

      {/* Grid */}
      <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-gray-900">
         Trending voices <span className="text-gray-300 text-lg">›</span>
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pb-20">
        {filteredVoices.map((voice, idx) => (
            // @ts-ignore
            <VoiceCard key={idx} {...voice} />
        ))}
        {filteredVoices.length === 0 && (
            <div className="col-span-full py-20 text-center text-gray-400">
                No voices found matching "{searchTerm}"
            </div>
        )}
      </div>
      </div>
    </div>
  );
};

const XIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);