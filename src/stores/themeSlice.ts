import type { StateCreator } from 'zustand'

export type ThemeSliceType = {
    isDark?: boolean
    toggleTheme: () => void
}

export const createThemeSlice: StateCreator<ThemeSliceType> = (set) => ({
    isDark: true,

    toggleTheme: () => {
        set((state) => ({
            isDark: !state.isDark,
        }))
    },
    
})