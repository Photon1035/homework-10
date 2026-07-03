export interface IPlayable {
  name: string;
  play(): string;
}

export interface ITunable {
  name: string;
  tune(): void;
}

export interface IAmplifiable {
  name: string;
  volume: number;
  amplify(level: number): void;
}
