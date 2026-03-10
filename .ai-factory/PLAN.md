# Implementation Plan: Telegram-like Messenger (Frontend + Mock Data)

Branch: none (fast mode)
Created: 2025-03-10

## Settings
- Testing: yes (unit for stores/utils, optional E2E for critical flows)
- Logging: standard (key events: navigation, send message, errors)
- Docs: yes — README и описание архитектуры по завершении

## Stack & Architecture (решение)

### Стек
| Назначение | Выбор | Обоснование |
|------------|--------|-------------|
| Сборка | Vite | Быстрый HMR, минимум конфига |
| UI | React 19 + TypeScript | Актуальная версия, типизация для моков и пропсов |
| Роутинг | React Router v6 | Стандарт для SPA |
| Состояние | Zustand | Лёгкий, достаточно для списка чатов + активный чат |
| Моки | Статичные JSON + слой API (fetch) | Без MSW на старте — проще; при необходимости позже MSW |
| Стили | CSS Modules + CSS Variables | Без лишних зависимостей, темы через переменные |

### Архитектура (папки)
```
src/
  api/          # слой доступа к данным (моковые функции)
  stores/       # Zustand stores (chats, currentChat, user)
  components/   # переиспользуемые UI (MessageBubble, Input, Avatar)
  features/     # экраны/фичи: chat-list, thread, login (если нужен)
  layouts/      # MainLayout (sidebar + content)
  types/         # общие типы (User, Chat, Message)
  mocks/         # данные: users.json, chats.json, messages.json
  App.tsx, main.tsx, router
```

### Модели данных (мок)
- **User**: id, username, avatarUrl, status?
- **Chat**: id, type (direct/group), title, avatarUrl, lastMessage, unreadCount, updatedAt
- **Message**: id, chatId, senderId, text, createdAt, status? (sent/read)

---

## Commit Plan
- **Commit 1** (после задач 1–2): chore: init Vite+React+TS and add architecture
- **Commit 2** (после задач 3–4): feat: layout, routing and mock data layer
- **Commit 3** (после задач 5–6): feat: chat list and thread UI
- **Commit 4** (после задач 7–8): style: layout and responsive; test: add tests

---

## Tasks

### Phase 1: Setup
- [x] **Task 1: Инициализация проекта**  
  Создать проект на Vite (React 19 + TypeScript), настроить ESLint/Prettier, добавить React Router и Zustand. Структура папок: `src/api`, `src/stores`, `src/components`, `src/features`, `src/layouts`, `src/types`, `src/mocks`.  
  Логирование: не требуется на этапе инициализации.  
  Файлы: корень (package.json, vite.config.ts, tsconfig), src/main.tsx, src/App.tsx.

- [x] **Task 2: Описание архитектуры**  
  Создать `.ai-factory/ARCHITECTURE.md` (или `docs/ARCHITECTURE.md`) с описанием слоёв (api, stores, features, components), правил импорта (features не импортируют друг друга, api только из stores/features). Зафиксировать модели User, Chat, Message в `src/types`.  
  Файлы: .ai-factory/ARCHITECTURE.md или docs/ARCHITECTURE.md, src/types/user.ts, chat.ts, message.ts.

### Phase 2: Layout & Mock Data
- [x] **Task 3: Layout и роутинг**  
  Реализовать MainLayout: боковая панель (список чатов) + область контента. Роуты: `/` — редирект на список чатов, `/chats` — список, `/chats/:chatId` — переписка. Вложенные роуты через Outlet.  
  Логирование: INFO при смене роута (например в роутере или layout).  
  Файлы: src/layouts/MainLayout.tsx, src/App.tsx (или router.tsx), src/features/chat-list, src/features/thread (заглушки страниц).

- [x] **Task 4: Моковые данные и API-слой**  
  Добавить JSON в `src/mocks`: users.json, chats.json, messages.json (по структуре из типов). Реализовать в `src/api` функции: getChats(), getChat(id), getMessages(chatId), sendMessage(chatId, text) — чтение из моков, sendMessage — запись в память (массив в модуле или store).  
  Логирование: DEBUG при вызове getChats/getMessages, INFO при sendMessage.  
  Файлы: src/mocks/*.json, src/api/chats.ts, src/api/messages.ts, src/types (при необходимости расширить).

### Phase 3: Core UI
- [x] **Task 5: Экран списка чатов**  
  Страница `/chats`: слева сайдбар с полем поиска и списком чатов (аватар, название, последнее сообщение, время, счётчик непрочитанных). Клик по чату — переход на `/chats/:chatId`. Подключить данные из store (Zustand), инициализация через getChats() при монтировании.  
  Логирование: INFO при выборе чата (navigate).  
  Файлы: src/features/chat-list/*, src/stores/chats.ts (или app.ts).

- [x] **Task 6: Экран переписки**  
  Страница `/chats/:chatId`: заголовок (имя/фото чата), список сообщений (MessageBubble — свой/чужой), поле ввода + кнопка отправки. Загрузка сообщений getMessages(chatId) при монтировании. Отправка через sendMessage и обновление UI из store.  
  Логирование: INFO при отправке сообщения (chatId, length), ERROR при ошибке отправки.  
  Файлы: src/features/thread/*, src/components/MessageBubble.tsx, src/components/MessageInput.tsx, src/stores (обновить).

### Phase 4: Polish & Tests
- [x] **Task 7: Стили и адаптив**  
  Оформить сайдбар и список сообщений (скролл, отступы). Адаптив: на узком экране скрывать сайдбар или показывать только список/только чат (переключатель или медиа-запрос). Использовать CSS Variables для цветов/шрифтов.  
  Файлы: стили в features/layouts/components (CSS Modules).

- [x] **Task 8: Тесты**  
  Unit-тесты: store (выбор чата, добавление сообщения), утилиты форматирования даты/времени (если есть). Опционально: один E2E (Playwright) — открыть список чатов, открыть чат, отправить сообщение.  
  Логирование: не меняем.  
  Файлы: src/stores/__tests__/*, src/**/__tests__/*, при E2E — e2e/* или playwright config.

---

## Next steps
- Реализация: `/aif-implement`
- Просмотр задач: по чек-листу выше или через ваш task-менеджер
