import React from 'react';
import { Mic, BookOpen, Image as ImageIcon, Smile, Music, Video, ArrowRight, Play, Plus } from 'lucide-react';
import { ShaderAvatar, ShaderType } from '../ui/ShaderAvatar';

export const Dashboard: React.FC = () => {
  return (
    <div className="p-8 max-w-7xl mx-auto pb-20">
      {/* Header Banner */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Good evening</h1>
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-500">Have a question?</span>
          <button className="flex items-center gap-2 px-4 py-2 border rounded-full hover:bg-gray-50 transition-colors">
            <div className="w-5 h-5 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500"></div>
            <span className="text-sm font-medium">Talk to AI</span>
          </button>
        </div>
      </div>

      {/* Tool Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-12">
        {[
          { icon: Mic, label: 'Instant speech', color: 'bg-blue-100 text-blue-600', subIcon: 'waveform' },
          { icon: BookOpen, label: 'Audiobook', color: 'bg-red-100 text-red-600', subIcon: 'book' },
          { icon: ImageIcon, label: 'Image & Video', color: 'bg-green-100 text-green-600', subIcon: 'image' },
          { icon: Smile, label: 'ElevenLabs Agents', color: 'bg-purple-100 text-purple-600', subIcon: 'sparkles' },
          { icon: Music, label: 'Music', color: 'bg-orange-100 text-orange-600', subIcon: 'music' },
        ].slice(0, 5).map((tool, i) => (
          <div key={i} className="group relative bg-gray-50 hover:bg-white border border-transparent hover:border-gray-200 hover:shadow-lg transition-all rounded-3xl p-6 h-48 flex flex-col items-center justify-center cursor-pointer">
            <div className={`w-14 h-14 rounded-2xl ${tool.color} flex items-center justify-center mb-4 transition-transform group-hover:scale-110`}>
              <tool.icon className="w-7 h-7" />
            </div>
            <span className="font-medium text-gray-900 text-center">{tool.label}</span>
          </div>
        ))}
         <div className="group relative bg-gray-50 hover:bg-white border border-transparent hover:border-gray-200 hover:shadow-lg transition-all rounded-3xl p-6 h-48 flex flex-col items-center justify-center cursor-pointer">
            <div className={`w-14 h-14 rounded-2xl bg-teal-100 text-teal-600 flex items-center justify-center mb-4 transition-transform group-hover:scale-110`}>
              <Video className="w-7 h-7" />
            </div>
            <span className="font-medium text-gray-900 text-center">Dubbed video</span>
          </div>
      </div>

      {/* Latest from library */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Latest from the library</h2>
        <div className="space-y-4">
          {[
            { 
              name: 'Sara - Professional, Clear', 
              desc: 'Saira - Young Casual Voice - Saira is a pen name...',
              shader: 'fluid'
            },
            { 
              name: 'Faiq - Standard, Clear', 
              desc: 'Faiq - Standard Hindi - A 25 Year Old Male Voice...',
              shader: 'neon'
            },
            { 
              name: 'Aakash Aryan - Calm', 
              desc: 'Aakash Aryan - Conversational Voice - Pleasant Hindi...',
              shader: 'orb'
            },
          ].map((voice, i) => (
            <div key={i} className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer group border border-transparent hover:border-gray-100">
              <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 relative border border-gray-100">
                <ShaderAvatar type={voice.shader as ShaderType} />
                <div className="absolute -bottom-0 -right-0 bg-yellow-400 rounded-full p-0.5 border-2 border-white">
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                  {voice.name}
                </h3>
                <p className="text-gray-500 text-sm mt-1">{voice.desc}</p>
              </div>
              <button className="opacity-0 group-hover:opacity-100 p-2 hover:bg-gray-200 rounded-full transition-all">
                <ArrowRight className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Create or clone section */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-6">Create or clone a voice</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gray-50 hover:bg-gray-100 transition-colors rounded-2xl p-6 flex items-center gap-6 cursor-pointer border border-transparent hover:border-gray-200">
            <div className="w-16 h-16 bg-red-100 text-red-500 rounded-2xl flex items-center justify-center">
               <Mic className="w-8 h-8" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Voice Design</h3>
              <p className="text-gray-500 text-sm">Design an entirely new voice from a text prompt</p>
            </div>
          </div>

          <div className="bg-gray-50 hover:bg-gray-100 transition-colors rounded-2xl p-6 flex items-center gap-6 cursor-pointer border border-transparent hover:border-gray-200">
            <div className="w-16 h-16 bg-green-100 text-green-500 rounded-2xl flex items-center justify-center">
               <Plus className="w-8 h-8" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Clone your Voice</h3>
              <p className="text-gray-500 text-sm">Create a realistic digital clone of your voice</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};