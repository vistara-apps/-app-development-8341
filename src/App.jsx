import React, { useState, useEffect } from 'react'
import AppShell from './components/AppShell'
import MoodSelector from './components/MoodSelector'
import AudioPlayer from './components/AudioPlayer'
import JournalEntryForm from './components/JournalEntryForm'
import AIService from './services/AIService'

function App() {
  const [currentView, setCurrentView] = useState('mood')
  const [userProfile, setUserProfile] = useState({
    userId: 'user_001',
    username: 'Music Lover',
    subscriptionTier: 'free',
    listeningHistory: [],
    moodJournalEntries: []
  })
  const [currentMix, setCurrentMix] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [selectedMood, setSelectedMood] = useState(null)

  const handleMoodSelection = async (moodData) => {
    setSelectedMood(moodData)
    
    // Generate AI-curated mix based on mood
    try {
      const mix = await AIService.generateAdaptiveMix(moodData, userProfile)
      setCurrentMix(mix)
      setCurrentView('player')
    } catch (error) {
      console.error('Failed to generate mix:', error)
      // Fallback to demo mix
      setCurrentMix({
        mixId: 'demo_001',
        title: `${moodData.mood} Vibes`,
        description: `Perfect soundscape for ${moodData.activity}`,
        tracks: [
          { id: 1, title: 'Ambient Flow', artist: 'Sonic Waves', duration: 240 },
          { id: 2, title: 'Gentle Breeze', artist: 'Nature Sounds', duration: 180 },
          { id: 3, title: 'Peaceful Mind', artist: 'Meditation Masters', duration: 300 }
        ],
        gradient: moodData.gradient
      })
      setCurrentView('player')
    }
  }

  const handleJournalEntry = (entry) => {
    const newEntry = {
      ...entry,
      entryId: Date.now(),
      userId: userProfile.userId,
      timestamp: new Date().toISOString(),
      associatedMixId: currentMix?.mixId
    }
    
    setUserProfile(prev => ({
      ...prev,
      moodJournalEntries: [...prev.moodJournalEntries, newEntry]
    }))
    
    setCurrentView('mood')
  }

  return (
    <div className="min-h-screen gradient-bg">
      <AppShell 
        currentView={currentView} 
        onViewChange={setCurrentView}
        userProfile={userProfile}
      >
        {currentView === 'mood' && (
          <MoodSelector onMoodSelect={handleMoodSelection} />
        )}
        
        {currentView === 'player' && currentMix && (
          <AudioPlayer 
            mix={currentMix}
            isPlaying={isPlaying}
            onPlayToggle={() => setIsPlaying(!isPlaying)}
            onNext={() => console.log('Next track')}
            onPrevious={() => console.log('Previous track')}
          />
        )}
        
        {currentView === 'journal' && (
          <JournalEntryForm 
            onSubmit={handleJournalEntry}
            currentMood={selectedMood}
            previousEntries={userProfile.moodJournalEntries}
          />
        )}
      </AppShell>
    </div>
  )
}

export default App