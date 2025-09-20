import React, { useState } from 'react'
import { MapPin, Clock, Activity } from 'lucide-react'

const MoodSelector = ({ onMoodSelect }) => {
  const [selectedMood, setSelectedMood] = useState('')
  const [selectedActivity, setSelectedActivity] = useState('')
  const [selectedEnvironment, setSelectedEnvironment] = useState('')
  const [selectedTime, setSelectedTime] = useState('')

  const moods = [
    { name: 'Calm', color: 'from-blue-400 to-blue-600', emoji: '😌' },
    { name: 'Energetic', color: 'from-orange-400 to-red-500', emoji: '⚡' },
    { name: 'Focus', color: 'from-purple-400 to-purple-600', emoji: '🎯' },
    { name: 'Happy', color: 'from-yellow-400 to-orange-500', emoji: '😊' },
    { name: 'Chill', color: 'from-green-400 to-teal-500', emoji: '🌿' },
    { name: 'Romantic', color: 'from-pink-400 to-rose-500', emoji: '💝' }
  ]

  const activities = [
    'Working', 'Reading', 'Exercising', 'Cooking', 'Studying', 'Relaxing', 
    'Commuting', 'Sleeping', 'Socializing', 'Creating'
  ]

  const environments = [
    'Home', 'Office', 'Coffee Shop', 'Park', 'Gym', 'Car', 
    'Beach', 'Library', 'Studio', 'Outdoors'
  ]

  const timeOfDay = ['Morning', 'Afternoon', 'Evening', 'Night', 'Late Night']

  const handleSubmit = () => {
    if (selectedMood && selectedActivity) {
      const moodData = {
        mood: selectedMood,
        activity: selectedActivity,
        environment: selectedEnvironment,
        timeOfDay: selectedTime,
        gradient: moods.find(m => m.name === selectedMood)?.color || 'from-blue-400 to-purple-600'
      }
      onMoodSelect(moodData)
    }
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Welcome Message */}
      <div className="text-center py-4 sm:py-6">
        <h2 className="text-2xl sm:text-3xl font-bold mb-2">How are you feeling?</h2>
        <p className="text-white/70 text-sm sm:text-base">Let's create the perfect soundscape for your moment</p>
      </div>

      {/* Mood Selection */}
      <div>
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <span className="mr-2">🎭</span> Mood
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {moods.map((mood) => (
            <button
              key={mood.name}
              onClick={() => setSelectedMood(mood.name)}
              className={`p-4 rounded-xl transition-all duration-300 ${
                selectedMood === mood.name
                  ? 'scale-105 ring-2 ring-white/50'
                  : 'hover:scale-102'
              } bg-gradient-to-br ${mood.color} shadow-lg`}
            >
              <div className="text-2xl mb-2">{mood.emoji}</div>
              <div className="text-white font-medium text-sm">{mood.name}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Activity Selection */}
      <div>
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <Activity size={20} className="mr-2" /> Activity
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {activities.map((activity) => (
            <button
              key={activity}
              onClick={() => setSelectedActivity(activity)}
              className={`p-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                selectedActivity === activity
                  ? 'bg-accent text-black'
                  : 'bg-surface text-white hover:bg-surface/80'
              }`}
            >
              {activity}
            </button>
          ))}
        </div>
      </div>

      {/* Environment Selection */}
      <div>
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <MapPin size={20} className="mr-2" /> Environment
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {environments.map((env) => (
            <button
              key={env}
              onClick={() => setSelectedEnvironment(env)}
              className={`p-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                selectedEnvironment === env
                  ? 'bg-primary text-white'
                  : 'bg-surface text-white hover:bg-surface/80'
              }`}
            >
              {env}
            </button>
          ))}
        </div>
      </div>

      {/* Time of Day */}
      <div>
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <Clock size={20} className="mr-2" /> Time of Day
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {timeOfDay.map((time) => (
            <button
              key={time}
              onClick={() => setSelectedTime(time)}
              className={`p-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                selectedTime === time
                  ? 'bg-primary text-white'
                  : 'bg-surface text-white hover:bg-surface/80'
              }`}
            >
              {time}
            </button>
          ))}
        </div>
      </div>

      {/* Generate Button */}
      <button
        onClick={handleSubmit}
        disabled={!selectedMood || !selectedActivity}
        className={`w-full py-4 rounded-xl font-semibold text-lg transition-all duration-300 ${
          selectedMood && selectedActivity
            ? 'bg-gradient-to-r from-accent to-primary text-white hover:scale-105 shadow-lg'
            : 'bg-gray-600 text-gray-400 cursor-not-allowed'
        }`}
      >
        Create My Vibe ✨
      </button>
    </div>
  )
}

export default MoodSelector