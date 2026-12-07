import { createContext, useContext } from 'react'

export const SoundCtx = createContext(null)
export const useSound = () => useContext(SoundCtx)
