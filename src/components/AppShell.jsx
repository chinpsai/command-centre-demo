import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import Logo from './Logo'
import { NAV } from '../nav'
import { useAuth } from '../lib/AuthContext'

export default function AppShell() {
  const [open, setOpen] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login', { replace: true })
  }

  const nav = (
    <nav className="flex flex-col gap-1 p-3">
      {NAV.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to === '/'}
          onClick={() => setOpen(false)}
          className={({ isActive }) =>
            [
              'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition',
              isActive
                ? 'bg-orange-500/15 text-orange-400 ring-1 ring-orange-500/30'
                : 'text-slate-400 hover:bg-white/5 hover:text-slate-100',
            ].join(' ')
          }
        >
          <span className="w-5 text-center text-base leading-none">{item.icon}</span>
          <span className="flex flex-col leading-tight">
            <span className="font-medium">{item.label}</span>
            <span className="text-[10px] uppercase tracking-widest opacity-60">
              {item.sub}
            </span>
          </span>
        </NavLink>
      ))}
    </nav>
  )

  return (
    <div className="flex min-h-screen bg-ink-950">
      {/* 桌面侧栏 */}
      <aside className="hidden w-60 shrink-0 flex-col border-r border-white/10 bg-ink-900/60 md:flex">
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-4">
          <Logo size={38} />
          <div className="leading-tight">
            <div className="text-xs font-bold tracking-[0.2em] text-slate-200">
              MY INTEGRATED
            </div>
            <div className="text-[10px] tracking-[0.25em] text-orange-500">
              COMMAND CENTRE
            </div>
          </div>
        </div>
        {nav}
        <div className="mt-auto border-t border-white/10 p-3 text-[11px] text-slate-500">
          <div className="truncate">{user?.email}</div>
          <button
            onClick={handleLogout}
            className="mt-2 w-full rounded-lg border border-white/10 py-1.5 text-slate-300 hover:bg-white/5"
          >
            退出登录
          </button>
        </div>
      </aside>

      {/* 手机抽屉 */}
      {open && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 flex w-64 flex-col border-r border-white/10 bg-ink-900">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-4">
              <div className="flex items-center gap-3">
                <Logo size={34} />
                <span className="text-xs font-bold tracking-[0.2em] text-slate-200">
                  COMMAND CENTRE
                </span>
              </div>
              <button className="text-slate-400" onClick={() => setOpen(false)}>
                ✕
              </button>
            </div>
            {nav}
            <div className="mt-auto p-3">
              <button
                onClick={handleLogout}
                className="w-full rounded-lg border border-white/10 py-2 text-sm text-slate-300"
              >
                退出登录
              </button>
            </div>
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-white/10 bg-ink-950/85 px-4 py-3 backdrop-blur">
          <button
            className="rounded-lg border border-white/10 px-2.5 py-1.5 text-slate-300 md:hidden"
            onClick={() => setOpen(true)}
            aria-label="打开菜单"
          >
            ☰
          </button>
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold text-slate-100">
              你好，{user?.name || '同事'}
            </div>
            <div className="text-[11px] text-slate-500">
              {new Date().toLocaleDateString('zh-CN', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                weekday: 'long',
              })}
            </div>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <span className="hidden rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] text-emerald-400 ring-1 ring-emerald-500/20 sm:inline">
              本地演示数据
            </span>
            <div className="grid h-8 w-8 place-items-center rounded-full bg-orange-500/15 text-xs font-bold text-orange-400">
              {(user?.name || 'U').slice(0, 2).toUpperCase()}
            </div>
          </div>
        </header>

        <main className="min-w-0 flex-1 p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}