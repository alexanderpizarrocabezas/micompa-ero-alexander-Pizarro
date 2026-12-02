import { HashRouter, NavLink, Navigate, Route, Routes } from 'react-router-dom'
import Inicio from './pages/Inicio'
import MiPerfil from './pages/MiPerfil'
import MisCompaneros from './pages/MisCompaneros'
import Publicaciones from './pages/Publicaciones'
import Registrarme from './pages/Registrarme'

const linkNav = ({ isActive }) =>
  `rounded-full border px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
    isActive
        ? 'border-[#ff3040]/50 bg-[#ff3040]/10 text-[#ff6872]'
        : 'border-transparent text-neutral-400 hover:border-[#32dfff]/30 hover:bg-neutral-100 hover:text-[#32dfff]'
  }`

function App() {
  return (
    <HashRouter>
      <div className="min-h-svh bg-neutral-50 text-neutral-900">
        <header className="sticky top-0 z-10 border-b border-neutral-200 bg-white/80 backdrop-blur-md">
          <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4">
            <NavLink to="/" className="flex shrink-0 items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#ff3040]/60 bg-[#17181b] text-[#ff3040] shadow-[3px_3px_0_rgba(255,48,64,.25)]">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 2.75 14.1 8.2l5.65-1.3-3.2 4.85 3.8 4.15-5.8.15L12 21.25l-2.55-5.2-5.8-.15 3.8-4.15-3.2-4.85 5.65 1.3L12 2.75Z" />
                </svg>
              </span>
              <span className="text-lg font-bold tracking-[0.08em] text-[#f7f5f0]">MiCompañero<span className="text-[#ff3040]">.</span></span>
            </NavLink>
            <div className="flex items-center gap-1 overflow-x-auto">
              <NavLink to="/" className={linkNav} end>
                Inicio
              </NavLink>
              <NavLink to="/mis-companeros" className={linkNav}>
                Mis compañeros
              </NavLink>
              <NavLink to="/mi-perfil" className={linkNav}>
                Mi perfil
              </NavLink>
              <NavLink to="/publicaciones" className={linkNav}>
                Publicaciones
              </NavLink>
              <NavLink to="/registrarme" className={linkNav}>
                Registrarme
              </NavLink>
            </div>
          </nav>
        </header>

        <main className="mx-auto max-w-5xl px-4 py-10">
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/mis-companeros" element={<MisCompaneros />} />
            <Route path="/mi-perfil" element={<MiPerfil />} />
            <Route path="/publicaciones" element={<Publicaciones />} />
            <Route path="/registrarme" element={<Registrarme />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </HashRouter>
  )
}

export default App
