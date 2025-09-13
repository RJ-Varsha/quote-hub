
export interface Quote {
  text: string;
  author?: string;
}

export type Mood = 'Happy' | 'Sad' | 'Motivated' | 'Calm' | 'Inspired';
export const MOODS: Mood[] = ['Happy', 'Sad', 'Motivated', 'Calm', 'Inspired'];

export type Theme = 'Tech Inspiration' | 'Funny Startup Fails' | 'Zen Mindfulness' | 'Love' | 'Leadership';
export const THEMES: Theme[] = ['Tech Inspiration', 'Funny Startup Fails', 'Zen Mindfulness', 'Love', 'Leadership'];

export type Language = 'Spanish' | 'Japanese' | 'French' | 'Hindi' | 'German';
export const LANGUAGES: Language[] = ['Spanish', 'Japanese', 'French', 'Hindi', 'German'];

export type View = 'mood' | 'game' | 'themed' | 'global';
