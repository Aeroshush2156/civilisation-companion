import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { supabase } from '@/lib/supabase'
import { cleanFeedback, FEEDBACK_MAX } from '@/lib/feedback'

export default function FeedbackPage() {
  const [text, setText] = useState('')
  const [state, setState] = useState('idle') // idle | sending | sent | error

  async function send(e) {
    e.preventDefault()
    const message = cleanFeedback(text)
    if (!message) return
    setState('sending')
    const { error } = supabase
      ? await supabase.from('feedback').insert({ message })
      : { error: null }
    if (error) setState('error')
    else { setState('sent'); setText('') }
  }

  return (
    <main className="flex-1 overflow-y-auto p-6">
      <h1 className="font-display text-2xl font-semibold">Send feedback</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Something wrong, confusing or missing? A wrong place, a clip in the wrong spot, a bug. Tell Chris here.
      </p>
      <form onSubmit={send} className="mt-4 flex flex-col gap-3">
        <textarea
          value={text}
          onChange={(e) => { setText(e.target.value); setState('idle') }}
          maxLength={FEEDBACK_MAX}
          rows={7}
          className="w-full rounded border border-border bg-panel p-3 text-sm"
          aria-label="Your feedback"
        />
        <Button type="submit" disabled={state === 'sending' || !cleanFeedback(text)}>Send</Button>
        <p role="status" className="text-sm text-muted-foreground">
          {state === 'sent' && 'Thank you, sent.'}
          {state === 'error' && 'Could not send. Please try again.'}
        </p>
      </form>
    </main>
  )
}
