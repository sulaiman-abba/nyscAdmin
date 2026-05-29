import { ListChecks, CheckCircle2, Clock, XCircle, Plus } from 'lucide-react'
import { Button } from '../../components/ui/button'
import { Card, CardContent } from '../../components/ui/card'
import { Badge } from '../../components/ui/badge'

interface TicketItem {
  id: string
  subject: string
  requester: string
  status: 'Open' | 'In Progress' | 'Resolved' | 'Closed'
  priority: 'High' | 'Medium' | 'Low'
  lastUpdate: string
}

const mockTickets: TicketItem[] = [
  { id: 'TKT-001', subject: 'Course content not loading', requester: 'Amina Yusuf', status: 'Open', priority: 'High', lastUpdate: '2h ago' },
  { id: 'TKT-002', subject: 'Password reset for new staff', requester: 'Chinedu Nwosu', status: 'In Progress', priority: 'Medium', lastUpdate: '1d ago' },
  { id: 'TKT-003', subject: 'Certificate download issue', requester: 'Fatima Bello', status: 'Open', priority: 'High', lastUpdate: '3h ago' },
  { id: 'TKT-004', subject: 'Module 3 assessment bug', requester: 'Samuel Okoro', status: 'Resolved', priority: 'High', lastUpdate: '5d ago' },
  { id: 'TKT-005', subject: 'Request for new course creation', requester: 'Admin Olufemi', status: 'Closed', priority: 'Low', lastUpdate: '1w ago' },
  { id: 'TKT-006', subject: 'User account locked', requester: 'Grace Adebayo', status: 'Open', priority: 'Medium', lastUpdate: '1h ago' },
]

const getStatusBadgeVariant = (status: TicketItem['status']) => {
  switch (status) {
    case 'Open':
      return 'danger'
    case 'In Progress':
      return 'warning'
    case 'Resolved':
      return 'success'
    case 'Closed':
      return 'default'
    default:
      return 'default'
  }
}

export default function TicketDashboardPage() {
  const openTickets = mockTickets.filter(ticket => ticket.status === 'Open')
  const inProgressTickets = mockTickets.filter(ticket => ticket.status === 'In Progress')
  const resolvedTickets = mockTickets.filter(ticket => ticket.status === 'Resolved')
  const closedTickets = mockTickets.filter(ticket => ticket.status === 'Closed')

  const renderTicketCard = (ticket: TicketItem) => (
    <Card key={ticket.id} className="mb-4">
      <CardContent className="p-4 space-y-2">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{ticket.id}</p>
          <Badge variant={getStatusBadgeVariant(ticket.status)}>{ticket.status}</Badge>
        </div>
        <h3 className="font-semibold text-slate-900 dark:text-white">{ticket.subject}</h3>
        <p className="text-sm text-slate-600 dark:text-slate-400">Requester: {ticket.requester}</p>
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>Priority: <Badge variant={ticket.priority === 'High' ? 'danger' : ticket.priority === 'Medium' ? 'warning' : 'default'}>{ticket.priority}</Badge></span>
          <span>Last Update: {ticket.lastUpdate}</span>
        </div>
        <Button variant="outline" size="sm" className="w-full mt-3">View Details</Button>
      </CardContent>
    </Card>
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className='text-sm uppercase tracking-[0.3em] text-emerald-600'>Support</p>
          <h2 className='mt-2 text-2xl font-semibold text-slate-950 dark:text-white'>Ticket Dashboard</h2>
        </div>
        <Button><Plus className="mr-2 h-4 w-4" /> Create New Ticket</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold flex items-center gap-2 text-rose-600">
            <XCircle className="h-5 w-5" /> Open ({openTickets.length})
          </h3>
          {openTickets.map(renderTicketCard)}
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold flex items-center gap-2 text-amber-600">
            <Clock className="h-5 w-5" /> In Progress ({inProgressTickets.length})
          </h3>
          {inProgressTickets.map(renderTicketCard)}
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold flex items-center gap-2 text-emerald-600">
            <CheckCircle2 className="h-5 w-5" /> Resolved ({resolvedTickets.length})
          </h3>
          {resolvedTickets.map(renderTicketCard)}
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold flex items-center gap-2 text-slate-500">
            <ListChecks className="h-5 w-5" /> Closed ({closedTickets.length})
          </h3>
          {closedTickets.map(renderTicketCard)}
        </div>
      </div>
    </div>
  )
}