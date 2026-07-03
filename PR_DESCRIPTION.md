# feat: ДЗ-10 — Unit Tests (Mocha + Vitest + Chai)

## Що зроблено

Покрито юніт-тестами проєкт із ДЗ-9 (ієрархія музичних інструментів).

### Mocha — методи класів (`test/mocha/instruments.test.ts`)

23 тести для класів `AcousticGuitar`, `Violin`, `ElectricGuitar`, `Drum`, `MusicalInstrument`:
- властивості (`name`, `material`, `stringCount`, `hasPedal`, `volume`)
- `tune()` — зміна стану `isTuned`
- `play()` — поведінка до та після `tune()`
- `amplify()` — встановлення гучності + RangeError при виході за межі
- `describe()` — форматування рядка
- поліморфізм через `MusicalInstrument[]`

Всі асершени — **Chai** (`expect(...).to.equal`, `.to.include`, `.to.throw`, `.to.be.true`, `.to.be.instanceOf`)

### Vitest — функції з об'єктами (`test/vitest/functions.test.ts`)

25 тестів для `performSolo`, `performConcert`, `tuneAll`, `isAmplifiable`, `setVolumeAll`, `filterAmplifiable`:
- передача об'єктів як параметрів і перевірка side effects
- type guard `isAmplifiable` для різних типів
- edge cases: порожній масив, граничні значення

Асершени: **Vitest** (`toBe`, `toContain`, `toHaveLength`, `toThrow`) + **Chai** (`chaiExpect(...).to.equal`, `.to.be.false`, `.to.be.an`)

## Результат

```
Mocha:  23 passing
Vitest: 25 passed
Total:  48 tests ✅
```

## Як перевірити

```bash
npm install
npm test
```
