// 演示用的种子数据：一眼就能看出这是个 LEW / 电气现场的业务表
export const REPORT_TYPES = ['COC', 'SLD', 'LPS 测试', 'EIR1', 'PTW', '巡检']

export const STATUSES = ['待处理', '进行中', '已提交', '已通过']

export const seedInspections = [
  {
    id: 'e1',
    ref: 'INS-2612-001',
    site: 'Blk 128 Ang Mo Kio Ave 3',
    type: 'COC',
    date: '2026-12-01',
    status: '已提交',
    owner: 'YL',
    remark: '主开关柜绝缘测试完成',
  },
  {
    id: 'e2',
    ref: 'INS-2612-002',
    site: 'Blk 45 Bedok North Rd',
    type: 'LPS 测试',
    date: '2026-12-03',
    status: '进行中',
    owner: 'LEW',
    remark: '待补接地电阻读数',
  },
  {
    id: 'e3',
    ref: 'INS-2612-003',
    site: 'Jurong East MRT 电房',
    type: 'PTW',
    date: '2026-12-04',
    status: '待处理',
    owner: 'YL',
    remark: '等业主签 Permit',
  },
  {
    id: 'e4',
    ref: 'INS-2611-014',
    site: 'Tampines Town Council',
    type: 'EIR1',
    date: '2026-11-28',
    status: '已通过',
    owner: 'LEW',
    remark: '补件后通过',
  },
  {
    id: 'e5',
    ref: 'INS-2611-009',
    site: 'Woodlands Industrial X',
    type: 'SLD',
    date: '2026-11-21',
    status: '已提交',
    owner: 'YL',
    remark: '单线图已更新至 v3',
  },
]