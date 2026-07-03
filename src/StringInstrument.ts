import { MusicalInstrument } from "./MusicalInstrument";
import { IAmplifiable } from "./interfaces";

export abstract class StringInstrument extends MusicalInstrument {
  constructor(
    name: string,
    material: string,
    public readonly stringCount: number
  ) {
    super(name, material);
  }
}

export abstract class PercussionInstrument extends MusicalInstrument {
  constructor(
    name: string,
    material: string,
    public readonly hasPedal: boolean
  ) {
    super(name, material);
  }
}

export abstract class ElectricStringInstrument
  extends StringInstrument
  implements IAmplifiable
{
  private _volume: number = 0;

  constructor(name: string, material: string, stringCount: number) {
    super(name, material, stringCount);
  }

  get volume(): number {
    return this._volume;
  }

  amplify(level: number): void {
    if (level < 0 || level > 10) {
      throw new RangeError("Гучність має бути від 0 до 10");
    }
    this._volume = level;
  }
}
