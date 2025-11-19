import './globals.css'

export const metadata = {
  title: 'Food Recipe Plaza',
  description: 'Search for delicious recipes by ingredient',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

