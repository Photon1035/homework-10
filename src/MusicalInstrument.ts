import { IPlayable, ITunable } from "./interfaces";

export abstract class MusicalInstrument implements IPlayable, ITunable {
  protected _isTuned: boolean = false;

  constructor(
    public readonly name: string,
    public readonly material: string
  ) {}

  tune(): void {
    this._isTuned = true;
  }

  get isTuned(): boolean {
    return this._isTuned;
  }

  play(): string {
    if (!this._isTuned) {
      return `${this.name} грає фальшиво — спочатку налаштуйте!`;
    }
    return `${this.name}: ${this.makeSound()}`;
  }

  protected abstract makeSound(): string;

  describe(): string {
    return `${this.name} (матеріал: ${this.material}, налаштований: ${this._isTuned})`;
  }
}
