import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { createThemeSlice, type ThemeSliceType} from './themeSlice'

export const useAppStore = create<ThemeSliceType >()(persist((...args) => ({
      ...createThemeSlice(...args),
    }),
    {
      name: 'devportfolio-theme',
      partialize: (state) => ({
        isDark: state.isDark,
      }),
    },
  ),
)