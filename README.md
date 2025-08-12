# Система обробки даних з патернами проектування

Система для обробки JSON записів різних типів з використанням патернів **Chain
of Responsibility** та **Mediator**.

## Реалізовані патерни

### Chain of Responsibility (Ланцюжок відповідальностей)

Кожен тип запису обробляється через власний ланцюжок валідаторів:

```
AccessLog: TimestampParser → UserIdValidator → IpValidator
Transaction: TimestampParser → AmountParser → CurrencyNormalizer
SystemError: TimestampParser → LevelValidator → MessageTrimmer
```

**Переваги:**

- Кожен handler відповідає за одну конкретну валідацію
- Легко додавати нові validator-и в ланцюжок
- Порядок обробки чітко визначений

### Mediator (Посередник)

`ProcessingMediator` централізує збереження результатів:

```
ProcessingMediator
├── AccessLogWriter → access_logs.json
├── TransactionWriter → transactions.csv
├── ErrorLogWriter → errors.jsonl
└── RejectedWriter → rejected.jsonl
```

**Переваги:**

- Централізоване управління записом у файли
- Writer-и не знають один про одного
- Легко змінювати формати виводу

## Структура проєкту

```
src/
├── data/records.json           # Вхідні дані
├── chain/                      # Chain of Responsibility
│   ├── AbstractHandler.ts      # Базовий клас
│   ├── handlers/               # Конкретні validator-и
│   └── chains/                 # Побудова ланцюжків
├── mediator/                   # Mediator pattern
│   ├── ProcessingMediator.ts   # Центральний посередник
│   └── writers/                # Writer-и для різних форматів
├── models/DataRecord.ts        # Типи даних
├── output/                     # Вихідні файли
└── main.ts                     # Точка входу
```

## Як запускати проєкт

### Встановлення

```bash
# Клонувати репозиторій
git clone <repository-url>
cd data-processing-system

# Встановити залежності
npm install
```

### Запуск

```bash
# Запустити обробку
npm start

# Або напряму через ts-node
npx ts-node src/main.ts
```

### Результат

```
[INFO] Завантажено записів: 19
[INFO] Успішно оброблено: 6
[WARN] Відхилено з помилками: 13
[INFO] Звіт збережено у директорії output/
```

Вихідні файли:

- `output/access_logs.json` - Валідні access log записи
- `output/transactions.csv` - Валідні транзакції у CSV форматі
- `output/errors.jsonl` - Валідні системні помилки у JSONL форматі
- `output/rejected.jsonl` - Всі відхилені записи з описом помилок

## Як додати новий тип запису

Для додавання нового типу (наприклад, `user_activity`) потрібно:

1. **Додати тип у `DataRecord.ts`:**

   ```typescript
   export type RecordType =
     | 'access_log'
     | 'transaction'
     | 'system_error'
     | 'user_activity';

   export interface UserActivityRecord extends BaseRecord {
     type: 'user_activity';
     action: string;
     duration: number;
   }
   ```

2. **Створити handler-и** у `chain/handlers/` (наприклад, `ActionValidator.ts`,
   `DurationValidator.ts`)

3. **Створити ланцюжок** у `chain/chains/UserActivityChain.ts`:

   ```typescript
   export function buildUserActivityChain(): AbstractHandler {
     const ts = new TimestampParser();
     const action = new ActionValidator();
     ts.setNext(action);
     return ts;
   }
   ```

4. **Створити writer** у `mediator/writers/UserActivityWriter.ts`

5. **Додати у `main.ts`:**
   - Імпорт ланцюжка та writer-а
   - Додати у `handlerMap`
   - Додати writer у медіатор

Готово! Новий тип автоматично оброблятиметься через ланцюжок та зберігатиметься
у файл.
