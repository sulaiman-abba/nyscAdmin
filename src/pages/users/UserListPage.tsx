import { useMemo, useState } from 'react'
import type { ColumnDef } from '@tanstack/react-table'
import { flexRender, getCoreRowModel, useReactTable } from '@tanstack/react-table'
import { Eye, Edit2 } from 'lucide-react'
import { Button } from '../../components/ui/button'
import { Card, CardContent, CardHeader } from '../../components/ui/card'
import { Input } from '../../components/ui/input'
import { Badge } from '../../components/ui/badge'
import { staffList } from '../../data/mockData'
import { formatDate } from '../../lib/utils'

interface StaffRow {
  id: string
  name: string
  email: string
  role: string
  department: string
  cohort: string
  status: string
  registered: string
}

export default function UserListPage() {
  const [filter, setFilter] = useState('')
  const data = useMemo(
    () =>
      staffList.filter((staff) =>
        [staff.name, staff.role, staff.department, staff.cohort, staff.status]
          .join(' ')
          .toLowerCase()
          .includes(filter.toLowerCase()),
      ),
    [filter],
  )

  const columns = useMemo<ColumnDef<StaffRow>[]>(
    () => [
      {
        header: 'Name',
        accessorKey: 'name',
        cell: (info) => <span className='font-medium text-slate-900 dark:text-slate-100'>{String(info.getValue())}</span>,
      },
      { header: 'Staff ID', accessorKey: 'id' },
      { header: 'Role', accessorKey: 'role' },
      { header: 'Department', accessorKey: 'department' },
      { header: 'Cohort', accessorKey: 'cohort' },
      {
        header: 'Status',
        accessorKey: 'status',
        cell: (info) => {
          const value = info.getValue() as string
          return (
            <Badge variant={value === 'Active' ? 'success' : value === 'Suspended' ? 'warning' : 'outline'}>
              {value}
            </Badge>
          )
        },
      },
      {
        header: 'Registration Date',
        accessorKey: 'registered',
        cell: (info) => <span>{formatDate(info.getValue() as string)}</span>,
      },
      {
        header: 'Actions',
        id: 'actions',
        cell: () => (
          <div className='flex flex-wrap gap-2'>
            <Button variant='outline' size='sm'>
              <Eye className='mr-2 h-4 w-4' /> View
            </Button>
            <Button variant='ghost' size='sm'>
              <Edit2 className='mr-2 h-4 w-4' /> Edit
            </Button>
          </div>
        ),
      },
    ],
    [],
  )

  const table = useReactTable({ data, columns, getCoreRowModel: getCoreRowModel() })

  return (
    <div className='space-y-6'>
      <div className='flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between'>
        <div>
          <p className='text-sm uppercase tracking-[0.3em] text-emerald-600'>Staff Directory</p>
          <h2 className='mt-2 text-2xl font-semibold text-slate-950 dark:text-white'>Staff list & account controls</h2>
        </div>
        <Button>New staff member</Button>
      </div>

      <Card>
        <CardHeader className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
          <div>
            <p className='font-semibold text-slate-900 dark:text-white'>Search and filter</p>
            <p className='text-sm text-slate-500 dark:text-slate-400'>Locate staff records, adjust status and onboarding data.</p>
          </div>
          <div className='w-full sm:max-w-xs'>
            <Input placeholder='Search staff, role, department…' value={filter} onChange={(event) => setFilter(event.target.value)} />
          </div>
        </CardHeader>
        <CardContent className='overflow-x-auto'>
          <table className='min-w-full divide-y divide-slate-200 text-sm'>
            <thead className='bg-slate-50 text-left text-xs uppercase tracking-[0.24em] text-slate-500 dark:bg-slate-900 dark:text-slate-400'>
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th key={header.id} className='px-4 py-3'>{flexRender(header.column.columnDef.header, header.getContext())}</th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody className='divide-y divide-slate-200 dark:divide-slate-800'>
              {table.getRowModel().rows.map((row) => (
                <tr key={row.id} className='odd:bg-white even:bg-slate-50 hover:bg-slate-100 dark:odd:bg-slate-950 dark:even:bg-slate-900 dark:hover:bg-slate-800'>
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className='px-4 py-4 align-top'>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  )
}
