import { Button } from '@/components/ui/button'
import { signInWithGoogle } from '@/context/AuthContext'

export default function SignInPage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 p-8 text-center">
      <div>
        <div className="eyebrow">A personal view by Kenneth Clark</div>
        <h1 className="font-display text-5xl font-semibold tracking-wide">Civilisation</h1>
      </div>
      <Button size="default" onClick={signInWithGoogle}>Sign in with Google</Button>
    </main>
  )
}
