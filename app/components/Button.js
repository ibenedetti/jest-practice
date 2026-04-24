"use client"

import { useState } from 'react'


    const labels = { idle: "Click Me!", thinking: "Thinking...", clicked: "Clicked!" }

export default function Button() {
  const [ status, setStatus ] = useState('idle')

  const handleClick = () => {
    if (status !== 'idle') return;

    setStatus('thinking');

    setTimeout(() => {
        setStatus('clicked')
    }, 2000)


    
  }

  return (
    <button onClick={handleClick} disabled={status !== 'idle'}>
      {labels[status]}
    </button>
  )
}