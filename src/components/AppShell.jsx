import React from 'react'
import { Home, Music, BookOpen, Users, Settings } from 'lucide-react'

const AppShell = ({ children, currentView, onViewChange, userProfile }) => {
  const navItems = [
    { id: 'mood', icon: Home, label: 'Mood' },
    { id: 'player', icon: Music, label: 'Player' },
    { id: 'journal', icon: BookOpen, label: 'Journal' },
    { id: 'rooms', icon: Users, label: 'Rooms' },
    { id: 'settings', icon: Settings, label: 'Settings' }
  ]

  return (
    <div className="max-w-md mx-auto min-h-screen flex flex-col relative">
      {/* Header */}
      <header className="flex items-center justify-between p-4 sm:p-6">
        <div>
          <h1 className="text-lg sm:text-xl font-bold text-white">VibeCanvas</h1>
          <p className="text-xs sm:text-sm text-white/70">Your Sonic Moodboard</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-gradient-to-r from-primary to-accent"></div>
          <span className="text-xs sm:text-sm text-white/80 hidden sm:block">{userProfile.username}</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-4 sm:px-6 pb-20">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-surface/90 backdrop-blur-md border-t border-white/10">
        <div className="flex justify-around py-2 sm:py-3">
          {navItems.map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => onViewChange(id)}
              className={`flex flex-col items-center p-2 rounded-lg transition-all duration-200 ${
                currentView === id 
                  ? 'text-accent scale-110' 
                  : 'text-white/60 hover:text-white/80'
              }`}
            >
              <Icon size={18} className="sm:w-5 sm:h-5" />
              <span className="text-xs mt-1">{label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  )
}

export default AppShell