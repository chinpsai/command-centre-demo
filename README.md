# My Command Centre（学习用副本）

这是照着 `lew-master-app.web.app` 的结构自己搭的一个**本地练习项目**：一样的形态（登录页 → 暗色侧栏 → 模块页），但代码、品牌、数据全是自己的。原站没有改动、也没有连它的后端。

技术栈和原站对齐：React 19 + Vite + Tailwind CSS 4，后面可换 Firebase（Auth + Firestore）。

## 怎么跑

```powershell
cd "C:\Users\YLuser\Doubao\chats\2026-12-06\new-chat\command-centre-demo"
npm install        # 已经装过，跳过也行
npm run dev        # 打开 http://localhost:5173
```

登录：随便填个邮箱 + 4 位以上密码就能进（假的本地登录）。

打包成静态文件：`npm run build`，产物在 `dist/`，可以直接丢到 Firebase Hosting / Netlify / Vercel。

## 目录怎么看

```
src/
  App.jsx              路由总表：加页面就在这里加一行
  nav.js               侧边栏菜单（加模块只改这里 + App.jsx）
  components/
    AppShell.jsx       侧栏 + 顶栏 + 手机抽屉
    Logo.jsx           占位标志，改 initials 就行
  lib/
    auth.js            假登录（以后换 Firebase Auth 只改这个文件）
    db.js              数据层：读写 localStorage，接口长得像数据库
    seed.js            示例数据 + 报告类型/状态常量
    firebase.js        Firebase 配置占位 + 接法注释
    AuthContext.jsx    登录状态在全局共享
  pages/
    Login.jsx          仿登录页（含 Push Notifications 卡片）
    Register.jsx       注册页
    Dashboard.jsx      统计卡 + 6 个月柱状图 + 最新列表
    Inspections.jsx    ★ 唯一做完整的模块：增删改查 / 搜索 / 筛选 / 导出 CSV
    Placeholder.jsx    其他模块的"待开发"占位，附带实现步骤
    Settings.jsx       后端状态、加模块 5 步、清空数据
```

## 想加一个新模块（照抄模式）

1. 复制 `src/pages/Inspections.jsx` → 改名为 `Permits.jsx`
2. 把 `'inspections'` 换成 `'permits'`，字段换成你自己的（permitNo、有效期…）
3. 在 `src/pages/seed.js` 里加这个表的状态常量
4. `src/App.jsx` 里把那行 `<Route path="/permits" …>` 从 Placeholder 换成真组件
5. `src/nav.js` 菜单里已经写好了，不用动

## 想接真后端（Firebase）

1. `npm i firebase`
2. Firebase 控制台建自己的项目 → 添加 Web 应用 → 抄配置到 `.env`（参照 `.env.example`）
3. 打开 `src/lib/firebase.js`，取消末尾那段注释
4. `auth.js` 里把 `signIn` 改成 `signInWithEmailAndPassword`；`db.js` 里把 `readAll/addRow` 改成 Firestore 的 `onSnapshot/addDoc`

**安全提醒**：Firestore Rules 千万别写成 `allow read, write: if true`。至少写成：

```
match /inspections/{docId} {
  allow read, write: if request.auth != null;
}
```

## 和原站的关系

- 结构、配色思路、模块划分参考了原站，属于学习用途
- 没有使用它的 Logo、文案、图标、图片，也没有调用它的 Firebase 项目
- 想商用或者对外发，请换成自己的品牌和域名