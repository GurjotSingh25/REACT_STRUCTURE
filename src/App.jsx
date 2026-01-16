import { Routes, Route, NavLink } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Chat from './pages/Chat.jsx'
import Analytics from './pages/Analytics.jsx'

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 to-slate-900 text-slate-100">
      <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-900/80 backdrop-blur-md">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <NavLink 
            to="/" 
            className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
          >
            Starter Kit
          </NavLink>
          
          <div className="flex gap-8 font-medium">
            <NavLink to="/" className={({ isActive }) => 
              isActive ? "text-cyan-400" : "hover:text-cyan-400 transition-colors"
            }>
              Home
            </NavLink>
            <NavLink to="/chat" className={({ isActive }) => 
              isActive ? "text-cyan-400" : "hover:text-cyan-400 transition-colors"
            }>
              Chat
            </NavLink>
            <NavLink to="/analytics" className={({ isActive }) => 
              isActive ? "text-cyan-400" : "hover:text-cyan-400 transition-colors"
            }>
              Analytics
            </NavLink>
          </div>
        </nav>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/analytics" element={<Analytics />} />
        </Routes>
      </main>
    </div>
  )
}