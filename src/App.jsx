import { HashRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { AuthProvider, useAuth } from './lib/AuthContext'
import AppShell from './components/AppShell'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Inspections from './pages/Inspections'
import Placeholder from './pages/Placeholder'
import Settings from './pages/Settings'

function RequireAuth() {
  const { user } = useAuth()
  return user ? <Outlet /> : <Navigate to="/login" replace />
}

function GuestOnly() {
  const { user } = useAuth()
  return user ? <Navigate to="/" replace /> : <Outlet />
}

export default function App() {
  return (
    <AuthProvider>
      {/* HashRouter 的好处：静态部署不用配 rewrite，路径里带 # */}
      <HashRouter>
        <Routes>
          <Route element={<GuestOnly />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>

          <Route element={<RequireAuth />}>
            <Route element={<AppShell />}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/inspections" element={<Inspections />} />
              <Route
                path="/permits"
                element={
                  <Placeholder
                    title="许可证 Permit to Work"
                    sub="Permit to Work · 待开发"
                    steps={[
                      '复制 Inspections.jsx 改字段：permitNo、签发人、有效期、作业内容',
                      '加一个「到期提醒」：日期减 3 天，红色高亮',
                      '状态改成 申请 / 已签 / 已关闭',
                    ]}
                  />
                }
              />
              <Route
                path="/workers"
                element={
                  <Placeholder
                    title="工人 Workers"
                    sub="Workers · 待开发"
                    steps={[
                      '字段：姓名、证件号、工种、证书到期日',
                      '照片用 input type=file + canvas 压缩成 base64 先存本地',
                      '证书到期列表直接复用检查报告那个表格',
                    ]}
                  />
                }
              />
              <Route
                path="/sites"
                element={
                  <Placeholder
                    title="工地 Sites"
                    sub="Sites · 待开发"
                    steps={[
                      '字段：工地名、地址、业委会、配电房编号',
                      '想放地图就装 leaflet，用 OneMap 的坐标',
                    ]}
                  />
                }
              />
              <Route
                path="/invoices"
                element={
                  <Placeholder
                    title="发票 Invoices"
                    sub="Invoices · 待开发"
                    steps={[
                      '字段：发票号、客户、金额、状态（已开 / 已付）',
                      'PDF 导出装 jspdf，比手搓 print CSS 快',
                    ]}
                  />
                }
              />
              <Route path="/settings" element={<Settings />} />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </HashRouter>
    </AuthProvider>
  )
}