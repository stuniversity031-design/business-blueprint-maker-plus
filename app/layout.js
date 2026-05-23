import './globals.css'

export const metadata = {
  title: 'Business Blueprint Maker Plus',
  description: 'Transform ideas into investor-ready business blueprints',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
