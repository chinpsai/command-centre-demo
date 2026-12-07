import { useState } from 'react'
import { isFirebaseConfigured } from '../lib/firebase'
import { resetAll } from '../lib/db'

const COPY_STEPS = [
  '复制 src/pages/Inspections.jsx 为 src/pages/Permits.jsx',
  '把 db 里的表名 inspections 改成 permits',
  '把字段换成你的业务字段（比如 permitNo / 有效期 / 签发人）',
  '在 src/App.jsx 加一条 <Route path="/permits" … />',
  '菜单已经在 src/nav.js 里留好了，不用动',
]

export default function Settings() {
  const [msg, setMsg] = useState('')

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <div>
        <h1 className="text-base font-semibold text-slate-100">设置</h1>
        <p className="text-[11px] text-slate-500">演示项目的信息与后续接法</p>
      </div>

      <section className="rounded-2xl border border-white/10 bg-ink-900/60 p-4">
        <h2 className="text-sm font-semibold text-slate-200">后端状态</h2>
        <div className="mt-2 flex items-center gap-2 text-xs">
          <span
            className={`h-2 w-2 rounded-full ${
              isFirebaseConfigured ? 'bg-emerald-400' : 'bg-amber-400'
            }`}
          />
          <span className="text-slate-300">
            {isFirebaseConfigured
              ? 'Firebase 配置已填写（还没在代码里启用）'
              : '未连接 Firebase：登录是假的，数据存在浏览器 localStorage'}
          </span>
        </div>
        <p className="mt-2 text-[11px] leading-relaxed text-slate-500">
          接后端时看 <code className="text-slate-300">src/lib/firebase.js</code> 里的注释，
          配置写在根目录 <code className="text-slate-300">.env</code> 里。
        </p>
      </section>

      <section className="rounded-2xl border border-white/10 bg-ink-900/60 p-4">
        <h2 className="text-sm font-semibold text-slate-200">加一个新模块的 5 步</h2>
        <ol className="mt-2 space-y-1.5 text-[11px] text-slate-400">
          {COPY_STEPS.map((s, i) => (
            <li key={s} className="flex gap-2">
              <span className="text-orange-500">{i + 1}.</span>
              <span>{s}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="rounded-2xl border border-white/10 bg-ink-900/60 p-4">
        <h2 className="text-sm font-semibold text-slate-200">演示数据</h2>
        <p className="mt-1 text-[11px] text-slate-500">
          清掉本地数据后，下次进入会重新生成种子数据。
        </p>
        <button
          onClick={() => {
            resetAll()
            setMsg('已清空，刷新页面即可恢复示例数据')
          }}
          className="mt-3 rounded-xl border border-rose-500/30 px-3 py-2 text-xs text-rose-400 hover:bg-rose-500/10"
        >
          清空本地数据
        </button>
        {msg && <p className="mt-2 text-[11px] text-emerald-400">{msg}</p>}
      </section>
    </div>
  )
}