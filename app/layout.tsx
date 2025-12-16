import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Фото-Видео Агент | Ваш Профессиональный Помощник',
  description: 'Интеллектуальный агент для фотографов и видеографов',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  )
}
