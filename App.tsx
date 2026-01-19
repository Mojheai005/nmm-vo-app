import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { LandingPage } from './components/views/LandingPage';
import { Dashboard } from './components/views/Dashboard';
import { TextToSpeech } from './components/views/TextToSpeech';
import { VoiceLibrary } from './components/views/VoiceLibrary';
import { Profile } from './components/views/Profile';
import { MessageSquare, Bell } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState('landing');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setView('dashboard');
  };

  const renderView = () => {
    switch (view) {
      case 'dashboard':
        return <Dashboard />;
      case 'tts':
        return <TextToSpeech />;
      case 'library':
        return <VoiceLibrary />;
      case 'profile':
        return <Profile />;
      default:
        return <Dashboard />;
    }
  };

  if (!isLoggedIn) {
    return <LandingPage onLogin={handleLogin} />;
  }

  return (
    <div className="flex w-full h-screen bg-white font-sans text-gray-900">
      <Sidebar currentView={view} onNavigate={setView} />
      
      <div className="flex-1 flex flex-col h-screen overflow-hidden bg-white">
        {/* Top Header */}
        <header className="h-16 border-b border-gray-100 flex items-center justify-between px-6 bg-white shrink-0 z-20">
          <div className="flex items-center gap-4 text-sm">
             <button onClick={() => setView('dashboard')} className="p-1.5 hover:bg-gray-100 rounded-md transition-colors text-gray-400 hover:text-gray-900">
                 <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
             </button>
             <div className="flex items-center gap-2 text-gray-500">
                <span className="hover:text-black cursor-pointer" onClick={() => setView('dashboard')}>
                    {view === 'dashboard' ? 'Home' : view === 'profile' ? 'My Account' : 'Workspace'}
                </span>
                {view !== 'dashboard' && view !== 'profile' && (
                  <>
                   <span className="text-gray-300">/</span>
                   <span className="font-medium text-gray-900 capitalize">{view === 'tts' ? 'Text to Speech' : view === 'library' ? 'Voices' : view}</span>
                  </>
                )}
             </div>
          </div>
          
          <div className="flex items-center gap-3">
             <button className="hidden md:block px-3 py-1.5 border border-gray-200 rounded-lg text-xs font-medium hover:bg-gray-50 text-gray-600 transition-colors">Feedback</button>
             <button className="hidden md:block px-3 py-1.5 border border-gray-200 rounded-lg text-xs font-medium hover:bg-gray-50 text-gray-600 transition-colors">Docs</button>
             <button className="flex items-center gap-2 px-3 py-1.5 border border-gray-200 rounded-lg text-xs font-medium hover:bg-gray-50 text-gray-600 transition-colors">
                <MessageSquare className="w-3.5 h-3.5" />
                Talk to AI
             </button>
             <div className="h-6 w-px bg-gray-200 mx-1"></div>
             <button className="p-2 hover:bg-gray-100 rounded-full text-gray-500 relative transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
             </button>
             <button onClick={() => setView('profile')} className="w-8 h-8 bg-gradient-to-tr from-green-700 to-green-600 rounded-full flex items-center justify-center text-white text-xs font-bold ring-2 ring-transparent hover:ring-gray-200 transition-all">
                U
             </button>
          </div>
        </header>

        {/* Main Content Area - Enabled scrolling here */}
        <main className="flex-1 overflow-y-auto relative bg-white">
          {renderView()}
        </main>
      </div>
    </div>
  );
};

export default App;