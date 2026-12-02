import { useEffect } from 'react'
import '../src/index.css'
import { initPostHog } from '../src/lib/posthog'

export default function App({ Component, pageProps }: any) {
  useEffect(() => {
    initPostHog()
  }, [])
  return <Component {...pageProps} />
}
