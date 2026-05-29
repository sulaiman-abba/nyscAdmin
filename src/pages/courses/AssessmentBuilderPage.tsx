import { useState } from 'react'
import { Button } from '../../components/ui/button'
import { Card, CardContent, CardHeader } from '../../components/ui/card'
import { Input } from '../../components/ui/input'
import { Select } from '../../components/ui/select'
import { toast } from '@/hooks/use-toast'

const questions = [
  { question: 'What is the purpose of verification?', type: 'Multiple choice', points: 5 },
  { question: 'How do you escalate an integrity case?', type: 'Multiple choice', points: 5 },
]

export default function AssessmentBuilderPage() {
  const [passScore, setPassScore] = useState(75)

  const handleSave = () => {
    toast("Assessment Saved", {
      description: "Integrity & Verification quiz has been successfully updated.",
      type: "success"
    });
  }

  return (
    <div className='space-y-6'>
      <div>
        <p className='text-sm uppercase tracking-[0.3em] text-emerald-600'>Assessment builder</p>
        <h2 className='mt-2 text-2xl font-semibold text-slate-950 dark:text-white'>Create quizzes and final assessments</h2>
      </div>
      <Card>
        <CardHeader>
          <div className='flex items-center justify-between gap-3'>
            <div>
              <p className='font-semibold text-slate-900 dark:text-white'>Assessment details</p>
              <p className='mt-1 text-sm text-slate-500 dark:text-slate-400'>Define pass thresholds and multiple-choice questions.</p>
            </div>
            <Button variant='secondary' size='sm'>Add question</Button>
          </div>
        </CardHeader>
        <CardContent className='space-y-6'>
          <div className='grid gap-6 lg:grid-cols-2'>
            <div className='space-y-2'>
              <label className='block text-sm font-medium text-slate-700 dark:text-slate-200'>Assessment title</label>
              <Input defaultValue='Integrity & Verification quiz' />
            </div>
            <div className='space-y-2'>
              <label className='block text-sm font-medium text-slate-700 dark:text-slate-200'>Assessment type</label>
              <Select>
                <option>Quiz</option>
                <option>Final assessment</option>
              </Select>
            </div>
            <div className='space-y-2'>
              <label className='block text-sm font-medium text-slate-700 dark:text-slate-200'>Pass score</label>
              <Input type='number' value={passScore} onChange={(event) => setPassScore(Number(event.target.value))} />
            </div>
          </div>
          <div className='space-y-4'>
            {questions.map((item, index) => (
              <div key={item.question} className='rounded-3xl border border-slate-200/80 bg-slate-50 p-4 dark:border-slate-700/60 dark:bg-slate-900'>
                <div className='flex items-center justify-between'>
                  <div>
                    <p className='font-semibold text-slate-900 dark:text-white'>Question {index + 1}</p>
                    <p className='text-sm text-slate-500 dark:text-slate-400'>{item.question}</p>
                  </div>
                  <span className='text-sm text-slate-600 dark:text-slate-300'>{item.type}</span>
                </div>
                <div className='mt-4 flex flex-wrap gap-3'>
                  <Button variant='outline' size='sm'>Edit answers</Button>
                  <Button variant='ghost' size='sm'>Preview</Button>
                </div>
              </div>
            ))}
          </div>
          <div className='flex justify-end gap-3'>
            <Button variant='outline'>Discard changes</Button>
            <Button onClick={handleSave}>Save assessment</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
