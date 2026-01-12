export interface RadioStation {
  id: number;
  name: string;
  genre: string;
  url: string;
  protocol: 'HTTP' | 'HTTPS';
  frequency: string;
}

export interface PlayerState {
  isPlaying: boolean;
  currentStationId: number | null;
  volume: number;
}
