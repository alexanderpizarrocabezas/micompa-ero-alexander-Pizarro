import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { obtenerUsuarios } from '../services/usuario'

const AVATAR_GRADIENTS = [
  'from-[#ff3040] to-[#ffd447]',
  'from-[#32dfff] to-[#ff3040]',
  'from-[#ffd447] to-[#f7f5f0]',
  'from-[#ff3040] to-[#32dfff]',
  'from-[#32dfff] to-[#ffd447]',
]

function iniciales(usuario) {
  const n = usuario.name?.[0] ?? ''
  const a = usuario.lastName?.[0] ?? ''
  return (n + a).toUpperCase() || '?'
}

function fechaRegistro(createdAt) {
  if (!createdAt) return 'Fecha desconocida'
  return new Intl.DateTimeFormat('es-CL', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(createdAt))
}

function normalizarBusqueda(valor = '') {
  return String(valor)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ')
}

function coincideConUsuario(usuario, textoBusqueda) {
  const consulta = normalizarBusqueda(textoBusqueda)
  if (!consulta) return true

  const nombre = normalizarBusqueda(usuario.name)
  const apellido = normalizarBusqueda(usuario.lastName)
  const nombreCompleto = normalizarBusqueda(`${usuario.name ?? ''} ${usuario.lastName ?? ''}`)
  const nombreCompletoInverso = normalizarBusqueda(`${usuario.lastName ?? ''} ${usuario.name ?? ''}`)
  const correo = normalizarBusqueda(usuario.email)

  return [nombre, apellido, nombreCompleto, nombreCompletoInverso, correo]
    .some((campo) => campo.includes(consulta))
}

function TarjetaCompanero({ usuario, indice, siguiendo, onToggleSeguir }) {
  const gradiente = AVATAR_GRADIENTS[indice % AVATAR_GRADIENTS.length]

  return (
    <article className="flex flex-col items-center rounded-2xl border border-neutral-200 bg-white p-6 text-center shadow-sm transition-shadow hover:shadow-md">
      <div className="rounded-full bg-gradient-to-tr from-amber-400 via-pink-500 to-violet-600 p-[3px]">
        <div
          className={`flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br ${gradiente} text-2xl font-bold text-white ring-4 ring-white`}
        >
          {iniciales(usuario)}
        </div>
      </div>
      <h2 className="mt-4 text-base font-semibold text-neutral-900">
        {usuario.name} {usuario.lastName}
      </h2>
      <p className="mt-1 w-full truncate text-sm text-neutral-500">{usuario.email}</p>
      <span className="mt-3 rounded-full bg-neutral-100 px-3 py-1 font-mono text-xs text-neutral-600">
        {usuario.rut}
      </span>
      <p className="mt-4 border-t border-neutral-100 pt-3 text-xs text-neutral-400">
        Se unió el {fechaRegistro(usuario.createdAt)}
      </p>
      <button
        type="button"
        onClick={() => onToggleSeguir(usuario)}
        className={`mt-4 w-full rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
          siguiendo
            ? 'border border-[#ff3040]/40 bg-[#ff3040]/10 text-[#ff6872] hover:border-[#32dfff]/60 hover:text-[#32dfff]'
            : 'bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white hover:opacity-90'
        }`}
      >
        {siguiendo ? 'Siguiendo' : 'Seguir'}
      </button>
    </article>
  )
}

function MisCompaneros() {
  const [usuarios, setUsuarios] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  const [busqueda, setBusqueda] = useState('')
  const [soloSiguiendo, setSoloSiguiendo] = useState(false)
  const [seguidos, setSeguidos] = useState(() => {
    try {
      const guardados = JSON.parse(localStorage.getItem('companeros-seguidos') || '[]')
      return Array.isArray(guardados) ? guardados : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    obtenerUsuarios()
      .then(setUsuarios)
      .catch((e) => setError(e.message))
      .finally(() => setCargando(false))
  }, [])

  const filtrados = useMemo(() => {
    return usuarios.filter((usuario) => {
      const coincideBusqueda = coincideConUsuario(usuario, busqueda)
      const coincideFiltro = !soloSiguiendo || seguidos.includes(usuario.id)
      return coincideBusqueda && coincideFiltro
    })
  }, [usuarios, busqueda, soloSiguiendo, seguidos])

  function toggleSeguir(usuario) {
    if (
      seguidos.includes(usuario.id) &&
      !window.confirm(
        `¿Estas seguro de dejar de seguir a tu compañero ${usuario.name ?? ''} ${usuario.lastName ?? ''}? Eso no tiene ESENCIA.`,
      )
    ) {
      return
    }

    setSeguidos((actuales) => {
      const siguiente = actuales.includes(usuario.id)
        ? actuales.filter((id) => id !== usuario.id)
        : [...actuales, usuario.id]
      localStorage.setItem('companeros-seguidos', JSON.stringify(siguiente))
      return siguiente
    })
  }

  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-neutral-900">
            Mis compañeros
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            {cargando
              ? 'Cargando comunidad…'
              : `${usuarios.length} ${usuarios.length === 1 ? 'compañero registrado' : 'compañeros registrados'} en la plataforma`}
          </p>
        </div>
        <div className="flex w-full flex-col gap-2 sm:w-72">
          <div className="relative">
            <svg
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-neutral-400"
              fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
            </svg>
            <input
              type="search"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar por nombre, apellido o correo…"
              aria-label="Buscar compañeros"
              className="w-full rounded-full border border-neutral-300 bg-white py-2.5 pr-10 pl-10 text-sm text-neutral-900 placeholder-neutral-400 transition-colors outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
            />
            {busqueda && (
              <button
                type="button"
                onClick={() => setBusqueda('')}
                aria-label="Limpiar búsqueda"
                className="absolute top-1/2 right-3.5 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
          <div className="flex rounded-full border border-neutral-200 bg-white p-1">
            <button
              type="button"
              onClick={() => setSoloSiguiendo(false)}
              className={`flex-1 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                !soloSiguiendo ? 'bg-neutral-800 text-white' : 'text-neutral-500 hover:text-neutral-800'
              }`}
            >
              Todos
            </button>
            <button
              type="button"
              onClick={() => setSoloSiguiendo(true)}
              className={`flex-1 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                soloSiguiendo ? 'bg-neutral-800 text-white' : 'text-neutral-500 hover:text-neutral-800'
              }`}
            >
              Siguiendo ({seguidos.length})
            </button>
          </div>
        </div>
      </header>

      {error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
          <p className="font-medium text-red-700">No se pudieron cargar los compañeros</p>
          <p className="mt-1 text-sm text-red-500">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 rounded-full bg-red-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-700"
          >
            Reintentar
          </button>
        </div>
      )}

      {cargando && !error && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="flex animate-pulse flex-col items-center rounded-2xl border border-neutral-200 bg-white p-6"
            >
              <div className="h-20 w-20 rounded-full bg-neutral-200" />
              <div className="mt-4 h-4 w-32 rounded bg-neutral-200" />
              <div className="mt-2 h-3 w-40 rounded bg-neutral-100" />
              <div className="mt-3 h-5 w-24 rounded-full bg-neutral-100" />
            </div>
          ))}
        </div>
      )}

      {!cargando && !error && filtrados.length === 0 && (
        <div className="rounded-2xl border border-dashed border-neutral-300 bg-white p-12 text-center">
          <p className="font-medium text-neutral-700">
            {soloSiguiendo
              ? busqueda
                ? `Nadie coincide con "${busqueda}" entre tus seguidos`
                : 'Todavía no sigues a ningún compañero'
              : busqueda
                ? `Nadie coincide con "${busqueda}"`
                : 'Todavía no hay compañeros registrados'}
          </p>
          {!busqueda && !soloSiguiendo && (
            <Link
              to="/registrarme"
              className="mt-4 inline-block rounded-full bg-violet-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-violet-700"
            >
              Sé el primero en registrarte
            </Link>
          )}
          {soloSiguiendo && (
            <button
              type="button"
              onClick={() => setSoloSiguiendo(false)}
              className="mt-4 rounded-full border border-neutral-300 px-5 py-2 text-sm font-semibold text-neutral-600 transition-colors hover:border-neutral-400 hover:text-neutral-900"
            >
              Ver todos
            </button>
          )}
        </div>
      )}

      {!cargando && !error && filtrados.length > 0 && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtrados.map((u, i) => (
            <TarjetaCompanero
              key={u.id}
              usuario={u}
              indice={i}
              siguiendo={seguidos.includes(u.id)}
              onToggleSeguir={toggleSeguir}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default MisCompaneros
