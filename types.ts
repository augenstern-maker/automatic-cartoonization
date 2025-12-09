export interface CartoonStyle {
  id: string;
  name: string;
  promptModifier: string;
}

export interface GenerationResult {
  imageUrl: string;
  styleUsed: string;
}

export enum AppState {
  IDLE = 'IDLE',
  UPLOADING = 'UPLOADING',
  GENERATING = 'GENERATING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}