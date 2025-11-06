
export type Language = 'en' | 'ru';
export type Difficulty = 'easy' | 'medium' | 'hard';

export interface Stats {
  wpm: number;
  accuracy: number;
  time: number;
}

export interface KeyLayout {
  key: string;
  shiftKey?: string;
  size?: 'large' | 'medium' | 'small' | 'xlarge' | 'xxlarge';
  finger: 'lp' | 'lr' | 'lm' | 'li' | 't' | 'ri' | 'rm' | 'rr' | 'rp'; // Left/Right, Pinky/Ring/Middle/Index/Thumb
}
