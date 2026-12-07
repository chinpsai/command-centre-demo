/**
 * Firebase 配置占位文件。
 *
 * 现在整个 demo 不需要 Firebase 也能跑（登录用假登录，数据在 localStorage）。
 * 等你想接真后端时，按下面 3 步走：
 *
 * 1) 安装依赖：npm i firebase
 * 2) 在 https://console.firebase.google.com 建一个自己的项目，
 *    Project settings → Your apps → Web，把配置抄到下面 firebaseConfig。
 * 3) 把文件末尾的「已注释代码」取消注释，然后在 auth.js / db.js 里调用它们。
 *
 * 注意：Firebase Web 的 apiKey 本来就会公开在前端，不算泄密；
 * 真正保护数据的是 Firestore Security Rules，别把 Rules 设成 allow read, write: if true。
 */

export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FB_API_KEY || '',
  authDomain: import.meta.env.VITE_FB_AUTH_DOMAIN || '',
  projectId: import.meta.env.VITE_FB_PROJECT_ID || '',
  storageBucket: import.meta.env.VITE_FB_STORAGE_BUCKET || '',
  messagingSenderId: import.meta.env.VITE_FB_SENDER_ID || '',
  appId: import.meta.env.VITE_FB_APP_ID || '',
}

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId,
)

/*
// ===== 接 Firebase 时把下面这段取消注释 =====
import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

export const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)

// 登录：
//   import { signInWithEmailAndPassword } from 'firebase/auth'
//   await signInWithEmailAndPassword(auth, email, password)
//
// 读表：
//   import { collection, onSnapshot, query, orderBy, addDoc, doc, deleteDoc } from 'firebase/firestore'
//   const q = query(collection(db, 'inspections'), orderBy('date', 'desc'))
//   onSnapshot(q, (snap) => setRows(snap.docs.map(d => ({ id: d.id, ...d.data() }))))
//
// 写表：
//   await addDoc(collection(db, 'inspections'), row)
//   await deleteDoc(doc(db, 'inspections', id))
*/