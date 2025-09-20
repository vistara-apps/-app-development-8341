import OpenAI from 'openai'

class AIService {
  constructor() {
    // Initialize OpenAI client
    this.openai = new OpenAI({
      apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
      baseURL: "https://openrouter.ai/api/v1",
      dangerouslyAllowBrowser: true,
    })
  }

  async generateAdaptiveMix(moodData, userProfile) {
    try {
      // Create a prompt for AI music curation
      const prompt = `Create a personalized music mix for a user with the following context:
      
      Mood: ${moodData.mood}
      Activity: ${moodData.activity}
      Environment: ${moodData.environment || 'Unknown'}
      Time of Day: ${moodData.timeOfDay || 'Unknown'}
      
      User's listening history: ${userProfile.listeningHistory.length} tracks
      Previous mood entries: ${userProfile.moodJournalEntries.length} entries
      
      Generate a mix with 5-8 tracks that would perfectly match this context. 
      Include track titles, artists, and brief descriptions of why each track fits.
      Format as JSON with: { title, description, tracks: [{ title, artist, duration, reason }] }`

      const response = await this.openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: 'You are an expert music curator who creates perfect soundscapes for any mood or activity. Respond with creative, diverse track suggestions that match the user\'s specific context.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 1000,
        temperature: 0.8
      })

      const aiResponse = response.choices[0].message.content
      
      // Try to parse JSON response, fallback to demo data if parsing fails
      try {
        const parsedMix = JSON.parse(aiResponse)
        return {
          mixId: `ai_${Date.now()}`,
          title: parsedMix.title || `${moodData.mood} Vibes`,
          description: parsedMix.description || `Perfect soundscape for ${moodData.activity}`,
          tracks: parsedMix.tracks.map((track, index) => ({
            id: index + 1,
            title: track.title,
            artist: track.artist,
            duration: track.duration || Math.floor(Math.random() * 240) + 120,
            reason: track.reason
          })),
          gradient: moodData.gradient,
          aiGenerated: true
        }
      } catch (parseError) {
        console.log('AI response (non-JSON):', aiResponse)
        return this.getFallbackMix(moodData)
      }

    } catch (error) {
      console.error('AI service error:', error)
      return this.getFallbackMix(moodData)
    }
  }

  getFallbackMix(moodData) {
    // Fallback demo mixes based on mood
    const demoMixes = {
      'Calm': {
        tracks: [
          { title: 'Peaceful Waters', artist: 'Ambient Dreams', duration: 240 },
          { title: 'Gentle Breeze', artist: 'Nature Sounds', duration: 180 },
          { title: 'Meditation Flow', artist: 'Mindful Moments', duration: 300 },
          { title: 'Soft Rainfall', artist: 'Weather Whispers', duration: 220 }
        ]
      },
      'Energetic': {
        tracks: [
          { title: 'Electric Pulse', artist: 'Power Wave', duration: 200 },
          { title: 'Momentum Rising', artist: 'Energy Flow', duration: 190 },
          { title: 'Dynamic Force', artist: 'Beat Masters', duration: 210 },
          { title: 'Uplifting Rhythm', artist: 'Positive Vibes', duration: 185 }
        ]
      },
      'Focus': {
        tracks: [
          { title: 'Deep Concentration', artist: 'Focus Flow', duration: 280 },
          { title: 'Mental Clarity', artist: 'Brain Waves', duration: 260 },
          { title: 'Productive Mindset', artist: 'Work Rhythms', duration: 240 },
          { title: 'Steady Progress', artist: 'Consistency', duration: 290 }
        ]
      }
    }

    const selectedMix = demoMixes[moodData.mood] || demoMixes['Calm']
    
    return {
      mixId: `demo_${Date.now()}`,
      title: `${moodData.mood} Vibes`,
      description: `Perfect soundscape for ${moodData.activity}`,
      tracks: selectedMix.tracks.map((track, index) => ({
        id: index + 1,
        ...track
      })),
      gradient: moodData.gradient,
      aiGenerated: false
    }
  }

  async analyzeMoodFromText(textInput) {
    try {
      const response = await this.openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: 'Analyze the emotional tone and mood from the given text. Respond with a mood category (Calm, Energetic, Focus, Happy, Chill, Romantic) and confidence level.'
          },
          {
            role: 'user',
            content: `Analyze the mood from this text: "${textInput}"`
          }
        ],
        max_tokens: 150,
        temperature: 0.3
      })

      return response.choices[0].message.content
    } catch (error) {
      console.error('Mood analysis error:', error)
      return 'Calm' // Default fallback
    }
  }
}

export default new AIService()