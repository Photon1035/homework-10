import { IPlayable, ITunable, IAmplifiable } from "./interfaces";

export function performSolo(instrument: IPlayable): string {
  return instrument.play();
}

export function performConcert(instruments: IPlayable[]): string[] {
  return instruments.map((i) => performSolo(i));
}

export function tuneAll(instruments: ITunable[]): void {
  for (const i of instruments) {
    i.tune();
  }
}

export function isAmplifiable(obj: object): obj is IAmplifiable {
  return "amplify" in obj && "volume" in obj;
}

export function setVolumeAll(
  instruments: IAmplifiable[],
  level: number
): void {
  for (const i of instruments) {
    i.amplify(level);
  }
}

export function filterAmplifiable(instruments: IPlayable[]): IAmplifiable[] {
  return instruments.filter(isAmplifiable) as IAmplifiable[];
}
