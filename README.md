# TODO-застосунок з патерном Команда

Консольний TODO-застосунок, що демонструє реалізацію патерну **Команда** (Command Pattern) з підтримкою операцій **undo/redo**.

## Як реалізований патерн Команда

### Основні компоненти

1. **Command Interface** (`Command.ts`)
   - Визначає базовий інтерфейс з методами `execute()`, `undo()`, `redo()`

2. **Abstract Command** (`AbstractCommand.ts`)
   - Базова реалізація команди з методом `redo()`, що викликає `execute()`

3. **Конкретні команди**:
   - `AddTaskCommand` - додавання нової задачі
   - `RemoveTaskCommand` - видалення задачі
   - `UpdateTaskCommand` - оновлення полів задачі
   - `CompleteTaskCommand` - зміна статусу виконання

4. **Command History** (`CommandHistory.ts`)
   - Зберігає історію виконаних команд
   - Керує індексом поточної позиції для undo/redo

5. **Invoker** (`TaskManager.ts`)
   - Приймає запити від клієнта
   - Створює відповідні команди та передає їх в `CommandHistory`

## Як запускати проєкт

### Вимоги
- Node.js (версія 14+)
- TypeScript

### Встановлення залежностей
```bash
npm install typescript ts-node
```

### Запуск
```bash
npx ts-node src/main.ts
```

### Структура проєкту
```
src/
├── commands/           # Команди для операцій над задачами
│   ├── Command.ts
│   ├── AbstractCommand.ts
│   ├── CommandHistory.ts
│   ├── AddTaskCommand.ts
│   ├── RemoveTaskCommand.ts
│   ├── UpdateTaskCommand.ts
│   └── CompleteTaskCommand.ts
├── models/            # Моделі даних
│   ├── Task.ts
│   └── TaskList.ts
├── services/          # Сервіси бізнес-логіки
│   └── TaskManager.ts
└── main.ts           # Точка входу та демонстрація
```

## Як працює механізм undo/redo

### Збереження стану

Кожна команда зберігає необхідну інформацію для відкату:

- **AddTaskCommand**: зберігає створену задачу для видалення при undo
- **RemoveTaskCommand**: зберігає видалену задачу для відновлення при undo
- **UpdateTaskCommand**: зберігає повну копію старого стану задачі
- **CompleteTaskCommand**: зберігає попередній статус `completed`

### Історія команд

`CommandHistory` підтримує:
- **Масив команд**: `commands[]` - всі виконані команди
- **Поточний індекс**: `currentIndex` - позиція в історії

