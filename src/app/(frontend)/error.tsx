'use client'

import React, { useEffect } from 'react'
import './styles.css'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="home">
      <div className="content">
        <h1>Something went wrong.</h1>
        <p>{error.message}</p>
        {error.digest && <p>Error digest: {error.digest}</p>}
        <button onClick={reset} type="button">
          Try again
        </button>
      </div>
    </div>
  )
}
