import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { obtenerUsuarios } from '../services/usuario'

function leerPerfilGuardado() {
  const perfilGuardado = localStorage.getItem('user')
  if (!perfilGuardado) return null

  try {
    return JSON.parse(perfilGuardado)
  } catch {
    return null
  }
}

function leerSeguidosGuardados() {
  try {
    const seguidosGuardados = JSON.parse(
      localStorage.getItem('companeros-seguidos') || '[]',
    )
    return Array.isArray(seguidosGuardados) ? seguidosGuardados : []
  } catch {
    return []
  }
}

function iniciales(usuario) {
  return `${usuario.name?.[0] ?? ''}${usuario.lastName?.[0] ?? ''}`.toUpperCase() || '?'
}

function MiPerfil() {
  const [perfil] = useState(leerPerfilGuardado)
  const [idsSeguidos] = useState(leerSeguidosGuardados)
  const [usuarios, setUsuarios] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    obtenerUsuarios()
      .then(setUsuarios)
      .catch((e) => setError(e.message))
      .finally(() => setCargando(false))
  }, [])

  const seguidos = useMemo(() => {
    const ids = new Set(idsSeguidos.map(String))
    return usuarios.filter(
      (usuario) => ids.has(String(usuario.id)) && String(usuario.id) !== String(perfil?.id),
    )
  }, [usuarios, idsSeguidos, perfil])

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900">Mi perfil</h1>
        <p className="mt-1 text-sm text-neutral-500">
          Tus datos, las personas que sigues y tus amistades.
        </p>
      </header>

      <section className="flex flex-col items-center gap-5 rounded-2xl border border-neutral-200 bg-white p-6 text-center sm:flex-row sm:text-left">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#32dfff] to-[#ff3040] text-2xl font-bold text-white">
          {perfil ? iniciales(perfil) : '?'}
        </div>
        <div className="min-w-0">
          <h2 className="text-xl font-semibold text-neutral-900">
            {perfil ? `${perfil.name ?? ''} ${perfil.lastName ?? ''}`.trim() : 'Perfil no disponible'}
          </h2>
          {perfil?.email && <p className="mt-1 break-all text-sm text-neutral-500">{perfil.email}</p>}
          {!perfil && (
            <p className="mt-1 text-sm text-neutral-500">
              Regístrate para guardar tus datos de perfil en este navegador.
            </p>
          )}
        </div>
        {!perfil && (
          <Link
            to="/registrarme"
            className="rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500 px-5 py-2 text-sm font-semibold text-white"
          >
            Registrarme
          </Link>
        )}
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-neutral-200 bg-white p-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl font-semibold text-neutral-900">Siguiendo</h2>
            <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-semibold text-neutral-600">
              {seguidos.length}
            </span>
          </div>

          {cargando && <p className="mt-5 text-sm text-neutral-500">Cargando tus seguidos…</p>}
          {error && (
            <p className="mt-5 rounded-xl border border-red-400/30 bg-red-950/30 p-4 text-sm text-red-300">
              No se pudieron cargar tus seguidos: {error}
            </p>
          )}
          {!cargando && !error && seguidos.length === 0 && (
            <div className="mt-5 rounded-xl border border-dashed border-neutral-300 p-5 text-center">
              <p className="text-sm text-neutral-500">Todavía no sigues a ningún compañero.</p>
              <Link
                to="/mis-companeros"
                className="mt-3 inline-block text-sm font-semibold text-violet-600 hover:underline"
              >
                Buscar compañeros
              </Link>
            </div>
          )}
          {!cargando && !error && seguidos.length > 0 && (
            <ul className="mt-5 divide-y divide-neutral-200">
              {seguidos.map((usuario) => (
                <li key={usuario.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#32dfff] to-[#ff3040] text-sm font-bold text-white">
                    {iniciales(usuario)}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold text-neutral-900">
                      {usuario.name} {usuario.lastName}
                    </span>
                    <span className="block truncate text-xs text-neutral-500">{usuario.email}</span>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-2xl border border-neutral-200 bg-white p-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl font-semibold text-neutral-900">Amigos</h2>
            <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-semibold text-neutral-600">
              Pendiente
            </span>
          </div>
          <div className="mt-5 rounded-xl border border-dashed border-neutral-300 p-5">
            <p className="text-sm font-semibold text-neutral-800">
              Las amistades mutuas aún no están disponibles.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-neutral-500">
              Para mostrar amigos, el backend debe informar quién sigue a cada usuario. Por ahora,
              puedes ver a quién sigues en la lista de al lado.
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}

export default MiPerfil
