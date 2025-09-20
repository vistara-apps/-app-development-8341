import React, { useState, useEffect } from 'react'
import { Play, Pause, SkipForward, SkipBack, Heart, Share2, MoreVertical } from 'lucide-react'

const AudioPlayer = ({ mix, isPlaying, onPlayToggle, onNext, onPrevious }) => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0)
  const [progress, setProgress] = useState(0)
  const [isLiked, setIsLiked] = useState(false)

  const currentTrack = mix.tracks[currentTrackIndex]

  // Simulate progress animation
  useEffect(() => {
    let interval
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            // Auto advance to next track
            if (currentTrackIndex < mix.tracks.length - 1) {
              setCurrentTrackIndex(prev => prev + 1)
              return 0
            }
            return 100
          }
          return prev + (100 / currentTrack.duration)
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isPlaying, currentTrack, currentTrackIndex, mix.tracks.length])

  const handleNext = () => {
    if (currentTrackIndex < mix.tracks.length - 1) {
      setCurrentTrackIndex(prev => prev + 1)
      setProgress(0)
    }
  }

  const handlePrevious = () => {
    if (currentTrackIndex > 0) {
      setCurrentTrackIndex(prev => prev - 1)
      setProgress(0)
    }
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="flex flex-col h-full max-w-sm mx-auto">
      {/* Album Art Section */}
      <div className="flex-1 flex items-center justify-center py-8 sm:py-12">
        <div className="relative">
          {/* Main Circle */}
          <div className={`w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-gradient-to-br ${mix.gradient} shadow-2xl relative overflow-hidden`}>
            {/* Animated Waves */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex space-x-1">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className={`w-1 bg-white/60 rounded-full ${
                      isPlaying ? 'animate-wave' : ''
                    }`}
                    style={{
                      height: isPlaying ? '40px' : '20px',
                      animationDelay: `${i * 0.1}s`
                    }}
                  />
                ))}
              </div>
            </div>
            
            {/* Progress Ring */}
            <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="48"
                fill="none"
                stroke="rgba(255,255,255,0.2)"
                strokeWidth="0.5"
              />
              <circle
                cx="50"
                cy="50"
                r="48"
                fill="none"
                stroke="rgba(255,255,255,0.8)"
                strokeWidth="1"
                strokeLinecap="round"
                strokeDasharray={`${progress * 3.02} 302`}
                className="transition-all duration-1000"
              />
            </svg>
          </div>
          
          {/* Floating Play Button */}
          <button
            onClick={onPlayToggle}
            className="absolute bottom-4 right-4 w-14 h-14 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-200"
          >
            {isPlaying ? (
              <Pause size={24} className="text-black" />
            ) : (
              <Play size={24} className="text-black ml-1" />
            )}
          </button>
        </div>
      </div>

      {/* Track Info */}
      <div className="text-center mb-6">
        <h2 className="text-xl sm:text-2xl font-bold mb-2">{mix.title}</h2>
        <p className="text-white/70 text-sm sm:text-base mb-1">{currentTrack.title}</p>
        <p className="text-white/50 text-xs sm:text-sm">{currentTrack.artist}</p>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between text-xs text-white/60 mb-2">
          <span>{formatTime((currentTrack.duration * progress) / 100)}</span>
          <span>{formatTime(currentTrack.duration)}</span>
        </div>
        <div className="h-1 bg-white/20 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-accent to-primary transition-all duration-1000"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center space-x-6 mb-6">
        <button
          onClick={handlePrevious}
          disabled={currentTrackIndex === 0}
          className="p-2 text-white/60 hover:text-white disabled:opacity-30 transition-colors"
        >
          <SkipBack size={24} />
        </button>
        
        <button
          onClick={onPlayToggle}
          className="w-16 h-16 bg-gradient-to-r from-accent to-primary rounded-full flex items-center justify-center hover:scale-105 transition-transform duration-200 shadow-lg"
        >
          {isPlaying ? (
            <Pause size={28} className="text-white" />
          ) : (
            <Play size={28} className="text-white ml-1" />
          )}
        </button>
        
        <button
          onClick={handleNext}
          disabled={currentTrackIndex === mix.tracks.length - 1}
          className="p-2 text-white/60 hover:text-white disabled:opacity-30 transition-colors"
        >
          <SkipForward size={24} />
        </button>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-center space-x-8 mb-4">
        <button
          onClick={() => setIsLiked(!isLiked)}
          className={`p-2 transition-colors ${
            isLiked ? 'text-red-400' : 'text-white/60 hover:text-white'
          }`}
        >
          <Heart size={20} fill={isLiked ? 'currentColor' : 'none'} />
        </button>
        
        <button className="p-2 text-white/60 hover:text-white transition-colors">
          <Share2 size={20} />
        </button>
        
        <button className="p-2 text-white/60 hover:text-white transition-colors">
          <MoreVertical size={20} />
        </button>
      </div>

      {/* Track List Preview */}
      <div className="text-center">
        <p className="text-xs text-white/50">
          Track {currentTrackIndex + 1} of {mix.tracks.length}
        </p>
      </div>
    </div>
  )
}

export default AudioPlayer