import React, { useState } from 'react';
import { X, Check } from 'lucide-react';

interface VoiceFiltersProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: (filters: any) => void;
}

export const VoiceFilters: React.FC<VoiceFiltersProps> = ({ isOpen, onClose, onApply }) => {
  if (!isOpen) return null;

  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedGender, setSelectedGender] = useState<string>('Any');
  const [selectedAge, setSelectedAge] = useState<string>('Any');
  const [selectedQuality, setSelectedQuality] = useState<string>('Any');

  const categories = [
    "Narrative & Story", "Conversational", "Characters & Animation", "Social Media", 
    "Entertainment & TV", "Advertisement", "Informative & Educational"
  ];

  const toggleCategory = (cat: string) => {
    if (selectedCategories.includes(cat)) {
      setSelectedCategories(selectedCategories.filter(c => c !== cat));
    } else {
      setSelectedCategories([...selectedCategories, cat]);
    }
  };

  const handleApply = () => {
    onApply({
        categories: selectedCategories,
        gender: selectedGender,
        age: selectedAge,
        quality: selectedQuality
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
             <div className="p-2 bg-gray-100 rounded-lg">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 4h18M3 8h18M3 12h18M3 16h18M3 20h18"/></svg>
             </div>
             <h2 className="text-xl font-bold text-gray-900">Voice Filters</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <X className="w-6 h-6 text-gray-500" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-8 space-y-8">
          
          {/* Row 1: Language & Accent */}
          <div className="grid grid-cols-2 gap-6">
            <div>
               <label className="block text-sm font-semibold text-gray-900 mb-2">Languages</label>
               <select className="w-full p-3 bg-white border border-gray-200 rounded-xl text-gray-500 focus:outline-none focus:ring-2 focus:ring-black/5 hover:border-gray-300 transition-colors">
                  <option>Choose languages</option>
                  <option>English</option>
                  <option>Hindi</option>
                  <option>Spanish</option>
               </select>
            </div>
            <div>
               <label className="block text-sm font-semibold text-gray-900 mb-2">Accent</label>
               <select className="w-full p-3 bg-white border border-gray-200 rounded-xl text-gray-500 focus:outline-none focus:ring-2 focus:ring-black/5 hover:border-gray-300 transition-colors">
                  <option>Choose accent</option>
                  <option>American</option>
                  <option>British</option>
                  <option>Indian</option>
               </select>
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-3">Category</label>
            <div className="flex flex-wrap gap-3">
              {categories.map(cat => {
                const isSelected = selectedCategories.includes(cat);
                return (
                    <button 
                        key={cat} 
                        onClick={() => toggleCategory(cat)}
                        className={`px-4 py-2 rounded-full border text-sm font-medium transition-all ${
                            isSelected 
                            ? 'bg-black text-white border-black shadow-md' 
                            : 'bg-white border-gray-200 text-gray-700 hover:border-gray-900 hover:bg-gray-50'
                        }`}
                    >
                    {cat}
                    </button>
                );
              })}
            </div>
          </div>

          {/* Quality */}
          <div>
             <label className="block text-sm font-semibold text-gray-900 mb-3">Quality</label>
             <div className="flex bg-gray-50 p-1 rounded-xl border border-gray-200">
                {['Any', 'High-Quality'].map(opt => (
                     <button 
                        key={opt}
                        onClick={() => setSelectedQuality(opt)}
                        className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                            selectedQuality === opt ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-900'
                        }`}
                     >
                        {opt}
                     </button>
                ))}
             </div>
          </div>

          {/* Gender */}
          <div>
             <label className="block text-sm font-semibold text-gray-900 mb-3">Gender</label>
             <div className="flex bg-gray-50 p-1 rounded-xl border border-gray-200">
                {['Any', 'Male', 'Female', 'Neutral'].map(opt => (
                     <button 
                        key={opt}
                        onClick={() => setSelectedGender(opt)}
                        className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                            selectedGender === opt ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-900'
                        }`}
                     >
                        {opt}
                     </button>
                ))}
             </div>
          </div>

           {/* Age */}
          <div>
             <label className="block text-sm font-semibold text-gray-900 mb-3">Age</label>
             <div className="flex bg-gray-50 p-1 rounded-xl border border-gray-200">
                {['Any', 'Young', 'Middle Aged', 'Old'].map(opt => (
                     <button 
                        key={opt}
                        onClick={() => setSelectedAge(opt)}
                        className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                            selectedAge === opt ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-900'
                        }`}
                     >
                        {opt}
                     </button>
                ))}
             </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-100 flex justify-end gap-3 bg-white">
           <button onClick={() => {
                setSelectedCategories([]);
                setSelectedGender('Any');
                setSelectedAge('Any');
                setSelectedQuality('Any');
           }} className="px-6 py-3 rounded-full border border-gray-200 text-sm font-semibold hover:bg-gray-50 transition-colors">
             Reset all
           </button>
           <button onClick={handleApply} className="px-8 py-3 rounded-full bg-black text-white text-sm font-semibold hover:bg-gray-800 hover:scale-105 active:scale-95 transition-all shadow-lg">
             Apply filters
           </button>
        </div>
      </div>
    </div>
  );
};