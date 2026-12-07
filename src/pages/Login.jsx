import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Logo from '../components/Logo'
import { useAuth } from '../lib/AuthContext'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      login(email, password)
      navigate('/', { replace: true })
    } catch (err) {
      setError(err.message || '登录失败')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-ink-950 px-4 py-10">
      {/* 背景光斑，纯装饰 */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-orange-600/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-sky-600/10 blur-3xl" />

      <div className="relative w-full max-w-sm">
        <div className="mb-6 flex flex-col items-center gap-3">
          <Logo size={64} />
          <div className="text-center">
            <h1 className="text-lg font-black tracking-[0.22em] text-slate-100">
              MY INTEGRATED
            </h1>
            <p className="mt-1 text-[11px] tracking-[0.3em] text-orange-500">
              COMMAND CENTRE
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-white/10 bg-ink-900/70 p-5 shadow-2xl shadow-black/40 backdrop-blur"
        >
          <label className="mb-1 block text-[11px] uppercase tracking-wider text-slate-500">
            Email Address
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="mb-4 w-full rounded-xl border border-white/10 bg-ink-950 px-3 py-2.5 text-sm text-slate-100 outline-none placeholder:text-slate-600 focus:border-orange-500/60"
          />

          <label className="mb-1 block text-[11px] uppercase tracking-wider text-slate-500">
            Password
          </label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="mb-4 w-full rounded-xl border border-white/10 bg-ink-950 px-3 py-2.5 text-sm text-slate-100 outline-none placeholder:text-slate-600 focus:border-orange-500/60"
          />

          {error && (
            <p className="mb-3 rounded-lg bg-rose-500/10 px-3 py-2 text-xs text-rose-400">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="w-full rounded-xl bg-orange-500 py-2.5 text-sm font-semibold text-ink-950 transition hover:bg-orange-400 disabled:opacity-60"
          >
            {busy ? '登录中…' : 'Secure Login'}
          </button>

          <div className="mt-4 rounded-xl border border-white/10 bg-ink-950/60 p-3">
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <span>🔔</span>
              <span className="font-medium">Push Notifications</span>
            </div>
            <p className="mt-1 text-[11px] text-slate-500">Enable OS alerts for inspections</p>
            <button
              type="button"
              onClick={() => alert('演示版：这里以后调用 Notification.requestPermission()')}
              className="mt-2 w-full rounded-lg border border-white/10 py-1.5 text-[11px] text-slate-400 hover:bg-white/5"
            >
              Enable Notifications
            </button>
          </div>
        </form>

        <p className="mt-5 text-center text-xs text-slate-500">
          Don&apos;t have an account?{' '}
          <Link to="/register" className="text-orange-400 hover:underline">
            Register here
          </Link>
        </p>
        <p className="mt-6 text-center text-[10px] tracking-wider text-slate-600">
          Authorized Personnel Only · Demo build
        </p>
      </div>
    </div>
  )
}