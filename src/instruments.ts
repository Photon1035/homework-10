import {
  StringInstrument,
  PercussionInstrument,
  ElectricStringInstrument,
} from "./StringInstrument";

export class AcousticGuitar extends StringInstrument {
  constructor() {
    super("Акустична гітара", "дерево", 6);
  }
  protected makeSound(): string {
    return "дзінь-дзінь (акорд)";
  }
}

export class Violin extends StringInstrument {
  constructor() {
    super("Скрипка", "ялина + клен", 4);
  }
  protected makeSound(): string {
    return "ля-ля-ля (смичок)";
  }
}

export class ElectricGuitar extends ElectricStringInstrument {
  constructor() {
    super("Електрогітара", "ольха", 6);
  }
  protected makeSound(): string {
    return this.volume > 5
      ? "ВЖЖЖАХ (овердрайв)"
      : "вжах (чистий звук)";
  }
}

export class Drum extends PercussionInstrument {
  constructor() {
    super("Барабан", "пластик + метал", true);
  }
  protected makeSound(): string {
    return "бум-бам-бум";
  }
}
