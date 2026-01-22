export type GameState = 'start' | 'playing' | 'finished';

export type ShapeType = 'circle' | 'x';

export interface RoundConfig {
  left: ShapeType;
  right: ShapeType;
}

export interface GameStats {
  score: number;
  accuracy: number; // Placeholder for future use
}