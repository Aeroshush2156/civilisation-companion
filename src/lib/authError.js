// Turns the error Supabase puts in the URL after a failed Google sign-in into a plain message.
// A new user rejected by the account limit shows up as a "database error saving new user".
export function signInErrorMessage(search, hash) {
  const params = new URLSearchParams(search)
  const fromHash = new URLSearchParams((hash || '').replace(/^#/, ''))
  const description = params.get('error_description') || fromHash.get('error_description')
  if (!description && !params.get('error') && !fromHash.get('error')) return null
  if (/app_full|saving new user/i.test(description || '')) {
    return 'The app is full for now. Ask Chris if there is room later.'
  }
  return 'Could not sign you in. Please try again.'
}
