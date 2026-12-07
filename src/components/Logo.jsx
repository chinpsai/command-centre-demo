// 占位标志：用你自己的缩写替换 initials 就行，别用原站的 YL 图形
export default function Logo({ initials = 'CC', size = 44 }) {
  return (
    <div
      className="flex items-center justify-center rounded-full border-2 border-orange-500 font-black tracking-tight text-orange-500"
      style={{ width: size, height: size, fontSize: size * 0.4 }}
    >
      {initials}
    </div>
  )
}