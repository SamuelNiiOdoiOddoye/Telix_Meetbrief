import { useEffect, useState } from 'react'
import './App.css'

type HealthResponse = {
  status: string
  service: string
}

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000'

function App() {
  const [health, setHealth] = useState<HealthResponse | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch(`${apiBaseUrl}/api/v1/health/`)
      .then((response) => {
        if (!response.ok) throw new Error(`API returned ${response.status}`)
        return response.json()
      })
      .then(setHealth)
      .catch((reason: unknown) => {
        setError(reason instanceof Error ? reason.message : 'API unavailable')
      })
  }, [])

  return (
    <main className="container py-5">
      <h1>Telix Meetbrief</h1>
      <p className="lead">Meeting intelligence foundation</p>
      {health && (
        <div className="alert alert-success">
          API connected: {health.service} ({health.status})
        </div>
      )}
      {error && <div className="alert alert-warning">API status unavailable: {error}</div>}
    </main>
  )
}

export default App
