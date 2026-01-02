/**
 * Language Store - BR73, BR74, BR75
 * 
 * BR73: Supported languages must include at least English and Vietnamese
 * BR74: Language preference stored in localStorage
 * BR75: Changing language must not require app restart
 */

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Language = "en" | "vi";

interface LanguageState {
  language: Language;
  setLanguage: (lang: Language) => void;
}

// BR74: Store language in localStorage
export const useLanguageStore = create<LanguageState>()(
  persist(
    (set) => ({
      language: "vi", // Default to Vietnamese
      // BR75: Instant language change without restart
      setLanguage: (lang: Language) => set({ language: lang }),
    }),
    {
      name: "lingolab_language", // localStorage key
    }
  )
);

// Helper hook to get current language
export const useLanguage = () => useLanguageStore((state) => state.language);
export const useSetLanguage = () => useLanguageStore((state) => state.setLanguage);
