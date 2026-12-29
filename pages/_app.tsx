import '../styles/globals.css'
import type { AppProps } from 'next/app'
import Link from 'next/link'

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <nav className="bg-gray-100 p-4 mb-8 flex gap-4">
        <Link href="/" className="text-blue-600 hover:underline">Home</Link>
        <Link href="/about" className="text-blue-600 hover:underline">About</Link>
        <Link href="/cv-builder" className="text-blue-600 hover:underline">CV Builder</Link>
      </nav>
      <Component {...pageProps} />
    </>
  )
}

export default MyApp