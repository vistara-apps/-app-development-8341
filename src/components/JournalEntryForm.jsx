import React, { useState } from 'react'
import { Calendar, MapPin, Clock, Smile, Save } from 'lucide-react'

const JournalEntryForm = ({ onSubmit, currentMood, previousEntries }) => {
  const [mood, setMood] = useState(currentMood?.mood || '')
  const [activity, setActivity] = useState(currentMood?.activity || '')
  const [location, setLocation] = useState(currentMood?.environment || '')
  const [notes, setNotes] = useState('')
  const [rating, setRating] = useState(5)

  const moodEmojis = {
    'Calm': '😌',
    'Energetic': '⚡',
    'Focus': '🎯',
    'Happy': '😊',
    'Chill': '🌿',
    'Romantic': '💝'
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const entry = {
      mood,
      activity,
      location,
      notes,
      rating
    }
    
    onSubmit(entry)
  }

  return (
    <div className="max-w-md mx-auto space-y-6">
      {/* Header */}
      <div className="text-center py-4">
        <h2 className="text-2xl font-bold mb-2">Journal Your Vibe</h2>
        <p className="text-white/70 text-sm">How did this soundscape make you feel?</p>
      </div>

      {/* Current Session Summary */}
      {currentMood && (
        <div className="glass-effect rounded-xl p-4 mb-6">
          <h3 className="font-semibold mb-3 flex items-center">
            <Smile size={18} className="mr-2" />
            Current Session
          </h3>
          <div className="flex items-center space-x-4 text-sm">
            <span className="flex items-center">
              {moodEmojis[currentMood.mood]} {currentMood.mood}
            </span>
            <span className="text-white/60">•</span>
            <span className="text-white/80">{currentMood.activity}</span>
            {currentMood.environment && (
              <>
                <span className="text-white/60">•</span>
                <span className="text-white/80">{currentMood.environment}</span>
              </>
            )}
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Mood Input */}
        <div>
          <label className="block text-sm font-medium mb-3 flex items-center">
            <Smile size={16} className="mr-2" />
            How are you feeling now?
          </label>
          <input
            type="text"
            value={mood}
            onChange={(e) => setMood(e.target.value)}
            placeholder="Describe your current mood..."
            className="w-full p-3 rounded-lg bg-surface border border-white/10 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-accent"
            required
          />
        </div>

        {/* Activity Input */}
        <div>
          <label className="block text-sm font-medium mb-3 flex items-center">
            <Clock size={16} className="mr-2" />
            What were you doing?
          </label>
          <input
            type="text"
            value={activity}
            onChange={(e) => setActivity(e.target.value)}
            placeholder="e.g., Working, Reading, Relaxing..."
            className="w-full p-3 rounded-lg bg-surface border border-white/10 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-accent"
            required
          />
        </div>

        {/* Location Input */}
        <div>
          <label className="block text-sm font-medium mb-3 flex items-center">
            <MapPin size={16} className="mr-2" />
            Where were you?
          </label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g., Home, Office, Coffee Shop..."
            className="w-full p-3 rounded-lg bg-surface border border-white/10 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>

        {/* Rating */}
        <div>
          <label className="block text-sm font-medium mb-3">
            How well did the soundscape match your needs?
          </label>
          <div className="flex space-x-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                className={`text-2xl transition-colors ${
                  star <= rating ? 'text-yellow-400' : 'text-white/30'
                }`}
              >
                ⭐
              </button>
            ))}
          </div>
          <p className="text-xs text-white/60 mt-1">
            {rating === 1 && "Didn't match at all"}
            {rating === 2 && "Somewhat off"}
            {rating === 3 && "Okay match"}
            {rating === 4 && "Good match"}
            {rating === 5 && "Perfect match!"}
          </p>
        </div>

        {/* Notes */}
        <div>
          <label className="block text-sm font-medium mb-3">
            Additional notes (optional)
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="How did the music make you feel? Any specific tracks you loved?"
            rows={4}
            className="w-full p-3 rounded-lg bg-surface border border-white/10 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-accent resize-none"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full py-4 bg-gradient-to-r from-accent to-primary text-white font-semibold rounded-xl hover:scale-105 transition-transform duration-200 flex items-center justify-center space-x-2"
        >
          <Save size={18} />
          <span>Save Journal Entry</span>
        </button>
      </form>

      {/* Previous Entries Preview */}
      {previousEntries && previousEntries.length > 0 && (
        <div className="mt-8">
          <h3 className="font-semibold mb-4 flex items-center">
            <Calendar size={16} className="mr-2" />
            Recent Entries ({previousEntries.length})
          </h3>
          <div className="space-y-2">
            {previousEntries.slice(-3).map((entry, index) => (
              <div key={entry.entryId || index} className="glass-effect rounded-lg p-3">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-medium text-sm">{entry.mood}</p>
                    <p className="text-xs text-white/60">{entry.activity}</p>
                  </div>
                  <div className="flex text-yellow-400 text-xs">
                    {'⭐'.repeat(entry.rating)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default JournalEntryForm