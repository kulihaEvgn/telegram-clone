import { Routes, Route, Navigate } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import ChatListPage from './features/chat-list/ChatListPage'
import ThreadPage from './features/thread/ThreadPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Navigate to="/chats" replace />} />
        <Route path="chats" element={<ChatListPage />} />
        <Route path="chats/:chatId" element={<ThreadPage />} />
      </Route>
    </Routes>
  )
}

export default App
