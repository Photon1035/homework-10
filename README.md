# Homework 10 — Unit Tests (Mocha + Vitest + Chai)

Юніт-тести для проєкту з ДЗ-9 (ієрархія музичних інструментів, ООП + SOLID).

## Структура

```
homework-10/
├── src/
│   ├── interfaces.ts         # IPlayable, ITunable, IAmplifiable
│   ├── MusicalInstrument.ts  # абстрактний базовий клас
│   ├── StringInstrument.ts   # StringInstrument, PercussionInstrument, ElectricStringInstrument
│   ├── instruments.ts        # AcousticGuitar, Violin, ElectricGuitar, Drum
│   └── functions.ts          # performSolo, performConcert, tuneAll, isAmplifiable, ...
├── test/
│   ├── mocha/
│   │   └── instruments.test.ts   # Mocha + Chai: методи класів (23 тести)
│   └── vitest/
│       └── functions.test.ts     # Vitest + Chai: функції з об'єктами (25 тестів)
├── tsconfig.json
├── vitest.config.ts
└── package.json
```

## Запуск

```bash
npm install
npm run test:mocha    # Mocha тести класів
npm run test:vitest   # Vitest тести функцій
npm test              # обидва разом
```

## Покриття

| Файл | Фреймворк | К-сть тестів |
|------|-----------|-------------|
| `src/instruments.ts` + `src/MusicalInstrument.ts` | **Mocha** + Chai | 23 |
| `src/functions.ts` | **Vitest** + Chai | 25 |
| **Разом** | | **48** |

## Типи асершенів

- **Mocha** тести: `expect(...).to.equal`, `.to.be.true/false`, `.to.include`, `.to.throw`, `.to.be.instanceOf` — всі з **Chai**
- **Vitest** тести: `expect(...).toBe`, `.toContain`, `.toHaveLength`, `.toThrow`, `.toBeInstanceOf` (Vitest) + `chaiExpect(...).to.equal/include/be.false/...` (Chai)
