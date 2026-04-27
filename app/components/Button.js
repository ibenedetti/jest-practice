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
    <div>
      
      <button onClick={handleClick} disabled={status !== 'idle'}>
        {labels[status]}
      </button>

      <div data-testid="box" style={{height: "600px", width: "600px", background: status == 'idle' ? "red" : status == "thinking" ? "yellow" :  "green"}}></div>
    
    </div>
  )
}