# Мессенджер (frontend, mock)

Лёгкий клон интерфейса мессенджера в стиле Telegram: только фронтенд, данные из моков.

## Стек

- **Vite** + **React 19** + **TypeScript**
- **React Router** v6, **Zustand**
- Стили: CSS Modules, CSS Variables

## Запуск

```bash
npm install
npm run dev
```

Сборка: `npm run build`  
Тесты: `npm run test`

## Структура

- `src/features/chat-list` — список чатов (сайдбар)
- `src/features/thread` — экран переписки
- `src/api` — слой доступа к данным (моки)
- `src/stores` — состояние (Zustand)
- `src/mocks` — JSON с тестовыми данными

Подробнее: [.ai-factory/ARCHITECTURE.md](.ai-factory/ARCHITECTURE.md)
