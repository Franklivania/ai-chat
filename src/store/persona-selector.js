import { create } from 'zustand'
import AsyncStorage from '@react-native-async-storage/async-storage'

const PERSONA_KEY = '@selected_persona'

const usePersonaSelector = create((set, get) => ({
  persona: "",
  setPersona: async (persona) => {
    set({ persona })
    await AsyncStorage.setItem(PERSONA_KEY, persona)
  },
  changePersona: async (persona) => {
    set({ persona })
    await AsyncStorage.setItem(PERSONA_KEY, persona)
  },
  loadPersona: async () => {
    const stored = await AsyncStorage.getItem(PERSONA_KEY)
    if (stored) set({ persona: stored })
  }
}))

export default usePersonaSelector