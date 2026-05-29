export const overviewMetrics = [
  {
    title: 'Total Staff',
    value: '2,184',
    delta: '+8.6%',
    description: 'Staff enrolled across all cohorts',
    icon: 'users',
    color: 'emerald',
  },
  {
    title: 'Active Courses',
    value: '48',
    delta: '+5%',
    description: 'Live training modules available',
    icon: 'bookOpen',
    color: 'lime',
  },
  {
    title: 'Completion Rate',
    value: '87%',
    delta: '+1.4%',
    description: 'Average progress across staff',
    icon: 'trendingUp',
    color: 'teal',
  },
  {
    title: 'Pending Reviews',
    value: '24',
    delta: '-14%',
    description: 'Assessments waiting approval',
    icon: 'clock',
    color: 'yellow',
  },
]

export const recentActivities = [
  {
    id: 'A-9103',
    title: 'Course assignment updated',
    detail: 'Management Skills assigned to Cohort 12',
    time: '2h ago',
  },
  {
    id: 'A-9104',
    title: 'Certificate verified',
    detail: 'Certificate issued for staff 245',
    time: '5h ago',
  },
  {
    id: 'A-9105',
    title: 'User profile updated',
    detail: 'Ola Johnson moved to Training department',
    time: '1d ago',
  },
]

export const staffList = [
  {
    id: 'S-101',
    name: 'Amina Yusuf',
    email: 'amina.yusuf@nysc.gov.ng',
    role: 'Training Officer',
    department: 'Corporate Affairs',
    cohort: 'Cohort 12',
    status: 'Active',
    registered: '2026-03-12',
  },
  {
    id: 'S-108',
    name: 'Chinedu Nwosu',
    email: 'chinedu.nwosu@nysc.gov.ng',
    role: 'Course Administrator',
    department: 'ICT',
    cohort: 'Cohort 11',
    status: 'Suspended',
    registered: '2026-02-18',
  },
  {
    id: 'S-113',
    name: 'Fatima Bello',
    email: 'fatima.bello@nysc.gov.ng',
    role: 'Coordinator',
    department: 'Health Services',
    cohort: 'Cohort 12',
    status: 'Active',
    registered: '2026-04-02',
  },
  {
    id: 'S-119',
    name: 'Michael Ade',
    email: 'michael.ade@nysc.gov.ng',
    role: 'Compliance Analyst',
    department: 'Verification',
    cohort: 'Cohort 10',
    status: 'Active',
    registered: '2026-01-26',
  },
]

export const cohorts = [
  {
    id: 'C-12',
    name: 'Cohort 12',
    intake: 'Jan 2026',
    department: 'Corporate Affairs',
    members: 124,
    status: 'Active',
  },
  {
    id: 'C-11',
    name: 'Cohort 11',
    intake: 'Nov 2025',
    department: 'ICT',
    members: 98,
    status: 'Active',
  },
  {
    id: 'C-10',
    name: 'Cohort 10',
    intake: 'Sep 2025',
    department: 'Verification',
    members: 87,
    status: 'Paused',
  },
]

export const courses = [
  {
    id: 'COUR-001',
    title: 'Leadership & Teamwork',
    category: 'Professional Development',
    status: 'Published',
    assigned: 176,
    updated: '2026-05-16',
  },
  {
    id: 'COUR-002',
    title: 'Digital Integrity & Verification',
    category: 'Compliance',
    status: 'Draft',
    assigned: 54,
    updated: '2026-04-28',
  },
  {
    id: 'COUR-003',
    title: 'Assessment Design & Scoring',
    category: 'Assessment',
    status: 'Published',
    assigned: 89,
    updated: '2026-05-09',
  },
]

export const notifications = [
  {
    id: 'N-01',
    title: 'New compliance assessment ready',
    type: 'Alert',
    date: '2026-05-27',
    status: 'Unread',
  },
  {
    id: 'N-02',
    title: 'Reminder: session verification pending',
    type: 'Reminder',
    date: '2026-05-27',
    status: 'Read',
  },
  {
    id: 'N-03',
    title: 'Platform maintenance scheduled',
    type: 'System',
    date: '2026-05-25',
    status: 'Read',
  },
]

export const reportSummary = [
  { label: 'Enrollment', value: '1,792', delta: '+7.4%' },
  { label: 'Assessments Submitted', value: '4,320', delta: '+5.1%' },
  { label: 'Flagged Sessions', value: '12', delta: '-9.1%' },
  { label: 'Certificates Issued', value: '3,150', delta: '+11.8%' },
]

export const auditLog = [
  {
    id: 'L-423',
    action: 'Updated course assignment',
    user: 'Admin Olufemi',
    record: 'Course CUR-001',
    date: '2026-05-27 14:18',
  },
  {
    id: 'L-424',
    action: 'Reactivated staff account',
    user: 'Admin Aisha',
    record: 'S-119',
    date: '2026-05-27 11:05',
  },
  {
    id: 'L-425',
    action: 'Generated integrity report',
    user: 'Admin Samuel',
    record: 'Report 2026/05',
    date: '2026-05-26 09:44',
  },
]
