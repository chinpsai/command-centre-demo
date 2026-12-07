// 本地登录（假登录）。以后接 Firebase 时，只改这一个文件即可。
const KEY = 'cc:user'

export function getUser() {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

/**
 * 现在：邮箱 + 密码 ≥ 4 位就能进，纯本地，用来跑通界面。
 * 以后：把这里换成 firebase/auth 的 signInWithEmailAndPassword。
 */
export function signIn(email, password) {
  const e = (email || '').trim()
  if (!e.includes('@')) throw new Error('请输入有效邮箱')
  if (!password || password.length < 4) throw new Error('密码至少 4 位')

  const user = { email: e, name: e.split('@')[0], role: 'admin' }
  localStorage.setItem(KEY, JSON.stringify(user))
  return user
}

export function signUp(email, password, name) {
  const user = signIn(email, password)
  const next = { ...user, name: name || user.name }
  localStorage.setItem(KEY, JSON.stringify(next))
  return next
}

export function signOut() {
  localStorage.removeItem(KEY)
}