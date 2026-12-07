import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { readAll } from '../lib/db'
import { STATUSES } from '../lib/seed'

function Card({ label, value, hint, accent }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-ink-900/60 p-4">
      <div className="text-[11px] uppercase tracking-wider text-slate-500">{label}</div>
      <div className={`mt-2 text-2xl font-bold ${accent || 'text-slate-100'}`}>{value}</div>
      {hint && <div className="mt-1 text-[11px] text-slate-500">{hint}</div>}
    </div>
  )
}

export default function Dashboard() {
  const rows = useMemo(() => readAll('inspections'), [])

  const stats = useMemo(() => {
    const byStatus = STATUSES.map((s) => ({
      s,
      n: rows.filter((r) => r.status === s).length,
    }))
    const monthKey = new Date().toISOString().slice(0, 7)
    return {
      total: rows.length,
      thisMonth: rows.filter((r) => r.date.startsWith(monthKey)).length,
      byStatus,
    }
  }, [rows])

  // 最近 6 个月每月报告数，用纯 div 画柱状图，不用装图表库
  const monthly = useMemo(() => {
    const out = []
    const now = new Date()
    for (let i = 5; i >= 0; i -= 1) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
      out.push({
        key,
        label: `${d.getMonth() + 1}月`,
        n: rows.filter((r) => r.date.startsWith(key)).length,
      })
    }
    return out
  }, [rows])

  const max = Math.max(1, ...monthly.map((m) => m.n))

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Card label="本月报告" value={stats.thisMonth} hint="本自然月新建" />
        <Card label="待处理" value={stats.byStatus[0].n} accent="text-amber-400" hint="需要跟进" />
        <Card label="进行中" value={stats.byStatus[1].n} accent="text-sky-400" hint="现场作业中" />
        <Card label="累计记录" value={stats.total} accent="text-orange-400" hint="全部模块合计" />
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <section className="rounded-2xl border border-white/10 bg-ink-900/60 p-4 lg:col-span-3">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-200">近 6 个月工作量</h2>
            <span className="text-[11px] text-slate-500">按日期统计</span>
          </div>
          <div className="flex h-40 items-end gap-3">
            {monthly.map((m) => (
              <div
                key={m.key}
                className="flex h-full flex-1 flex-col items-center justify-end gap-2"
              >
                <span className="text-[11px] text-slate-400">{m.n}</span>
                <div
                  className="w-full rounded-t-md bg-gradient-to-t from-orange-600/40 to-orange-500"
                  style={{ height: `${Math.max(4, (m.n / max) * 100)}%` }}
                />
                <span className="text-[11px] text-slate-500">{m.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-white/10 bg-ink-900/60 p-4 lg:col-span-2">
          <h2 className="mb-3 text-sm font-semibold text-slate-200">状态分布</h2>
          <ul className="space-y-2">
            {stats.byStatus.map((x) => {
              const pct = stats.total ? Math.round((x.n / stats.total) * 100) : 0
              return (
                <li key={x.s}>
                  <div className="mb-1 flex justify-between text-[11px] text-slate-400">
                    <span>{x.s}</span>
                    <span>
                      {x.n} · {pct}%
                    </span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full rounded-full bg-orange-500" style={{ width: `${pct}%` }} />
                  </div>
                </li>
              )
            })}
          </ul>
        </section>
      </div>

      <section className="overflow-hidden rounded-2xl border border-white/10 bg-ink-900/60">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <h2 className="text-sm font-semibold text-slate-200">最新检查报告</h2>
          <Link to="/inspections" className="text-[11px] text-orange-400 hover:underline">
            查看全部 →
          </Link>
        </div>
        <table className="w-full text-left text-xs">
          <thead className="bg-white/[0.03] text-[11px] uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-4 py-2 font-medium">编号</th>
              <th className="px-4 py-2 font-medium">工地</th>
              <th className="px-4 py-2 font-medium">类型</th>
              <th className="px-4 py-2 font-medium">日期</th>
              <th className="px-4 py-2 font-medium">状态</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {rows.slice(0, 5).map((r) => (
              <tr key={r.id} className="hover:bg-white/[0.02]">
                <td className="px-4 py-2.5 font-mono text-slate-300">{r.ref}</td>
                <td className="max-w-[10rem] truncate px-4 py-2.5 text-slate-300">{r.site}</td>
                <td className="px-4 py-2.5 text-slate-400">{r.type}</td>
                <td className="px-4 py-2.5 text-slate-400">{r.date}</td>
                <td className="px-4 py-2.5">
                  <span className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] text-slate-300">
                    {r.status}
                  </span>
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-slate-500">
                  还没有数据，去「检查报告」新建一条
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </section>
    </div>
  )
}