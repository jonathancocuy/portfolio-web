import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import esTranslations from '../../translation/translate-es.json';
import enTranslations from '../../translation/translate-en.json';

// Definimos el tipo para nuestro estado
interface LanguageState {
  language: 'en' | 'es';
  translations: typeof esTranslations; // Usamos la estructura de esTranslations como base
}

// Intentamos obtener el idioma guardado del localStorage
const savedLanguage = localStorage.getItem('language') as 'en' | 'es' | null;
const initialLanguage = savedLanguage || 'en';

const initialState: LanguageState = {
  language: initialLanguage,
  translations: initialLanguage === 'en' ? esTranslations : enTranslations,
};

const languageSlice = createSlice({
  name: 'language',
  initialState,
  reducers: {
    setLanguage: (state, action: PayloadAction<'en' | 'es'>) => {
      state.language = action.payload;
      state.translations = action.payload === 'en' ? esTranslations : enTranslations;
      localStorage.setItem('language', action.payload);
    },
    toggleLanguage: (state) => {
      const newLang = state.language === 'en' ? 'es' : 'en';
      state.language = newLang;
      state.translations = newLang === 'en' ? esTranslations : enTranslations;
      localStorage.setItem('language', newLang);
    },
  },
});

export const { setLanguage, toggleLanguage } = languageSlice.actions;
export default languageSlice.reducer;

