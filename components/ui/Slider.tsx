import React from 'react';

interface SliderProps {
  label: string;
  value: number;
  onChange: (val: number) => void;
  min?: number;
  max?: number;
  leftLabel?: string;
  rightLabel?: string;
}

export const Slider: React.FC<SliderProps> = ({ 
  label, 
  value, 
  onChange, 
  min = 0, 
  max = 100,
  leftLabel,
  rightLabel
}) => {
  return (
    <div className="mb-0">
      <div className="flex justify-between mb-3">
        <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">{label}</label>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-1.5 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-black hover:accent-gray-800"
      />
      <div className="flex justify-between mt-2">
        <span className="text-[10px] font-medium text-gray-400">{leftLabel}</span>
        <span className="text-[10px] font-medium text-gray-400">{rightLabel}</span>
      </div>
    </div>
  );
};
