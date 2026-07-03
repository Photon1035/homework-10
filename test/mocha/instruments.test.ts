import { expect } from "chai";
import { AcousticGuitar } from "../../src/instruments";
import { Violin } from "../../src/instruments";
import { ElectricGuitar } from "../../src/instruments";
import { Drum } from "../../src/instruments";
import { MusicalInstrument } from "../../src/MusicalInstrument";

// ─── Mocha: методи базового класу MusicalInstrument ───────────────────────────

describe("MusicalInstrument — базовий клас", () => {

  describe("AcousticGuitar (StringInstrument ← MusicalInstrument)", () => {
    let guitar: AcousticGuitar;

    beforeEach(() => {
      guitar = new AcousticGuitar();
    });

    // --- властивості ---
    it("має правильне ім'я", () => {
      expect(guitar.name).to.equal("Акустична гітара");
    });

    it("має правильний матеріал", () => {
      expect(guitar.material).to.equal("дерево");
    });

    it("має 6 струн", () => {
      expect(guitar.stringCount).to.equal(6);
    });

    it("за замовчуванням НЕ налаштована", () => {
      expect(guitar.isTuned).to.be.false;
    });

    // --- метод tune() ---
    it("tune() встановлює isTuned у true", () => {
      guitar.tune();
      expect(guitar.isTuned).to.be.true;
    });

    // --- метод play() ---
    it("play() без tune() повертає попередження про фальш", () => {
      const result = guitar.play();
      expect(result).to.include("фальшиво");
    });

    it("play() після tune() містить ім'я інструмента і звук", () => {
      guitar.tune();
      const result = guitar.play();
      expect(result).to.include("Акустична гітара");
      expect(result).to.include("дзінь");
    });

    // --- метод describe() ---
    it("describe() повертає рядок з ім'ям та матеріалом", () => {
      const desc = guitar.describe();
      expect(desc).to.be.a("string");
      expect(desc).to.include("Акустична гітара");
      expect(desc).to.include("дерево");
    });

    it("describe() відображає налаштованість після tune()", () => {
      guitar.tune();
      const desc = guitar.describe();
      expect(desc).to.include("true");
    });
  });

  // ─── ElectricGuitar: IAmplifiable + гучність ───────────────────────────────

  describe("ElectricGuitar (ElectricStringInstrument ← StringInstrument)", () => {
    let electric: ElectricGuitar;

    beforeEach(() => {
      electric = new ElectricGuitar();
    });

    it("початкова гучність дорівнює 0", () => {
      expect(electric.volume).to.equal(0);
    });

    it("amplify() встановлює гучність правильно", () => {
      electric.amplify(7);
      expect(electric.volume).to.equal(7);
    });

    it("amplify() кидає RangeError при значенні > 10", () => {
      expect(() => electric.amplify(11)).to.throw(RangeError);
    });

    it("amplify() кидає RangeError при від'ємному значенні", () => {
      expect(() => electric.amplify(-1)).to.throw(RangeError, /0 до 10/);
    });

    it("play() з гучністю > 5 повертає 'овердрайв'", () => {
      electric.tune();
      electric.amplify(8);
      expect(electric.play()).to.include("ВЖЖЖАХ");
    });

    it("play() з гучністю ≤ 5 повертає 'чистий звук'", () => {
      electric.tune();
      electric.amplify(4);
      expect(electric.play()).to.include("чистий звук");
    });
  });

  // ─── Violin ────────────────────────────────────────────────────────────────

  describe("Violin", () => {
    let violin: Violin;

    beforeEach(() => {
      violin = new Violin();
    });

    it("має 4 струни", () => {
      expect(violin.stringCount).to.equal(4);
    });

    it("play() після tune() містить 'смичок'", () => {
      violin.tune();
      expect(violin.play()).to.include("смичок");
    });
  });

  // ─── Drum (PercussionInstrument) ───────────────────────────────────────────

  describe("Drum (PercussionInstrument ← MusicalInstrument)", () => {
    let drum: Drum;

    beforeEach(() => {
      drum = new Drum();
    });

    it("має педаль (hasPedal = true)", () => {
      expect(drum.hasPedal).to.be.true;
    });

    it("play() БЕЗ tune() повертає попередження", () => {
      expect(drum.play()).to.include("фальшиво");
    });

    it("play() після tune() повертає 'бум-бам-бум'", () => {
      drum.tune();
      expect(drum.play()).to.include("бум-бам-бум");
    });

    it("tune() можна викликати кілька разів — залишається true", () => {
      drum.tune();
      drum.tune();
      expect(drum.isTuned).to.be.true;
    });
  });

  // ─── Поліморфізм: спільний інтерфейс MusicalInstrument ────────────────────

  describe("Поліморфізм через базовий клас", () => {
    it("всі конкретні інструменти є екземплярами MusicalInstrument", () => {
      const instruments: MusicalInstrument[] = [
        new AcousticGuitar(),
        new Violin(),
        new ElectricGuitar(),
        new Drum(),
      ];
      for (const inst of instruments) {
        expect(inst).to.be.instanceOf(MusicalInstrument);
      }
    });

    it("кожен play() повертає рядок після tune()", () => {
      const instruments: MusicalInstrument[] = [
        new AcousticGuitar(),
        new Violin(),
        new ElectricGuitar(),
        new Drum(),
      ];
      for (const inst of instruments) {
        inst.tune();
        expect(inst.play()).to.be.a("string").and.not.empty;
      }
    });
  });
});
