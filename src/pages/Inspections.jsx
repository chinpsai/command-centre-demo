import { useMemo, useState } from 'react'
import { addRow, readAll, removeRow, updateRow } from '../lib/db'
import { REPORT_TYPES, STATUSES } from '../lib/seed'

const EMPTY = {
  ref: '',
  site: '',
  type: 'COC',
  date: new Date().toISOString().slice(0, 10),
  status: '待处理',
  owner: '',
  remark: '',
}

function nextRef(rows) {
  const d = new Date()
  const ym = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}`
  const n = rows.filter((r) => r.ref?.includes(`-${ym}-`)).length + 1
  return `INS-${ym}-${String(n).padStart(3, '0')}`
}

export default function Inspections() {
  const [rows, setRows] = useState(() => readAll('inspections'))
  const [q, setQ] = useState('')
  const [status, setStatus] = useState('全部')
  const [form, setForm] = useState(null)

  const filtered = useMemo(() => {
    const kw = q.trim().toLowerCase()
    return rows.filter((r) => {
      const hitKw =
        !kw ||
        [r.ref, r.site, r.owner, r.remark].join(' ').toLowerCase().includes(kw)
      const hitStatus = status === '全部' || r.status === status
      return hitKw && hitStatus
    })
  }, [rows, q, status])

  function startNew() {
    setForm({ ...EMPTY, ref: nextRef(rows) })
  }

  function save(e) {
    e.preventDefault()
    const exists = rows.some((r) => r.id === form.id)
    setRows(
      exists ? updateRow('inspections', form.id, form) : addRow('inspections', form),
    )
    setForm(null)
  }

  function del(id) {
    if (!confirm('删除这条记录？（只影响本地演示数据）')) return
    setRows(removeRow('inspections', id))
  }

  function setStatusOf(id, s) {
    setRows(updateRow('inspections', id, { status: s }))
  }

  function exportCsv() {
    const head = ['编号', '工地', '类型', '日期', '状态', '负责人', '备注']
    const body = filtered.map((r) => [r.ref, r.site, r.type, r.date, r.status, r.owner, r.remark])
    const csv = [head, ...body]
      .map((line) => line.map((c) => `"${String(c ?? '').replaceAll('"', '""')}"`).join(','))
      .join('\n')
    const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `inspections-${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(a.href)
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-base font-semibold text-slate-100">检查报告</h1>
          <p className="text-[11px] text-slate-500">
            示例模块：CRUD + 搜索 + 筛选 + 导出，其他模块照着这份复制
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={exportCsv}
            className="rounded-xl border border-white/10 px-3 py-2 text-xs text-slate-300 hover:bg-white/5"
          >
            导出 CSV
          </button>
          <button
            onClick={startNew}
            className="rounded-xl bg-orange-500 px-3 py-2 text-xs font-semibold text-ink-950 hover:bg-orange-400"
          >
            + 新建报告
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="搜索编号 / 工地 / 负责人…"
          className="min-w-0 flex-1 rounded-xl border border-white/10 bg-ink-900 px-3 py-2 text-xs text-slate-100 outline-none placeholder:text-slate-600 focus:border-orange-500/60"
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-xl border border-white/10 bg-ink-900 px-3 py-2 text-xs text-slate-200 outline-none"
        >
          {['全部', ...STATUSES].map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-white/10 bg-ink-900/60">
        <table className="w-full min-w-[640px] text-left text-xs">
          <thead className="bg-white/[0.03] text-[11px] uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-4 py-2.5 font-medium">编号</th>
              <th className="px-4 py-2.5 font-medium">工地</th>
              <th className="px-4 py-2.5 font-medium">类型</th>
              <th className="px-4 py-2.5 font-medium">日期</th>
              <th className="px-4 py-2.5 font-medium">状态</th>
              <th className="px-4 py-2.5 font-medium">负责人</th>
              <th className="px-4 py-2.5" />
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {filtered.map((r) => (
              <tr key={r.id} className="hover:bg-white/[0.02]">
                <td className="px-4 py-2.5 font-mono text-slate-300">{r.ref}</td>
                <td className="max-w-[14rem] truncate px-4 py-2.5 text-slate-300" title={r.site}>
                  {r.site}
                  {r.remark && (
                    <span className="block truncate text-[10px] text-slate-500">{r.remark}</span>
                  )}
                </td>
                <td className="px-4 py-2.5 text-slate-400">{r.type}</td>
                <td className="px-4 py-2.5 text-slate-400">{r.date}</td>
                <td className="px-4 py-2.5">
                  <select
                    value={r.status}
                    onChange={(e) => setStatusOf(r.id, e.target.value)}
                    className="rounded-lg border border-white/10 bg-ink-950 px-2 py-1 text-[11px] text-slate-300"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="px-4 py-2.5 text-slate-400">{r.owner}</td>
                <td className="px-2 py-2.5 text-right">
                  <button
                    onClick={() => setForm({ ...r })}
                    className="mr-1 rounded-lg px-2 py-1 text-slate-400 hover:bg-white/5 hover:text-slate-200"
                  >
                    编辑
                  </button>
                  <button
                    onClick={() => del(r.id)}
                    className="rounded-lg px-2 py-1 text-slate-500 hover:bg-rose-500/10 hover:text-rose-400"
                  >
                    删除
                  </button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-slate-500">
                  没有匹配的记录
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* 新建 / 编辑：用底部弹层，手机上也好用 */}
      {form && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 sm:items-center sm:p-4">
          <form
            onSubmit={save}
            className="w-full max-w-lg space-y-3 rounded-t-2xl border border-white/10 bg-ink-900 p-5 sm:rounded-2xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-100">
                {form.id ? '编辑报告' : '新建报告'}
              </h2>
              <button type="button" onClick={() => setForm(null)} className="text-slate-500">
                ✕
              </button>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="编号">
                <input
                  value={form.ref}
                  onChange={(e) => setForm({ ...form, ref: e.target.value })}
                  required
                  className="field"
                />
              </Field>
              <Field label="日期">
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="field"
                />
              </Field>
              <Field label="工地" full>
                <input
                  value={form.site}
                  onChange={(e) => setForm({ ...form, site: e.target.value })}
                  placeholder="Blk 128 Ang Mo Kio Ave 3"
                  required
                  className="field"
                />
              </Field>
              <Field label="类型">
                <select
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className="field"
                >
                  {REPORT_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="状态">
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  className="field"
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="负责人">
                <input
                  value={form.owner}
                  onChange={(e) => setForm({ ...form, owner: e.target.value })}
                  className="field"
                />
              </Field>
              <Field label="备注" full>
                <textarea
                  value={form.remark}
                  onChange={(e) => setForm({ ...form, remark: e.target.value })}
                  rows={2}
                  className="field resize-none"
                />
              </Field>
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setForm(null)}
                className="rounded-xl border border-white/10 px-4 py-2 text-xs text-slate-300"
              >
                取消
              </button>
              <button className="rounded-xl bg-orange-500 px-4 py-2 text-xs font-semibold text-ink-950">
                保存
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}

function Field({ label, children, full }) {
  return (
    <label className={full ? 'sm:col-span-2' : ''}>
      <span className="mb-1 block text-[11px] uppercase tracking-wider text-slate-500">
        {label}
      </span>
      {children}
    </label>
  )
}