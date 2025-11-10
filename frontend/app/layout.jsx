export const metadata = { title: 'Stripe Demo', description: 'Next.js + Node Stripe demo' }
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'sans-serif', maxWidth: 800, margin: '40px auto' }}>
        <h1>Stripe Demo</h1>
        {children}
      </body>
    </html>
  )
}
