// 侧边栏菜单。想加一个模块，就在这里加一行，然后建对应页面即可。
export const NAV = [
  { to: '/', label: '总览', sub: 'Dashboard', icon: '▦' },
  { to: '/inspections', label: '检查报告', sub: 'Inspections', icon: '◎' },
  { to: '/permits', label: '许可证', sub: 'Permit to Work', icon: '⛨' },
  { to: '/workers', label: '工人', sub: 'Workers', icon: '⚇' },
  { to: '/sites', label: '工地', sub: 'Sites', icon: '⌂' },
  { to: '/invoices', label: '发票', sub: 'Invoices', icon: '≡' },
  { to: '/settings', label: '设置', sub: 'Settings', icon: '⚙' },
]