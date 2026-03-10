# Architecture

## Layers

| Layer | Path | Responsibility |
|-------|------|----------------|
| API | `src/api/` | Data access: mock fetch, getChats, getMessages, sendMessage. No UI. |
| Stores | `src/stores/` | Zustand state: chats list, current chat, user. Use api layer. |
| Features | `src/features/` | Screens/flows: chat-list, thread. Use stores + components. |
| Components | `src/components/` | Reusable UI: MessageBubble, Input, Avatar. No business logic. |
| Layouts | `src/layouts/` | Page shell: MainLayout (sidebar + content). Use Outlet. |
| Types | `src/types/` | Shared types: User, Chat, Message. No runtime code. |
| Mocks | `src/mocks/` | Static JSON data. Imported only by api. |

## Import Rules

- **Features** do not import other features.
- **API** is used only from stores or (if needed) from features; components do not call api directly.
- **Stores** may use api and types.
- **Components** receive data via props; no direct store or api imports unless a small hook is used for global UI state (e.g. theme).

## Folder Structure

```
src/
  api/          # chats.ts, messages.ts
  stores/       # chats.ts or app.ts
  components/   # MessageBubble, MessageInput, Avatar
  features/     # chat-list/, thread/
  layouts/      # MainLayout.tsx
  types/        # user.ts, chat.ts, message.ts
  mocks/        # users.json, chats.json, messages.json
  App.tsx, main.tsx
```
