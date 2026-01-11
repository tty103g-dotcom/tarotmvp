import './globals.css'

export const metadata = {
  title: 'Tarot Reader',
  description: 'AI-Powered 3-Card Tarot Reading',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
