import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Logo from '../components/Logo'
import { useAuth } from '../lib/AuthContext'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')

  function set(key) {
    return (e) => setForm((f) => ({ ...f, [key]: e.target.value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    try {
      register(form.email, form.password, form.name)
      navigate('/', { replace: true })
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink-950 px-4">
      <div className="w-full max-w-sm">
        <div className="mb-6 flex flex-col items-center gap-3">
          <Logo size={56} />
          <p className="text-[11px] tracking-[0.3em] text-orange-500">CREATE ACCOUNT</p>
        </div>
        <form
          onSubmit={handleSubmit}
          className="space-y-3 rounded-2xl border border-white/10 bg-ink-900/70 p-5"
        >
          {[
            ['name', '姓名', 'text', 'YL'],
            ['email', '邮箱', 'email', 'you@company.com'],
            ['password', '密码（≥4 位）', 'password', '••••••••'],
          ].map(([key, label, type, ph]) => (
            <div key={key}>
              <label className="mb-1 block text-[11px] uppercase tracking-wider text-slate-500">
                {label}
              </label>
              <input
                type={type}
                value={form[key]}
                onChange={set(key)}
                placeholder={ph}
                required
                className="w-full rounded-xl border border-white/10 bg-ink-950 px-3 py-2.5 text-sm text-slate-100 outline-none placeholder:text-slate-600 focus:border-orange-500/60"
              />
            </div>
          ))}
          {error && <p className="text-xs text-rose-400">{error}</p>}
          <button className="w-full rounded-xl bg-orange-500 py-2.5 text-sm font-semibold text-ink-950 hover:bg-orange-400">
            注册并进入
          </button>
          <p className="text-center text-xs text-slate-500">
            已有账号？{' '}
            <Link to="/login" className="text-orange-400 hover:underline">
              返回登录
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}