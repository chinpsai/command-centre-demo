import { Link } from 'react-router-dom'

export default function Placeholder({ title, sub, steps = [] }) {
  return (
    <div className="mx-auto max-w-xl space-y-4">
      <div>
        <h1 className="text-base font-semibold text-slate-100">{title}</h1>
        <p className="text-[11px] text-slate-500">{sub}</p>
      </div>
      <div className="rounded-2xl border border-dashed border-white/15 bg-ink-900/40 p-6 text-center">
        <div className="text-2xl">🚧</div>
        <p className="mt-3 text-sm text-slate-300">这个模块还没做</p>
        <p className="mx-auto mt-2 max-w-sm text-[11px] leading-relaxed text-slate-500">
          想做它，最快的办法就是照抄「检查报告」那一页：复制一份文件 → 改字段 → 换表名。
        </p>
        {steps.length > 0 && (
          <ol className="mx-auto mt-4 max-w-sm space-y-1.5 text-left text-[11px] text-slate-400">
            {steps.map((s, i) => (
              <li key={s} className="flex gap-2">
                <span className="text-orange-500">{i + 1}.</span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
        )}
        <Link
          to="/inspections"
          className="mt-5 inline-block rounded-xl bg-orange-500 px-4 py-2 text-xs font-semibold text-ink-950"
        >
          去看示例模块
        </Link>
      </div>
    </div>
  )
}