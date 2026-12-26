import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { signInWithGoogle } from '@/context/AuthContext'
import { signInErrorMessage } from '@/lib/authError'

export default function SignInPage() {
  const error = signInErrorMessage(window.location.search, window.location.hash)
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 p-8 text-center">
      <div>
        <div className="eyebrow">A personal view by Kenneth Clark</div>
        <h1 className="font-display text-5xl font-semibold tracking-wide">Civilisation</h1>
      </div>
      <Button size="default" onClick={signInWithGoogle}>Sign in with Google</Button>
      {error && <p role="alert" className="text-sm text-muted-foreground">{error}</p>}
    <p className="text-xs text-muted-foreground">
        <Link to="/privacy" className="underline">Privacy</Link> · <Link to="/terms" className="underline">Terms</Link>
      </p>
    </main>
  )
}
