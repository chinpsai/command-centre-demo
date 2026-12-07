// 极简数据层：先存 localStorage，接口长得像数据库，以后换成 Firestore 不用改页面。
import { seedInspections } from './seed'

const PREFIX = 'cc:'

export function readAll(name) {
  try {
    const raw = localStorage.getItem(PREFIX + name)
    if (raw) return JSON.parse(raw)
  } catch {
    /* 数据坏了就走种子数据 */
  }
  const seeded = name === 'inspections' ? seedInspections : []
  localStorage.setItem(PREFIX + name, JSON.stringify(seeded))
  return seeded
}

export function writeAll(name, rows) {
  localStorage.setItem(PREFIX + name, JSON.stringify(rows))
  return rows
}

export function addRow(name, row) {
  const rows = readAll(name)
  const next = [{ ...row, id: row.id || crypto.randomUUID() }, ...rows]
  return writeAll(name, next)
}

export function updateRow(name, id, patch) {
  const rows = readAll(name).map((r) => (r.id === id ? { ...r, ...patch } : r))
  return writeAll(name, rows)
}

export function removeRow(name, id) {
  return writeAll(
    name,
    readAll(name).filter((r) => r.id !== id),
  )
}

export function resetAll() {
  Object.keys(localStorage)
    .filter((k) => k.startsWith(PREFIX))
    .forEach((k) => localStorage.removeItem(k))
}