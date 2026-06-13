'use client'
import { useState } from 'react'
import Cover from '@/components/Cover'
import MenuPage from '@/components/MenuPage'

export default function Home() {
  const [entered, setEntered] = useState(false)
  return entered ? <MenuPage /> : <Cover onEnter={() => setEntered(true)} />
}
