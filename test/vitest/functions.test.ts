import { describe, it, expect as vitestExpect, beforeEach } from "vitest";
import { expect as chaiExpect } from "chai";
import {
  performSolo,
  performConcert,
  tuneAll,
  isAmplifiable,
  setVolumeAll,
  filterAmplifiable,
} from "../../src/functions";
import { AcousticGuitar, Violin, ElectricGuitar, Drum } from "../../src/instruments";
import { IPlayable, ITunable, IAmplifiable } from "../../src/interfaces";

// ─── Vitest: функції, що маніпулюють об'єктами ────────────────────────────────

describe("performSolo(instrument: IPlayable)", () => {
  it("повертає рядок із фальшем, якщо інструмент не налаштований [vitest]", () => {
    const guitar = new AcousticGuitar();
    vitestExpect(performSolo(guitar)).toContain("фальшиво");
  });

  it("повертає звук після налаштування [vitest]", () => {
    const guitar = new AcousticGuitar();
    guitar.tune();
    vitestExpect(performSolo(guitar)).toContain("дзінь");
  });

  it("повертає рядок для барабана після налаштування [chai]", () => {
    const drum = new Drum();
    drum.tune();
    chaiExpect(performSolo(drum)).to.be.a("string").and.include("бум");
  });

  it("делегує виклик play() переданого об'єкта [chai]", () => {
    const drum = new Drum();
    drum.tune();
    chaiExpect(performSolo(drum)).to.equal(drum.play());
  });
});

// ─────────────────────────────────────────────────────────────────────────────

describe("performConcert(instruments: IPlayable[])", () => {
  let band: IPlayable[];

  beforeEach(() => {
    const g = new AcousticGuitar();
    const v = new Violin();
    const e = new ElectricGuitar();
    const d = new Drum();
    [g, v, e, d].forEach((i) => (i as unknown as { tune(): void }).tune());
    band = [g, v, e, d];
  });

  it("повертає масив рядків однакової довжини з вхідним [vitest]", () => {
    const result = performConcert(band);
    vitestExpect(result).toHaveLength(band.length);
  });

  it("кожен елемент масиву є рядком [vitest]", () => {
    performConcert(band).forEach((line) => {
      vitestExpect(typeof line).toBe("string");
    });
  });

  it("повертає порожній масив для порожнього вводу [chai]", () => {
    chaiExpect(performConcert([])).to.be.an("array").that.is.empty;
  });

  it("результат для одного елемента збігається з performSolo [chai]", () => {
    const solo = new AcousticGuitar();
    solo.tune();
    const soloResult = performSolo(solo);
    const concertResult = performConcert([solo]);
    chaiExpect(concertResult[0]).to.equal(soloResult);
  });
});

// ─────────────────────────────────────────────────────────────────────────────

describe("tuneAll(instruments: ITunable[])", () => {
  it("налаштовує всі передані інструменти [vitest]", () => {
    const guitar = new AcousticGuitar();
    const violin = new Violin();
    tuneAll([guitar, violin]);
    vitestExpect(guitar.isTuned).toBe(true);
    vitestExpect(violin.isTuned).toBe(true);
  });

  it("не змінює стан інструментів поза переданим масивом [vitest]", () => {
    const g1 = new AcousticGuitar();
    const g2 = new AcousticGuitar();
    tuneAll([g1]);
    vitestExpect(g2.isTuned).toBe(false);
  });

  it("не кидає помилки для порожнього масиву [chai]", () => {
    chaiExpect(() => tuneAll([])).to.not.throw();
  });

  it("після tuneAll play() не містить 'фальшиво' [chai]", () => {
    const instruments = [new AcousticGuitar(), new Violin()];
    tuneAll(instruments);
    for (const inst of instruments) {
      chaiExpect(inst.play()).to.not.include("фальшиво");
    }
  });
});

// ─────────────────────────────────────────────────────────────────────────────

describe("isAmplifiable(obj: object)", () => {
  it("повертає true для ElectricGuitar [vitest]", () => {
    const electric = new ElectricGuitar();
    vitestExpect(isAmplifiable(electric)).toBe(true);
  });

  it("повертає false для AcousticGuitar [vitest]", () => {
    const guitar = new AcousticGuitar();
    vitestExpect(isAmplifiable(guitar)).toBe(false);
  });

  it("повертає false для Drum [chai]", () => {
    chaiExpect(isAmplifiable(new Drum())).to.be.false;
  });

  it("повертає false для Violin [chai]", () => {
    chaiExpect(isAmplifiable(new Violin())).to.be.false;
  });

  it("повертає true для довільного об'єкта з volume та amplify [vitest]", () => {
    const fakeAmp = { volume: 5, amplify: () => {} };
    vitestExpect(isAmplifiable(fakeAmp)).toBe(true);
  });

  it("повертає false якщо є лише volume без amplify [chai]", () => {
    const partial = { volume: 5 };
    chaiExpect(isAmplifiable(partial)).to.be.false;
  });
});

// ─────────────────────────────────────────────────────────────────────────────

describe("setVolumeAll(instruments: IAmplifiable[], level: number)", () => {
  it("встановлює задану гучність для всіх інструментів [vitest]", () => {
    const e1 = new ElectricGuitar();
    const e2 = new ElectricGuitar();
    setVolumeAll([e1, e2], 6);
    vitestExpect(e1.volume).toBe(6);
    vitestExpect(e2.volume).toBe(6);
  });

  it("кидає RangeError для гучності > 10 [vitest]", () => {
    const e = new ElectricGuitar();
    vitestExpect(() => setVolumeAll([e], 11)).toThrow(RangeError);
  });

  it("встановлює гучність 0 (мінімум) [chai]", () => {
    const e = new ElectricGuitar();
    e.amplify(9);
    setVolumeAll([e], 0);
    chaiExpect(e.volume).to.equal(0);
  });

  it("не змінює не передані інструменти [chai]", () => {
    const e1 = new ElectricGuitar();
    const e2 = new ElectricGuitar();
    e2.amplify(3);
    setVolumeAll([e1], 10);
    chaiExpect(e2.volume).to.equal(3);
  });
});

// ─────────────────────────────────────────────────────────────────────────────

describe("filterAmplifiable(instruments: IPlayable[])", () => {
  it("повертає тільки IAmplifiable інструменти зі змішаного масиву [vitest]", () => {
    const band: IPlayable[] = [
      new AcousticGuitar(),
      new ElectricGuitar(),
      new Violin(),
      new Drum(),
    ];
    const result = filterAmplifiable(band);
    vitestExpect(result).toHaveLength(1);
    vitestExpect(result[0]).toBeInstanceOf(ElectricGuitar);
  });

  it("повертає порожній масив якщо немає IAmplifiable [chai]", () => {
    const band: IPlayable[] = [new AcousticGuitar(), new Violin(), new Drum()];
    chaiExpect(filterAmplifiable(band)).to.be.an("array").that.is.empty;
  });

  it("кожен елемент результату має властивість volume [chai]", () => {
    const band: IPlayable[] = [new ElectricGuitar(), new AcousticGuitar()];
    filterAmplifiable(band).forEach((inst) => {
      chaiExpect(inst).to.have.property("volume");
    });
  });
});
