import { useMemo } from 'react'
import type { ColumnDef } from '@tanstack/react-table'
import { flexRender, getCoreRowModel, useReactTable } from '@tanstack/react-table'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader } from '../../components/ui/card'
import { Badge } from '../../components/ui/badge'
import { courses } from '../../data/mockData'

interface CourseRow {
  id: string
  title: string
  category: string
  status: string
  assigned: number
  updated: string
}

export default function CourseListPage() {
  const columns = useMemo<ColumnDef<CourseRow>[]>(
    () => [
      { header: 'Course title', accessorKey: 'title' },
      { header: 'Category', accessorKey: 'category' },
      {
        header: 'Status',
        accessorKey: 'status',
        cell: (info) => {
          const value = String(info.getValue())
          return <Badge variant={value === 'Published' ? 'success' : 'warning'}>{value}</Badge>
        },
      },
      {
        header: 'Assigned users',
        accessorKey: 'assigned',
      },
      { header: 'Last updated', accessorKey: 'updated' },
      {
        header: 'Action',
        id: 'action',
        cell: (info) => (
          <Link
            to={`/courses/${info.row.original.id}`}
            className='inline-flex h-9 items-center rounded-2xl border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-50'
          >
            <ArrowUpRight className='mr-2 h-4 w-4' /> View
          </Link>
        ),
      },
    ],
    [],
  )

  const table = useReactTable({ data: courses, columns, getCoreRowModel: getCoreRowModel() })

  return (
    <div className='space-y-6'>
      <div>
        <p className='text-sm uppercase tracking-[0.3em] text-emerald-600'>Course catalog</p>
        <h2 className='mt-2 text-2xl font-semibold text-slate-950 dark:text-white'>Manage learning content</h2>
      </div>
      <Card>
        <CardHeader className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
          <div>
            <p className='font-semibold text-slate-900 dark:text-white'>Course management</p>
            <p className='mt-1 text-sm text-slate-500 dark:text-slate-400'>Course status, assigned users, and publishing controls.</p>
          </div>
          <Link to='/courses/new' className='inline-flex h-11 items-center justify-center rounded-2xl bg-emerald-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700'>New course</Link>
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
